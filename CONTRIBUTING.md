# Help write Ready for Programming II

Pick your starter file in the [chapter list](README.md#chapter-leads). Each chapter has a goal and an example you can check. The instructor keeps the book order, the two checks, and the build settings under review.

## Write one lesson in your fork

1. Fork the repo. In your fork, make a branch such as `loops-seat-map`. Edit just your assigned file in [source/chapters](source/chapters).
2. Follow the [pilot](source/pilot.ptx) for the lesson plan. For the Java code and unit tests, use [Loops](source/chapters/04-loops.ptx). Keep the labels and XML IDs of existing tasks. Give new tasks their own IDs and labels.
3. Start with a C++ review. Ask what the code will print. Show the same idea in Java. Work through one example by hand so the reader can see how you got the answer.
4. Use short words. Explain new terms. After at most five sentences, give the reader something to do. Include at least two multiple-choice questions. Explain why each choice works or fails.
5. Give one coding task. Put starter code in `<code>` and unit tests in `<tests>`. Check a normal case and an edge case. End with a short exit ticket.

## Preview and ask for a review

Run `pretext build web` and `pretext view web` in your fork. Open your chapter and try the right and wrong choices. Run `pretext build runestone` to check the server build. Try the code locally or in a Runestone course that has the exercise.

Commit your chapter. [Open a pull request from your fork](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork) to `drjean/ready4programming2` on `main`. State the goal and give a sample input and output. Ask one classmate to review the chapter before the instructor merges it.

## Review a classmate’s chapter

Try a correct solution and one common mistake. For example, change `>=` to `>` in a step counter. A day with exactly 10,000 steps must count. Tell the author which check caught the bug. If both versions pass, ask for a stronger test. Check that a new reader could follow the feedback.

The author fixes any problems and builds again. The instructor reviews the changes and merges the pull request after peer review.

## Credit and privacy

If you want credit, give your preferred display name or GitHub handle in the pull request. The instructor will add it to the chapter and the chapter list with your consent. You can leave the credit line blank.

GitHub comments and commits are public. Use made-up names and scores. Keep private notes, class lists, grades, exam items, and your own lab answers out of the repo. Turn in class work through the course site.
