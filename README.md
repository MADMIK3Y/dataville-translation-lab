# ∆ DataVille Translation Lab — v1.1 (M1)

**One data concept. Four toolkits.** A dependency-free interactive learning app for SQL, pandas, PySpark and Excel.

The home page also links to an SQLAlchemy bridge and D493 Things That Hit review pages. The bridge is a separate object-to-database walkthrough; SQLAlchemy is an ORM, not a fifth equivalent of pandas or Excel.

## Open locally

Open `index.html` in your browser. No installation, server, Python environment, or accounts required. All simulated operations run in the browser on a fixed eight-row sample dataset.

## M1 changes (November 2026)

- **Wrap code** toggle. Soft wrapping is on by default in the main code block and four-way comparison; turning it off restores horizontal scrolling. Copying always uses the original code string.
- **Contextual playground:** only applicable sliders appear for an operation, and the playground disappears when neither slider applies.
- **Favorites:** ☆ Favorite button, ★ marker in the operation list, and Favorites-only filter. Favorites are saved in your browser using localStorage when available; no server account or synchronization.
- **Before and after:** original eight-row dataset and output are visible for comparison, with independent row counts and a short row-count explanation. The source remains fixed in this milestone.

**Not included yet:** animated joins, query grading, prediction mode, alternate datasets, or uploads. Those are later milestones in the product spec.

## Features

- 23 searchable operations: filter, select, sort, top N, group, count, distinct, nulls, fill missing, conditions, average, HAVING, joins, union, window totals, rank, cumulative sums, CTEs, lookups, Spark partitioning, pivot, type casts, and exports.
- Category filters and study-priority labels (practical learning judgment, **not** measured industry adoption percentages).
- Side-by-side SQL, pandas, PySpark and Excel examples.
- Adjustable threshold and top-N sliders only where applicable.
- Live simulated result table alongside the original sample data.
- Memory hooks, common traps, and notes on dialect differences.
- Dark/light mode and responsive layout.

## Important limits

- The SQLAlchemy bridge uses a browser simulation to show the difference between a pending object, a committed SQLite row, and a query in a new session. It does not run Python or SQLite. The SQL pane explains equivalent intent rather than showing the exact generated SQL.

- This is a **translator and browser simulation**, not a SQL/Python/PySpark interpreter. Generated code is intended for the corresponding environment, with stated dependencies and assumptions.
- SQL examples generally follow PostgreSQL; SQL dialects differ.
- PySpark code snippets assume `from pyspark.sql import functions as F`; Window examples also need `from pyspark.sql import Window`.
- pandas examples assume `import pandas as pd`, a pandas DataFrame named `df`, and, for conditional labels, `import numpy as np`.
- Excel examples assume columns A:F correspond to `id, customer, region, product, amount, status`, with headers in row 1 and rows 2:9 containing data. Some formulas require modern Excel (Microsoft 365 or newer).
- A few examples use additional conceptual source tables, explicitly described in their operation notes.

## Publish using GitHub Pages

1. Create a **public** GitHub repository named `dataville-translation-lab`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`; save.
4. Once deployed, the expected URL is `https://madmik3y.github.io/dataville-translation-lab/` (not live until you publish it).

## Portfolio framing

This project demonstrates consistent semantic mapping across data tools, UI state management, data-quality considerations, technical documentation, and practical skill transfer. Future upgrades: searchable operations sourced from JSON, quiz mode, saved progress, and a project registry.
