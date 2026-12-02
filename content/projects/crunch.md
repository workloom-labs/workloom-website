---
title: Crunch
summary: Turns a gig worker's bank statement into a 0–100 Financial Survival Score with an action plan and an AI coach, in 6 languages.
owner: apoorva
stack:
  - React
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
  - Google Gemini
  - Groq
  - ElevenLabs
order: 28
draft: false
---

## The problem

Gig workers and freelancers have irregular income, quarterly self-employment taxes and no employer benefits. Most finance apps are built for salaried people and don't help them see how safe they are.

## What we built

Upload a bank statement and Crunch reads it, then gives a 0–100 Financial Survival Score made of four visible parts: cash runway, income stability, savings cushion and insurance. It flags the worst month, estimates the quarterly tax reserve and turns the result into a "Do this now" checklist.

An AI financial coach answers questions using the user's real numbers, with a backup model so it never goes quiet, and a crisis advisor plans for shocks like job loss. Every answer can be read aloud, and the whole app works in English, Spanish, Chinese, Vietnamese, Arabic and French.

## Stack

React and TypeScript with Tailwind CSS and shadcn/ui for the app. Google Gemini runs the coach, with Groq (LLaMA 3.3 70B) as a fallback, and ElevenLabs reads answers aloud.

## See it

[Project details](https://www.apoorvakumartech.com/projects/crunch)
