---
title: Thread Forge
summary: A Kanban board that runs itself from a team's Discord chat, assigns tasks by skill and closes them from GitHub commits.
owner: apoorva
stack:
  - Next.js
  - TypeScript
  - Python
  - Discord API
  - Google Gemini
  - MongoDB Atlas
  - GitHub webhooks
  - Redis
order: 25
draft: false
---

## The problem

On a fast team build, the first hours go on coordination: who owns what and what gets built first. Then someone has to keep the project board up to date by hand.

## What we built

A bot that watches the team's Discord channel. Every message is classified by Google Gemini as creating, updating, completing or deleting a task, with its type, priority and the skills it needs. Tasks are routed to the right role from a library of 16+ engineering roles. Bigger items open their own thread, and replies like "yeah go for it" count as votes.

The board is a live Kanban with drag-and-drop columns and per-person filters. A GitHub webhook matches each pushed commit to open cards and moves a match to Done automatically. Anyone can ask the bot "what is Alice working on?" and get an answer from the live board. If the AI quota runs out, a keyword fallback keeps it running.

It's the kind of automation we build for clients: the work people already do in chat becomes a tracked process with no extra steps.

## Stack

Python and the Discord API run the bot, Gemini handles intent and answers, and Next.js with TypeScript powers the live board. MongoDB Atlas stores tasks, Redis caches, and GitHub webhooks close cards.

## See it

[Project details](https://www.apoorvakumartech.com/projects/thread-forge)
