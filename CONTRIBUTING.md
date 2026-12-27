# Help write Basic Java for C++ developers

Pick your starter file in the [chapter list](README.md#chapter-leads). Each chapter has a goal and an example you can check. The instructor keeps the book order, the two checks, and the build settings under review.

## Write one lesson in your fork

1. Fork the repo. In your fork, make a branch such as `loops-seat-map`. Edit just your assigned file in [source/chapters](source/chapters).
2. Follow the [pilot](source/pilot.ptx) for the lesson plan. For the Java code and unit tests, use [Loops](source/chapters/04-loops.ptx). Keep the labels and XML IDs of existing tasks. Give new tasks their own IDs and labels.
3. Pair a complete Java program on the left with the equivalent C++ program on the right. Use Main.java and test both programs in [OnlineGDB](https://www.onlinegdb.com/). Ask for a prediction before you explain a new idea. Give the explanation just below the checkpoint.
4. Use short words. Explain new terms. After at most five sentences, give the reader something to do. Include at least two multiple-choice questions. Explain why each choice works or fails.
5. Give one coding task. Put starter code in `<code>` and unit tests in `<tests>`. Check a normal case and an edge case. End with a short exit ticket.

## How to avoid plagiarism

Suppose you find a C++ lab in a textbook. You change the names and numbers and write the code in Java. Is the lab now yours? You wrote the Java code, but who came up with the lab? Give that person credit. Passing off someone else's words, code, or ideas as your own is plagiarism.

1. **Teach it in your own words.** Close the book and explain the idea as you would to a classmate. Make up your own example. Write your own questions, hints, code, and tests.
2. **Give credit where you use the work.** If you build on someone's example, add a note right below it in your chapter. Name the author, title, and page or section. For a website, add a link. Give credit even when you use your own words. Put exact words in quotation marks.
3. **Check what you can share.** Giving credit does not give you permission to copy someone else's work. Keep scans of textbook pages, screenshots of paid lessons, test banks, and answer keys out of this public repo. If you're unsure about using a picture, code, or a lab, ask me before you post it.
4. **Tell us if you used AI.** In your pull request, name the tool and explain what it helped you do. Check the facts, run the code, and test the answers. Be ready to explain each line.

You can use a loop without citing a book. But suppose you used the nested loop example in zyBooks to plan a lab about team codes. Here's how you could give credit in your `.ptx` file.

```xml
<p>I based this lab on the nested loop example in section 4.7 of
<pubtitle>Programming in C++ with zyLabs</pubtitle> by Frank Vahid and
Roman Lysecky. I changed the task to print two-letter team codes.</p>
```

For more help, see [Collin College's Plagiarism and Citation Guide](https://www.collin.edu/studentresources/deanofstudents/documents/plagiarism-citation-guide.pdf).

## Preview and ask for a review

Run `pretext build web` and `pretext view web` in your fork. Open your chapter and try the right and wrong choices. Run `pretext build runestone` to check the server build. Try the code locally or in a Runestone course that has the exercise.

Commit your chapter. [Open a pull request from your fork](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork) to `drjean/ready4programming2` on `main`. State the goal and give a sample input and output. Ask one classmate to review the chapter before the instructor merges it.

List your sources in the pull request and point to the notes you added in the chapter. If you used no outside sources, say so.

## Review a classmate’s chapter

Try a correct solution and one common mistake. For example, change `>=` to `>` in a step counter. A day with exactly 10,000 steps must count. Tell the author which check caught the bug. If both versions pass, ask for a stronger test. Check that a new reader could follow the feedback.

Check that readers can find each source the author used. If a question or code sample looks familiar, ask where it came from. Help the author add credit or write a fresh example.

The author fixes any problems and builds again. The instructor reviews the changes and merges the pull request after peer review.

## Credit and privacy

If you want credit, give your preferred display name or GitHub handle in the pull request. The instructor will add it to the chapter and the chapter list with your consent. You can leave the credit line blank.

GitHub comments and commits are public. Use made-up names and scores. Keep private notes, class lists, grades, exam items, and your own lab answers out of the repo. Turn in class work through the course site.
