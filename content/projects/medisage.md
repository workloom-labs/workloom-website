---
title: MediSage
summary: A health-information assistant that combines semantic search and a medical knowledge graph to give more complete answers.
owner: apoorva
stack:
  - Python
  - LangChain
  - OpenAI
  - ChromaDB
  - Neo4j
  - Streamlit
order: 45
draft: false
---

## The problem

Medical questions rarely have clean answers. Symptoms overlap between conditions, and a search that finds the right disease can still miss the facts that matter about it.

## What we built

A five-step pipeline for each question. A small model first rewrites the question into a cleaner form and finds the disease being asked about. Two searches then run side by side: a vector search over medical Q&A, and a knowledge-graph lookup of symptoms, causes and treatments. LangChain combines both, and the language model writes an answer grounded in that evidence. Users can type or speak their question.

For information only, not medical advice.

## Stack

Python with LangChain and OpenAI models, ChromaDB for vector search and Neo4j for the knowledge graph, served through Streamlit.

## See it

[Project details](https://www.apoorvakumartech.com/projects/medisage)
