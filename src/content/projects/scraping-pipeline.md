---
publication: 'published'
title: 'Colombian Rent, Sale and Used-Car Prices'
date: '2026-11-23'
link: 'https://github.com/LGuillermoAngaritaG/scraping_listings'
tags: ['Machine Learning', 'MLOps', 'Databricks', 'Data Engineering', 'Web Scraping', 'Open Source']
category: 'research'
source_visibility: 'public'
license: 'MIT'
status: 'prototype'
description: 'End-to-end ML on Databricks: daily scrapers feed a medallion pipeline, monthly retrains promote a model only when it beats the champion, and every listing gets a price range and a good-deal flag.'
skip: false
display_order: 2
image: 'projects/scraping-listings.png'
image_alt: 'Streamlit app on Databricks estimating the price of a listing.'
image_fit: 'contain'
---

End-to-end ML on Databricks: daily scrapers feed a medallion pipeline, monthly retrains promote a model only when it beats the champion, and every listing gets a price range and a good-deal flag.

[View source](https://github.com/LGuillermoAngaritaG/scraping_listings) · [Databricks README](https://github.com/LGuillermoAngaritaG/scraping_listings/blob/main/databricks/README.md)

## What it does

- **Collects listings every day.** GitHub Actions runs 16 property searches on Fincaraiz and Metrocuadrado 7 times a day, and scrapes six used-car dealers once a day. Each run sends its files straight to Databricks.
- **Cleans them in a medallion pipeline.** A Lakeflow pipeline loads only new files with Auto Loader and builds bronze, silver and gold tables for properties and cars.
- **Predicts three prices.** Monthly rent, sale price and used-car price. Each month, Optuna tunes LightGBM, CatBoost and XGBoost, and the best one or their average wins.
- **Never promotes a worse model.** A new version becomes the champion in Unity Catalog only if it beats both the old champion and a simple baseline. A weekly monitor starts a retrain when the rent error grows too much.
- **Finds and emails good deals.** Every active listing is priced daily with a likely range, and two daily emails send the new deals.
- **Shows it all.** A Streamlit app, an AI/BI dashboard with barrio maps, two model serving endpoints and a Genie space.

## Results

Test error (MAPE) on listings the models did not train on:

| Model     | Model error | Baseline error                    |
| --------- | ----------- | --------------------------------- |
| Rent      | 38%         | 81% (barrio median)               |
| Sale      | 19.4%       | 52.5% (barrio median)             |
| Used cars | 10.4%       | 19.8% (same line and year median) |

## Access and source

Research & experiments. Open source · MIT. Built on Databricks Free Edition. Academic and educational scope.
