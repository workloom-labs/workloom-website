---
title: Financial anomaly detection on journal entries
summary: Finds posting errors and suspicious entries in an accounting ledger, with a live dashboard that shows what each method catches.
owner: eshan
stack:
  - PostgreSQL
  - SQL
  - Python
  - scikit-learn
  - XGBoost
  - Power BI
  - Streamlit
liveUrl: https://financial-data-analysis-ai-agent.streamlit.app/
order: 30
draft: false
---

## The problem

During month-end close, finance teams check thousands of journal entries for duplicates, typos and entries posted to the wrong period. Done by hand, it's slow, and mistakes slip through.

## What we built

A synthetic accounting ledger of about 114,000 entries, with deliberately planted errors of eight types (including duplicates, transposed digits, backdated entries, round-number estimates, unmatched bank items and segregation-of-duties breaks) at three difficulty levels. Some hard cases were left undetectable on purpose, so the results stay honest.

The detection runs in two layers:

- **Rules and statistics:** Benford's Law, z-scores by account segment, Isolation Forest and fuzzy bank reconciliation, all built on a SQL feature table that only uses past data, so nothing leaks from the future.
- **Machine learning:** logistic regression, Random Forest and XGBoost, with SHAP explaining why each entry was flagged.

The results feed a Power BI dashboard and a live Streamlit app that shows what each method catches and misses.

## Stack

SQL on PostgreSQL does most of the work, including features and checks. Python handles the statistical tests and models. Power BI and Streamlit present the results to a finance audience.

## See it

[Open the live dashboard](https://financial-data-analysis-ai-agent.streamlit.app/) · [Code on GitHub](https://github.com/Eshan-kumar-jain/Financial-Data-Analysis-AI-Agent)
