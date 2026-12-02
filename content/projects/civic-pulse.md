---
title: Civic Pulse
summary: Rates neighbourhoods on environment, infrastructure and livability with a 1–10 Green Score on an interactive 3D map.
owner: apoorva
stack:
  - React
  - Mapbox GL JS
  - FastAPI
  - Python
  - OpenStreetMap
  - Open-Meteo
order: 55
draft: false
---

## The problem

Tools that judge a neighbourhood either boil it down to one number like house prices or bury the answer in a spreadsheet nobody opens.

## What we built

A data pipeline that finds the neighbourhoods in a city, places each one on the map and pulls a dozen+ live signals from OpenStreetMap and Open-Meteo, covering air quality, green cover, roads, transit, safety, recycling and disaster risk. These are combined into a 1–10 Green Score, and every metric comes with an AI-written explanation.

Results appear on a live 3D map with colour-coded markers, metric layers and hazard zones. An AI assistant answers questions about each neighbourhood and runs on low-carbon infrastructure. Built at a hackathon.

## Stack

React with Mapbox GL JS for the 3D map, FastAPI and Python for the data pipeline and API, and open data from OpenStreetMap and Open-Meteo.

## See it

[Project details](https://www.apoorvakumartech.com/projects/civic-pulse)
