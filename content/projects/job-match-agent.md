---
title: Job-match agent
summary: Upload a CV and get the best-matching new job postings, ranked and exported to Excel with links.
owner: eshan
stack:
  - Python
  - Streamlit
  - Claude
order: 40
draft: true # [CONFIRM] set to false once the details below are checked
---

## The problem

Job hunting across many job boards means hours of searching, opening postings and judging each one against your CV, every single day.

## What we built

An app where you upload your CV, choose roles, a country and cities, and a time window such as the last 24 or 48 hours. It collects recent postings, ranks them against the CV and returns the top 10, 20 or 50 matches as an Excel sheet with links and, where available, recruiter contacts.

[CONFIRM] If the ATS version is in use, add: it reads public company job feeds (Greenhouse, Lever, Ashby, Workable and others) directly, scores each role on a 1–5 scale and skips postings that are no longer live.

It turns a slow daily routine into a single step, which is the same thing we do for clients' manual work.

## Stack

Python does the collection and matching, Claude helps rank roles against the CV, and Streamlit gives it a simple web interface.

## See it

[CONFIRM] Add the live app link or a 30–60 second demo video.
