// Read the feedback already shown by PreTeXt and Runestone. No grade submission.
(() => {
  "use strict";
  const section = document.querySelector("main section.section");
  if (!section) return;

  function node(tag, text, style) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (style) el.className = style;
    return el;
  }
  function link(text, target) {
    const el = node("a", text);
    el.href = target;
    return el;
  }
  function action(text, onClick) {
    const el = node("button", text);
    el.type = "button";
    el.addEventListener("click", onClick);
    return el;
  }

  const key = "ready4programming2.practice.v1.";
  let store;
  try {
    store = window.localStorage;
    store.setItem(key + "test", "1");
    store.removeItem(key + "test");
  } catch {
    store = null;
  }
  const memory = new Map();
  function read(id) {
    return store ? store.getItem(key + id) : memory.get(id);
  }
  function save(id, result) {
    memory.set(id, result);
    if (store) {
      try {
        if (result === null) store.removeItem(key + id);
        else store.setItem(key + id, result);
      } catch { store = null; }
    }
  }
  const pair = section.id.match(/^(ready|final)-(.+)$/);
  if (!pair) {
    if (!store) return;
    const id = "read." + section.id;
    const foot = node("aside", undefined, "bridge-panel");
    const mark = action("", () => {
      save(id, read(id) ? null : "done");
      update();
    });
    function update() {
      mark.textContent = read(id) ? "Reading complete · 1 point · Undo" : "Mark this reading complete · 1 point";
      mark.setAttribute("aria-pressed", String(Boolean(read(id))));
    }
    update();
    foot.append(mark, node("small", "Practice only. Saved in this browser."));
    section.append(foot);
    return;
  }

  const [, prefix, topicID] = pair;
  const tasks = {trace: "Trace", fill: "Fill in", bug: "Find the bug", order: "Order the lines", code: "Fix the code"};
  const parts = Object.keys(tasks);
  const reportURL = prefix + "-report.html";
  const script = document.createElement("script");
  script.src = new URL("assessment-data.js", document.currentScript.src).href;
  script.onload = () => {
    const {topics, labs} = window.bridgeChecks;
    if (topicID === "report") showReport(topics);
    else if (labs[section.id]) monitor(labs[section.id]);
  };
  script.onerror = () => section.prepend(node("p", "Your review chart could not load. Refresh the full web book."));
  document.head.append(script);

  function results(id) {
    const scores = parts.map(part => read(id + "-" + part));
    return {
      right: scores.filter(v => v === "pass").length,
      missed: parts.filter((_, i) => scores[i] === "retry"),
      pending: parts.filter((_, i) => !scores[i])
    };
  }
  function warning(parent) {
    if (!store) parent.append(node("p", "This browser blocks saved results. Allow site storage or write down each score before you leave this page."));
  }
  function monitor(lab) {
    const group = section.id;
    const panel = node("aside", undefined, "bridge-panel");
    const counter = node("strong");
    counter.setAttribute("aria-live", "polite");
    const list = node("div", undefined, "bridge-items");
    panel.append(counter, list, link("See my review plan", reportURL));
    warning(panel);
    section.querySelector("h1").after(panel);
    function update() {
      const {right, pending} = results(group);
      counter.textContent = right + " of 5 practice points · " + pending.length + " left to try";
      list.replaceChildren();
      for (const part of parts) {
        const id = group + "-" + part;
        const state = read(id);
        const label = state === "pass" ? "✓ " : state === "retry" ? "Retry · " : "";
        list.append(link(label + tasks[part], "#" + id));
      }
    }
    update();
    window.addEventListener("pageshow", update);
    window.addEventListener("storage", update);
    for (const part of parts) {
      const id = group + "-" + part;
      const exercise = document.getElementById(id);
      if (!exercise) continue;
      const status = node("small", undefined, "bridge-status");
      exercise.after(status);
      function record(ok) {
        const value = ok ? "pass" : "retry";
        if (read(id) !== value) {
          save(id, value);
          update();
        }
        status.textContent = ok ? "✓ 1 practice point" : "Try this one again.";
      }
      if (part === "code" && exercise.querySelector("pre.program") && !exercise.querySelector('[data-component="activecode"]')) {
        guidedLab(exercise, lab, record);
        continue;
      }
      // Only count answers checked by the learner, not a component's initial
      // restore or the still-empty feedback area on a new page.
      let checking = false;
      function detect() {
        if (!checking) return;
        if (part === "code") {
          const cells = exercise.querySelectorAll("table.ac-feedback tr td:last-child");
          if (cells.length !== lab.inputs.length) return;
          record([...cells].every(cell => cell.classList.contains("ac-feedback-pass")));
        } else {
          const feedback = exercise.querySelector(".alert.alert-danger, .alert.alert-info, .alert.alert-success");
          if (!feedback || feedback.style.visibility === "hidden" || !feedback.textContent.trim()) return;
          record(!feedback.classList.contains("alert-danger"));
        }
      }
      exercise.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        if (part === "code" || /^check/i.test(button.textContent.trim())) checking = true;
        else checking = false;
      }, true);
      exercise.addEventListener("keydown", event => {
        if (event.key === "Enter") checking = true;
      }, true);
      new MutationObserver(detect).observe(exercise, {
        subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "style"]
      });
    }
  }

  // Web builds have no C++/Java compiler. Each choice here is an actual
  // program variant compiled and run by tools/prepare_checks.py.
  function guidedLab(exercise, lab, record) {
    const panel = node("div", undefined, "bridge-panel");
    panel.append(node("strong", "Try a code change"));
    const label = node("label", "Replace the part between FIX and end. ");
    const select = node("select");
    select.add(new Option("Pick code", ""));
    for (const option of lab.options) select.add(new Option(option, option));
    label.append(select);
    const result = node("div");
    result.setAttribute("aria-live", "polite");
    const check = action("Check my change", () => {
      const selected = select.value;
      if (!selected) { result.textContent = "Pick a code change first."; return; }
      const outputs = lab.outputs[selected];
      const good = outputs.every((out, i) => out === lab.expected[i]);
      const table = node("table");
      table.append(node("caption", "Results for " + selected));
      const row = table.insertRow();
      for (const name of ["Input", "Goal", "Output", "Result"]) row.append(node("th", name));
      outputs.forEach((value, i) => {
        const r = table.insertRow();
        for (const v of [lab.inputs[i], lab.expected[i], value, value === lab.expected[i] ? "Pass" : "Retry"])
          r.insertCell().textContent = v;
      });
      result.replaceChildren(node("p", good ? "All three cases passed." : lab.clue), table);
      record(good);
    });
    panel.append(label, check, result, node("small", "This preview shows saved runs of the three choices. To try your own change, paste the program into OnlineGDB or edit it on Runestone."));
    exercise.append(panel);
  }

  function showReport(topics) {
    const panel = node("div", undefined, "bridge-report");
    document.getElementById(prefix + "-results").replaceWith(panel);
    function draw() {
      const rows = topics.map(topic => {
        const id = prefix + "-" + topic.id;
        return {...topic, id, ...results(id)};
      });
      const total = rows.length * parts.length;
      const points = rows.reduce((n, r) => n + r.right, 0);
      const left = rows.reduce((n, r) => n + r.pending.length, 0);
      const misses = rows.filter(r => r.missed.length).sort((a, b) => b.missed.length - a.missed.length);
      const header = node("aside", undefined, "bridge-panel");
      header.append(node("strong", points + " of " + total + " practice points"));
      const bar = node("progress");
      bar.value = points;
      bar.max = total;
      bar.setAttribute("aria-label", "Practice points");
      header.append(bar, node("span", (total - left) + " checked · " + left + " left to try · " + misses.length + (misses.length === 1 ? " topic to review" : " topics to review")));
      header.append(node("small", "Your latest checked answer counts. Skipped questions stay open. These points belong to this browser and do not set your course grade."));
      warning(header);
      panel.replaceChildren(header);
      function group(title, items, kind) {
        if (!items.length) return;
        panel.append(node("h2", title));
        for (const topic of items) {
          const row = node("div", undefined, "bridge-row");
          const name = prefix === "ready" ? topic.title : topic.finalTitle;
          row.append(node("strong", name + " · " + topic.right + "/5"));
          if (kind === "missed") {
            row.append(node("p", topic.skill), link("Review this lesson", (prefix === "final" && topic.finalLesson || topic.lesson) + ".html"));
          }
          for (const [tag, names] of [["Try again", topic.missed], ["Still to do", topic.pending]]) {
            if (!names.length) continue;
            const links = node("div", undefined, "bridge-items");
            links.append(node("span",tag));
            for (const part of names) links.append(link(tasks[part], topic.id + ".html#" + topic.id + "-" + part));
            row.append(links);
          }
          if (kind === "done") row.append(link("Practice again", topic.id + ".html"));
          panel.append(row);
        }
      }
      group("What to review first", misses, "missed");
      group("Finish these topics", rows.filter(r => !r.missed.length && r.pending.length), "open");
      group("All five correct", rows.filter(r => r.right === parts.length), "done");
      if (total > left) panel.append(action("Clear this practice chart", () => {
        if (!window.confirm("Clear the points for this check in this browser? This will keep your course grades and work on Runestone.")) return;
        for (const r of rows) for (const part of parts) save(r.id + "-" + part, null);
        draw();
      }));
    }
    draw();
    window.addEventListener("pageshow", draw);
    window.addEventListener("storage", draw);
  }
})();
