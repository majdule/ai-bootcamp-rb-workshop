---
name: data-quality-checklist
description: Checklist to apply whenever profiling, validating, or transforming a dataset.
---
# Data quality checklist
Before declaring any data task done, verify and report:
1. Row count, and count of exact duplicate rows.
2. Null/empty percentage per required column.
3. Distinct formats per date/time column, and per categorical
   column (casing!).
4. Source files untouched — all outputs written to reports/.
5. Every number in the report is reproducible: include the exact
   command or script.
Report the checklist status explicitly at the end of the task,
item by item.
