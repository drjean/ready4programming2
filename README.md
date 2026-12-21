# Programming I to Programming II bridge pilot

This Python pilot contains a short lesson on function contracts, two multiple-choice questions with feedback, and a Runestone ActiveCode exercise with four sample unit tests. See [CONTRIBUTING.md](CONTRIBUTING.md) for the student workflow.

## Preview the book

Open a GitHub Codespace on this repository and run `pretext build web` and `pretext view web` in its terminal.

For local development, use a Python installation supported by the current PreTeXt CLI:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pretext
pretext build web
pretext view web
```

Edit the lesson and quiz in `source/pilot.ptx`. The ActiveCode `<code>` block holds the starter code. The `<tests>` block holds the checks. To adapt an existing Python unittest suite, move its assertions into methods on the supplied `TestCaseGui` subclass and call the function directly. Keep the `CountPassingTests().main()` call, updating it if you rename the class. Try the starter code, a correct solution, and an implementation that uses `>` in place of `>=`.

[PreTeXt CLI](https://pretextbook.org/doc/guide/html/processing-CLI.html) · [ActiveCode and unit tests](https://pretextbook.org/doc/guide/html/topic-program.html)

## Publish on Runestone Academy

1. In `source/main.ptx`, update the author display name if desired. The document ID already matches the repository name. PreTeXt derives the Runestone output directory from this ID.
2. Confirm the course content license before requesting hosting. The public repository includes the quiz answers and embedded test cases.
3. Open a [Runestone book-hosting request](https://github.com/RunestoneInteractive/rs/issues/new) with your public repository URL, document ID, and Runestone username. The Runestone team registers the book and grants author access.
4. In the [Runestone Author Interface](https://author.runestone.academy/author), build a draft and try both quiz answers and code submissions. Publish the draft when ready.
5. In the [course creation form](https://runestone.academy/admin/instructor/create_course), select the published book as the base course, create a section, and share its unique course name with students. To record grades for the pilot, use the Assignment Builder to add the two questions and coding exercise from the book.

After approving and merging a student pull request, rebuild the draft from GitHub, verify the changes, and publish again.

[Runestone publishing guide](https://pretextbook.org/doc/guide/html/sec-publishing-to-runestone-academy.html) · [Author interface](https://pretextbook.org/doc/guide/html/sec-the-author-interface.html)
