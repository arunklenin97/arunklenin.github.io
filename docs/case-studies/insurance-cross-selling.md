---
title: Winning Insurance Cross Selling
description: "How Team Cross Sellers won Kaggle's Binary Classification of Insurance Cross Selling (Playground S4E7) against 2,234 teams: a feature store, a three-stage stack of 78 weak learners, and a day-one post-processing find."
hide:
  - toc
---

[Back to case studies](index.md){ .cs-back }

<div class="cs-hero" markdown>

<span class="cs-teaser-eyebrow">Case study · Kaggle · 1st place</span>

<h1 class="cs-hero-title">Winning Insurance Cross Selling</h1>

<p class="cs-hero-lede">Kaggle Playground Series S4E7 asked which existing insurance customers would respond to a vehicle-insurance cross-sell offer. Competing as Team Cross Sellers with <a href="https://www.kaggle.com/ravi20076">Ravi Ramakrishnan</a>, we finished 1st of 2,234 teams. The win came from process, not from a single clever feature: a disciplined CV scheme, a versioned feature store, and a three-stage stack deep enough to absorb 78 weak learners without overfitting.</p>

</div>

<div class="cs-glance" markdown>
  <div class="cs-glance-item"><span class="cs-glance-value">1st</span><span class="cs-glance-label">Final placement</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">2,234</span><span class="cs-glance-label">Teams</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">78</span><span class="cs-glance-label">Weak learners</span></div>
  <div class="cs-glance-item"><span class="cs-glance-value">125+</span><span class="cs-glance-label">Experiments run</span></div>
</div>

## The problem

A large synthetic tabular dataset, generated from the well-known vehicle insurance cross-sell data, with a binary target: will this customer take the offer. 6,545 entrants, 2,425 participants, 2,234 teams and 15,844 submissions over a single month.

Two properties of the data shaped every decision that followed. First, the dataset was big enough that cross-validation tracked the leaderboard almost exactly, so local CV could be trusted and there was very little overfitting risk to defend against. Second, that same size made every experiment expensive. The binding constraint was not ideas, it was how many ideas could be trained, scored, and compared inside a month.

<p class="cs-pullquote">When CV and the leaderboard agree, the competition stops being a modeling problem and becomes a throughput problem.</p>

## Approach

<ol class="cs-steps" markdown>

<li markdown>
<p class="cs-step-title">Fix the validation scheme first, then never touch it</p>
One CV scheme for the entire month: `StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`. Every model, every feature set, and every blend was scored the same way, which made scores from different weeks directly comparable. We also settled the training data question early and kept three variants in play: competition data alone, competition plus the supplementary original dataset, and competition data with the supplementary set added in full to each fold. The third gave the strongest CV and became the primary setup.
</li>

<li markdown>
<p class="cs-step-title">Build a feature store instead of ad-hoc features</p>
Feature ideas were collated into a versioned store (twelve versions by the end) that emitted ready-to-use datasets for downstream experiments. Candidate features were screened on a single fold with a plain CatBoost model, and tested against the competition's synthetic training data only, so signal leaking in from the supplementary dataset could not flatter a feature. Centralizing this is what made brute-force experimentation viable: no experiment ever waited on feature code.
</li>

<li markdown>
<p class="cs-step-title">Commit real hardware and treat it as an MLOps problem</p>
We stepped off Kaggle's free compute onto A6000, A6000 Ada, A100, A5000, RTX 4090 and RTX 3090 hardware. Alongside it went the unglamorous scaffolding: a standard file and model naming convention, a well organized GitHub repository, and per-model CV and leaderboard tracking. That bookkeeping is what let us pick the right mix of models at the end rather than guessing.
</li>

<li markdown>
<p class="cs-step-title">Stack deliberately across two model families</p>
Three stages. Stages 1 and 2 each trained the same diverse pool: LightGBM (manual and LAMA), CatBoost, DenseLight and MLP neural networks, TabResNet, TabTransformer and AutoInt. Each pool ran both on the complete training data and as component models on natural segments of the data, previously insured and vehicle damage, alone and combined. Stage 3 was a single XGBoost stacker over selected out-of-fold predictions from both earlier stages. Tree models were stacked onto neural networks and neural networks onto tree models, on purpose: the diversity between the two families was worth more than any individual model's strength.
</li>

<li markdown>
<p class="cs-step-title">Exploit the duplicate overlap from day one</p>
Rows duplicated between the original dataset and the competition train and test splits allowed a target-reversal post-processing step. We found it on day one and every submission we made from then on, including the AutoML track entry and both final selections, carried it.
</li>

</ol>

<div class="cs-band" markdown>

### What made the difference

Three things, in order of impact.

**Throughput, protected by a fixed CV scheme.** 125+ experiments in a month is only useful if the scores are comparable. Freezing the fold split on day one turned a pile of runs into a ranked list.

**Diversity across families, not depth within one.** CatBoost with categorical features was the single best model, but the gains came from stacking neural architectures with it, not from tuning it harder.

**Deviating from the default.** We deliberately kept XGBoost out of the weak-learner pool. In isolation those models scored well, but adding them never improved the final CV. XGBoost earned its place only as the last-stage stacker, which turned out to be the strongest option for the CV to leaderboard relationship.

</div>

## What did not work

Worth recording, because the failures were not obvious in advance:

- **CatBoost as the stacker.** Strong as a weak learner, weak as the final combiner.
- **XGBoost weak learners.** Good standalone CV, no contribution to the ensemble.
- **Linear blending, Optuna, and hill climbing** for weight search.
- **Harmonic and geometric mean generalizations** of the blend.
- **LAMA dense models**, which caused memory overflows once stacking was layered on top.

## Takeaways

Committing real compute changes what is possible to try, and experiment tracking decides whether those tries add up to anything. Both are MLOps concerns rather than modeling ones, and neither is scored directly by the leaderboard, which is exactly why they are where the margin lives. And the norm is worth deviating from when the evidence says so: leaving the most popular gradient-boosting library out of the first two stages is what made the third stage work.

---

Full writeup on Kaggle: [Winning approach, Team Cross Sellers](https://www.kaggle.com/competitions/playground-series-s4e7/writeups/cross-sellers-winning-approach-team-cross-sellers) · Competition profile: [kaggle.com/arunklenin](https://www.kaggle.com/arunklenin)
