# Validation files

- `dataset_A.csv` — simulated survey, N = 300 (constructs PE, EE, BI). Used for PLS-SEM and CFA checks.
- `dataset_B.csv` — simulated survey, N = 400 (X, M, W, Y, formative F, Gender, Level, Area). Used for basic tests, mediation and moderation.
- `reference_pls_cfa.py` — reference values from plspm and semopy for Dataset A.
- `reference_basic_tests.py` — reference values from SciPy and statsmodels for Dataset B.

Run the scripts with Python 3 (`pip install pandas scipy statsmodels semopy plspm`), then load the same CSV files in QQB Studio's Statistics menu and compare.
