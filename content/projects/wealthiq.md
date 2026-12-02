---
title: WealthIQ
summary: An AI agent on the Claude API that turns NSE/BSE stock fundamentals into a plain-English analysis.
owner: eshan
stack:
  - Claude API
  - Anthropic SDK
  - Next.js
  - TypeScript
  - Vercel
liveUrl: https://wealth-iq-a-stock-analyzer.vercel.app/
order: 20
draft: false
---

## The problem

Fundamental analysis of Indian stocks is buried in dense financial reports. Reading them well takes hours and some financial background, which keeps most retail investors from doing it.

## What we built

A web app where you enter an NSE or BSE ticker and get a structured, plain-English report. Behind it, an agent on the Claude API runs several reasoning steps: valuation (P/E, P/B, EV/EBITDA), growth (revenue and earnings growth), financial health (debt and cash flow) and ownership (promoter and institutional holding). It then combines the four into one report with clear sections and risk flags, and each conclusion points back to the figure it came from.

It shows how an AI agent can turn expert work into something anyone can read, the same approach we use in client AI Assistant builds.

## Stack

The Claude API with the Anthropic SDK runs the multi-step analysis. Next.js and TypeScript power the web app, deployed on Vercel.

## See it

[Try WealthIQ live](https://wealth-iq-a-stock-analyzer.vercel.app/)
