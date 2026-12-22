# Help write Ready for Programming II

Pick your file from the [chapter list](README.md#chapter-leads). Ask the instructor which student slot is yours. Work on one chapter at a time so other students can work on theirs.

## Make an edit

1. Fork this repo. In your fork, make a branch such as `loops-seat-map`.
2. Open your file in [source/chapters](source/chapters). Keep the file name, labels, and XML IDs that are already there. The main file sets the order for the whole book.
3. Start with a C++ review. Ask the reader to predict a result. Show the same idea in Java. Give a short lab and end with an exit ticket.
4. Use short words and explain new terms. After at most five sentences, give the reader a task. Try a trace, a quiz, a code puzzle, or a bug to fix.
5. Give each new question its own label and XML ID. Start both with the chapter topic, such as `loops-skip-seat`. Give a clue for each wrong choice. For a Java lab, check a normal case and an edge case.
6. Run `pretext build web` and open the lesson with `pretext view web`. Try the right and wrong answers. If you change a lab, also run `pretext build runestone` and tell us which Java cases you tried.
7. Commit only the files you meant to change. Open a pull request to `drjean/ready4programming2` on `main`. Tell us what changed, how you checked it, and which lesson to open.

## Credit and privacy

If you want credit, put the name or GitHub handle you would like to use in your pull request. The instructor can add it to the chapter with your consent. A pull request and its comments are public.

Keep real names from class lists, grades, private notes, exam items, and your own lab answers out of this repo. Turn in class work through the course site.

The instructor reviews each change. Approved edits go into the next build. [GitHub explains how to open a pull request from a fork](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork).
