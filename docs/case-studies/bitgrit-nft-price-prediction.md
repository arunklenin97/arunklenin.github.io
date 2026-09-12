---
title: Predicting NFT Prices by Panel
description: "2nd globally in bitgrit's NFT Price Prediction Challenge: a log-transformed target, count-based encoding for 15,000-category features, and a panel regression that fits one model per cluster instead of one model for everything."
hide:
  - toc
---

[Back to case studies](index.md){ .cs-back }

<div class="cs-hero" markdown>

<span class="cs-teaser-eyebrow">Case study · bitgrit · 2nd globally</span>

<h1 class="cs-hero-title">Predicting NFT Prices by Panel</h1>

<p class="cs-hero-lede">bitgrit's NFT Price Prediction Challenge asked for the last sale price of an NFT from collection metadata and Twitter activity, scored on RMSE. A single global model found very little structure in the data. Instead of hunting for a better global model, I broke the dataset into 25 clusters and fitted a separate model to each one. That, plus a log-transformed target, took the solution to 2nd place worldwide and a $1,000 prize with an NFT token.</p>

</div>

<div class="cs-glance" markdown>
  <div class="cs-glance-item"><span class="cs-glance-value">2nd</span><span class="cs-glance-label">Global placement</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">25</span><span class="cs-glance-label">Panel clusters</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">5</span><span class="cs-glance-label">Primary solutions</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">0</span><span class="cs-glance-label">GPUs used</span></div>
</div>

## The problem

Four tables joined on a shared collection identifier: the NFTs themselves, the collections they belong to, and per-collection Twitter statistics. The target was the last sale price and the metric was RMSE.

The data fought back in three specific ways. The price distribution was heavily skewed with a long tail of outliers. Most features were discrete rather than continuous, so treating them as numeric threw away information. And one feature, a rarity rank, carried 15,556 distinct categories, which is unusable as-is for any encoding that produces a column per level.

Underneath all of that was the real difficulty: fitted globally, the features explained very little. There was no single strong relationship to find.

<p class="cs-pullquote">When the whole dataset shows no pattern, stop looking for a better global model and start looking for subsets that do have one.</p>

## Approach

<ol class="cs-steps" markdown>

<li markdown>
<p class="cs-step-title">Transform the target before touching the model</p>
A log transformation of the NFT price turned the target into the chi-square-like shape you would expect, and it moved the metric more than any modeling choice that followed. Numeric features got the same treatment, with a correction so zeros survive it. This was the single highest-leverage step in the whole solution.
</li>

<li markdown>
<p class="cs-step-title">Treat the discrete features as what they are</p>
The rarity rank and a related max-rank feature had fewer unique values than 10% of the population, so they became categorical with an explicit bin for missing rather than being imputed. The rarity score was filled with zero, since a missing score means no score exists. Sales and creation dates turned out to cluster on a handful of days, each under 1% of the population, so the date fields became categorical too, with sale year, sale month, and the gap between creation and sale derived from them. Features with a single unique value, such as platform fees and website or Twitter presence flags, were dropped.
</li>

<li markdown>
<p class="cs-step-title">Encode high cardinality by population, not by level</p>
Rare categories were clubbed first, collapsing one rarity-rank feature from 15,556 levels to 2 and a related max-rank feature from 11 to 9, at which point one-hot encoding became parsimonious enough to use. Everything else went through count-based label encoding, ranking each category by how much of the population sits in it. That handles high and low cardinality with the same mechanism and keeps the feature count flat. Two processed datasets came out of this stage, one with the transformation applied and one without, and both were carried through modeling.
</li>

<li markdown>
<p class="cs-step-title">Fit a panel instead of a model</p>
The core idea. K-means clustering, with k chosen by an elbow visualizer, split the data into 25 subsets, and each subset got its own fitted model. Around this I built a small reusable pipeline: one path fits a single algorithm with fixed hyperparameters across every subset, another runs a randomized hyperparameter search per subset, and a third replays the hyperparameters that search found so the expensive tuning step runs once rather than every time. Subsets holding train but no test rows are skipped; leftover test rows with no matching train subset are pooled at the end and fitted against the rest of the data, so nothing is dropped.
</li>

<li markdown>
<p class="cs-step-title">Diversify, then average</p>
Five primary solutions came from that machinery: gradient boosting and XGBoost panels over the first dataset, and Extra Trees, gradient boosting, LightGBM and XGBoost panels over the second, some with per-cluster hyperparameters. The two final submissions were simple and geometric averages over those five and over each other. No learned stacker, no weight optimization: with per-cluster models already doing the specialization, plain averaging was what held up.
</li>

</ol>

<div class="cs-band" markdown>

### What made the difference

**The target transformation.** Log scaling the price did more for RMSE than any algorithm change. It is the first thing to try on a skewed target and it is easy to skip past on the way to model selection.

**Segmenting instead of generalizing.** Panel regression is standard in econometrics and underused in competition ML. Fitting 25 local models to a dataset with no global signal beat every attempt to find one strong global model.

**Encoding chosen for the shape of the data.** Count-based label encoding on a 15,000-category feature, one-hot only after rare-category clubbing made it cheap. The encoding decision was made per feature, on evidence, rather than applied uniformly.

</div>

## What did not work

A set of plausible engineered features was built and then discarded, because none of them improved the score:

- **Twitter volume aggregates**: total likes, retweets and replies, each computed as the average times the number of tweets in range.
- **Count features across the join**: collection count per NFT ID, NFT distribution per collection, and the population distributions of both.
- **Treating all low-cardinality numerics as categorical**, using a threshold of 100 unique values. Reasonable in principle, no gain in practice.

## Takeaways

The whole solution ran on free Google Colab with 12.7 GB of RAM and no hardware accelerator. What carried it was structure: the right target transformation, encoding chosen per feature, and a panel design that let a lot of small, cheap models cover ground a single large one could not. Extra Trees makes the final solution non-deterministic, which is worth knowing rather than hiding, and repeated runs agreed with each other to better than 99% on the competition's own scoring.

---

Competition profile: [kaggle.com/arunklenin](https://www.kaggle.com/arunklenin)
