# Ready for Programming II

Start with a short C++ review. Try the same task in Java. Predict the result, move code blocks, fix a bug, and check your work. End each lesson with an exit ticket.

This book links COSC 1436 and COSC 1437. The examples draw on the instructor’s Programming I lesson plans. Use made-up names and scores for all labs.

## Preview the book

Open this repo in a GitHub Codespace or in VS Code. Use the PreTeXt Tools extension. Open [the main file](source/main.ptx) and run **PreTeXt: View Live Preview** from the command palette. For a full web build, run these two commands in the project folder.

```sh
pretext build web
pretext view web
```

For a new local setup, first make a Python virtual environment and run `python -m pip install -r requirements.txt` in it.

The web build lets you answer questions and put code blocks in order. To run a Java lab in this view, copy the starter into a file named for its public class. For example, with JDK 11 or later, run `java Bonus.java` from that folder. A short code sample may show only part of a program.

Use `pretext build runestone` for the Runestone edition. The Java editor and its JUnit checks need a Runestone server. Each lab has starter code inside `<code>` and checks inside `<tests>`. They are practice checks. Anyone can read the source.

[PreTeXt program guide](https://pretextbook.org/doc/guide/html/topic-program.html) · [Interactive exercises](https://pretextbook.org/doc/guide/html/topic-interactive-exercises.html)

## Chapter leads

| Chapter file | Lead | Practice |
| --- | --- | --- |
| [00-introduction.ptx](source/chapters/00-introduction.ptx) | drjean | Trace a score and fix one line |
| [01-readiness-check.ptx](source/chapters/01-readiness-check.ptx) | drjean | Pick a place to start |
| [02-cpp-to-java-basics.ptx](source/chapters/02-cpp-to-java-basics.ptx) | Student 1 | Print a receipt and split a bill |
| [03-decisions-conditionals.ptx](source/chapters/03-decisions-conditionals.ptx) | Student 2 | Check grades and fix a menu |
| [04-loops.ptx](source/chapters/04-loops.ptx) | Student 3 | Count steps and label seats |
| [05-functions-and-methods.ptx](source/chapters/05-functions-and-methods.ptx) | Student 4 | Build a score report |
| [06-arrays.ptx](source/chapters/06-arrays.ptx) | Student 5 | Find seats, sort sales, and search lockers |
| [07-files.ptx](source/chapters/07-files.ptx) | Student 6 | Read and write reports |
| [08-first-java-classes.ptx](source/chapters/08-first-java-classes.ptx) | drjean | Build a small grade book |

The student labels are work slots. For credit and the pull request steps, see [the student guide](CONTRIBUTING.md). The file numbers start at 00. The book shows Introduction as Chapter 1.

The earlier [Python pilot](source/pilot.ptx) is kept as a sample. It is outside the book.

## Publish on Runestone Academy

1. In `source/main.ptx`, update the author display name if desired. The document ID already matches the repository name. PreTeXt derives the Runestone output directory from this ID.
2. Confirm the course content license before requesting hosting. The public repository includes the quiz answers and embedded test cases.
3. Open a [Runestone book-hosting request](https://github.com/RunestoneInteractive/rs/issues/new) with your public repository URL, document ID, and Runestone username. The Runestone team registers the book and grants author access.
4. In the [Runestone Author Interface](https://author.runestone.academy/author), build a draft and try both quiz answers and code submissions. Publish the draft when ready.
5. In the [course creation form](https://runestone.academy/admin/instructor/create_course), select the published book as the base course, create a section, and share its unique course name with students. Use the Assignment Builder to pick which questions and labs will count for a grade.

After approving and merging a student pull request, rebuild the draft from GitHub, verify the changes, and publish again.

[Runestone publishing guide](https://pretextbook.org/doc/guide/html/sec-publishing-to-runestone-academy.html) · [Author interface](https://pretextbook.org/doc/guide/html/sec-the-author-interface.html)
