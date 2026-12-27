# Basic Java for C++ developers

If you know the basics of C++ and want to learn Java, start by reviewing the ideas you already know. Each lesson takes a familiar C++ example and shows how it translates into Java. Along the way, you'll predict results, put code in order, fix bugs, and check your understanding. Use made-up names and scores for the labs.

## License and contributions

This open-source book is distributed under the [MIT License](LICENSE). You can use it, adapt it, and share copies, including commercially, as long as copies or substantial portions retain the copyright and permission notices. The material comes without warranty.

Anyone can help make programming easier to teach and learn for today's students. See the [contribution guide](CONTRIBUTING.md) to suggest clearer explanations, better examples, or stronger exercises.

## Run the examples

Open [OnlineGDB](https://www.onlinegdb.com/), choose Java or C++ 17, and replace the starter text with one complete program. Choose **Text** under **Standard Input** for keyboard examples. The Files chapter shows how to add a text file. Programs marked FIX or TODO contain deliberate mistakes.

## Preview the book

Open this repository in VS Code or a GitHub Codespace. Open [the main file](source/main.ptx) and use the terminal in the project folder to build the **web** target. The CLI build includes the [book stylesheet](xsl/book-html.xsl), which puts Acknowledgments at the top of the contents and pairs the interactive Java exercises with C++.

```sh
pretext build web
pretext view web
```

To view the result in VS Code, choose **Simple Browser: Show** and paste the preview URL from the terminal.

For a new local setup, first make a Python virtual environment and run `python -m pip install -r requirements.txt` in it.

## Take the two checks

Start with the C++ readiness check. Use your report to see where you missed the most tasks, then spend extra time on those lessons and retry the tasks you missed. Take the final Java check after you've practiced the same skills in Java.

Each check has 16 topics with five tasks each. Predict the output, fill in a blank, spot a bug, put code in order, and fix a program. Each correct answer earns one practice point. The chart uses your latest checked answer and lists skipped tasks separately. You can also mark each reading complete for a reading point.

Use the full web build for the points and review plan. Keep using the same browser and site. The two charts are stored separately in that browser. Use **Clear this practice chart** on a shared computer when you finish. This does not erase answers or grades on a Runestone server.

The web preview lets you try three code changes. It shows results saved from real runs. On Runestone, edit the C++ or Java program and run it on three inputs. The Java labs in the lessons also use JUnit. All tests are public practice material.

Run `pretext build runestone` to build the server edition. The PreTeXt guide describes [programs and tests](https://pretextbook.org/doc/guide/html/topic-program.html) and [interactive exercises](https://pretextbook.org/doc/guide/html/topic-interactive-exercises.html).

## Chapter leads

| Chapter file | Lead | Goal and example |
| --- | --- | --- |
| [00-introduction.ptx](source/chapters/00-introduction.ptx) | drjean | See how to plan a project and check AI output |
| [01-readiness-check.ptx](source/chapters/01-readiness-check.ptx) | drjean | Find skills to review in C++ |
| [02-cpp-to-java-basics.ptx](source/chapters/02-cpp-to-java-basics.ptx) | Student 1 | Read a full name and print a receipt. Three items at $12.50 with 10% off and 7.5% tax cost $36.28. |
| [03-decisions-conditionals.ptx](source/chapters/03-decisions-conditionals.ptx) | Student 2 | Use conditions to check grades. Give 70 a C and reject 101. |
| [04-loops.ptx](source/chapters/04-loops.ptx) | Student 3 | Use nested loops to label seats. Three rows of four give 12 seats, ending at R3S4. |
| [05-functions-and-methods.ptx](source/chapters/05-functions-and-methods.ptx) | Student 4 | Write a method to find the mean. Scores of 80 and 91 give 85.50. |
| [06-arrays.ptx](source/chapters/06-arrays.ptx) | Student 5 | Visit each spot in an array. Count two good days in 10,000, 9,999, and 10,000 steps. |
| [07-files.ptx](source/chapters/07-files.ptx) | Student 6 | Read scores and handle an empty file. Print No scores if the file is empty. |
| [08-final-check.ptx](source/chapters/08-final-check.ptx) | drjean | Check the same 16 skills in Java |

The student labels are work slots. For credit and the pull request steps, see [the student guide](CONTRIBUTING.md). The file numbers start at 00. The Introduction is Chapter 0 and the Final Check in Java is Chapter 8.

The earlier [Python pilot](source/pilot.ptx) is kept as a sample. It is outside the book.

## For the instructor

The chapter files hold the questions. In a Java coding studio, place the matching C++ starter in a `<program>` directly after the exercise. For a Java bug or ordering puzzle, put the completed C++ excerpt in a `<pre>` element directly after the exercise. The stylesheet displays that excerpt only when a reader opens **Compare with C++**. The final check reuses the matching C++ repair programs from the readiness check.

The [web check settings](tools/checks.json) give the code choices and lesson links. After changing a coding task, review the program and all three choices. Run `python3 tools/prepare_checks.py` with a C++17 compiler and a JDK installed. It runs the programs locally, checks that each starter fails and just one change passes, and updates `assets/assessment-data.js`. Commit that file with the source change. Then rebuild both targets.

The checks use PreTeXt interactive features. Use `pretext validate web` and `pretext validate runestone` with Jing installed. Test an incorrect answer, a retry and a report in the full web book. Review the report in the hosted course too when upgrading the Runestone tools.

## Publish on Runestone Academy

1. Use the document ID in `source/main.ptx` when registering the book. It matches the repository name and determines the Runestone output directory.
2. Confirm the course content license before requesting hosting. The public repository includes the quiz answers and embedded test cases.
3. Open a [Runestone book-hosting request](https://github.com/RunestoneInteractive/rs/issues/new) with your public repository URL, document ID, and Runestone username. The Runestone team registers the book and grants author access.
4. In the [Runestone Author Interface](https://author.runestone.academy/author), build a draft and try both quiz answers and code submissions. Publish the draft when ready.
5. In the [course creation form](https://runestone.academy/admin/instructor/create_course), select the published book as the base course, create a section, and share its unique course name with students. Use the Assignment Builder to pick which questions and labs will count for a grade.

After approving and merging a student pull request, rebuild the draft from GitHub, verify the changes, and publish again.

[Runestone publishing guide](https://pretextbook.org/doc/guide/html/sec-publishing-to-runestone-academy.html) · [Author interface](https://pretextbook.org/doc/guide/html/sec-the-author-interface.html)
