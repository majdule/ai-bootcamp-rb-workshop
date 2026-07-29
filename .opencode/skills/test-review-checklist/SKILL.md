---
name: test-review-checklist
description: Checklist to apply whenever writing or reviewing tests in this project.
---
# Test review checklist
Before declaring any testing task done, verify:
1. Happy path, at least one edge case, and at least one failure
   mode are covered.
2. Test names describe behavior ("includes items on the
   boundary"), not implementation.
3. No test depends on another test's side effects; each runs
   standalone.
4. Assertions check outcomes, not internals (no testing private
   helpers directly).
5. The full suite was run, and results are reported honestly —
   including failures.
Report the checklist status explicitly at the end of the task,
item by item.
