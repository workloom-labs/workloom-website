---
title: Medical RAG chatbot
summary: A chatbot that answers medical questions using only a medical reference source, instead of guessing.
owner: eshan
stack:
  - Python
  - LangChain
  - Vector database
  - Flask
order: 50
draft: true # [CONFIRM] set to false once the details below are checked
---

## The problem

General chatbots can sound confident while making things up, which is risky for health questions. A useful assistant should answer only from trusted material.

## What we built

A chatbot that uses retrieval-augmented generation (RAG). The reference material [CONFIRM: e.g. a medical reference book in PDF] is split into passages and stored in a vector database. For each question, the bot finds the most relevant passages and answers from them, through a simple Flask web chat.

For information only, not medical advice.

The same pattern powers our AI Assistant builds: a client's own documents in place of the medical source.

## Stack

LangChain connects the language model [CONFIRM: which model] to the vector database [CONFIRM: e.g. Pinecone], and Flask serves the chat page.

## See it

[CONFIRM] Add the GitHub repo link or a 30–60 second demo video.
