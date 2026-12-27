"""Reference values for QQB Studio's basic tests (Dataset B). Requires scipy, statsmodels, pandas."""
import pandas as pd
from scipy import stats
import statsmodels.formula.api as smf
df = pd.read_csv('dataset_B.csv')
a = df[df.Gender == 'Female'].Y1; b = df[df.Gender == 'Male'].Y1
print('Welch t-test:', stats.ttest_ind(a, b, equal_var=False))
print('One-way ANOVA:', stats.f_oneway(*[g.Y1 for _, g in df.groupby('Level')]))
print('Chi-square:', stats.chi2_contingency(pd.crosstab(df.Gender, df.Level), correction=False)[:3])
r = smf.ols('Y1 ~ X1 + M1 + W1', df).fit(); print(r.summary())
