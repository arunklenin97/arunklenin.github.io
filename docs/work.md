---
title: Experience
description: "Six years across AI research and quantitative risk: LLM fine-tuning and model compression at Commonwealth Bank AI Labs, quantitative modeling at Wells Fargo, risk analytics at ICICI Bank."
---

# Experience

<div class="highlights-strip" markdown>
  <span class="stat-chip"><strong>6+ yrs</strong> across AI research, risk analytics & fintech</span>
  <span class="stat-chip"><strong>3</strong> organizations: CBA, Wells Fargo, ICICI Bank</span>
  <span class="stat-chip"><strong>Lead author</strong> EmbGen preprint (arXiv)</span>
</div>

<div class="timeline" markdown>

<div class="timeline-entry reveal" markdown>

## :material-bank: Commonwealth Bank of Australia, AI Labs

<div class="timeline-meta" markdown>
<span class="timeline-date">Bengaluru, India</span>
</div>

### Data Scientist

<div class="timeline-meta" markdown>
<span class="timeline-date">Jul 2026 - present</span>
</div>

Knowledge representation, LLM fine-tuning, model compression, and agentic AI safety research.

**Customer Privacy Protection: NER Fine-tuning & Model Compression**

- Replaced a deterministic, rule-based system for detecting customer personal identifiers with a fine-tuned NER model
- Designed a custom synthetic data generation framework to build the training set, improving accuracy ~15% over fine-tuning directly on the limited, noisy real data available
- Merged fine-tuned variants using model souping, and applied Viterbi decoding with custom loss functions to lift sequence-level accuracy
- Compressed the model with structured pruning and distillation to roughly half the size and 2-3× faster inference than the teacher, at under 1% performance drop, the deciding factor for deployment latency and cost

**Agentic AI Safety: User Vulnerability Research**

- Researching how LLMs behave when a user discloses a vulnerability (mental health pressure, financial hardship, bereavement) as a secondary concern while pursuing a primary task in an agentic system
- Built the scenario simulation framework and the evaluation pipeline over a benchmark of these scenarios
- Benchmarked behavior across defined vulnerability classes and model families (Claude, GPT, and open-weight models), to establish which models handle which forms of vulnerability and what additional safeguards each requires
- Under review, NeurIPS 2026

</div>

<div class="timeline-entry reveal" markdown>

### Senior Associate Data Scientist

<div class="timeline-meta" markdown>
<span class="timeline-date">2024 - Jun 2026</span>
</div>

Applied research team covering LLM fine-tuning, agentic AI systems, and MLOps, with a focus on knowledge-representation-driven system design for downstream task performance.

#### LLM Fine-tuning & Agentic Systems

**EmbGen: Synthetic Data Generation Algorithm**

- Generates training data that captures concept relationships across documents
- Outperformed existing baselines on internal benchmarks
- Lead author; see [Research](#research)

**LLM Fine-tuning**

- Fine-tuned an open-source LLM for a customer-facing banking task using an adapted Synthetic Continued Pretraining approach to generate large volumes of training data from noisy, insufficient real data
- Outperformed frontier closed-weight models on binary accuracy across multiple internal use cases, with the fine-tuned model learning internal bank taxonomy and responding more accurately to customer problems
- Enabled production deployment of an open-source model in place of external APIs

**Drift & Anomaly Detection for Deployed Agents**

- Designed a methodology detecting both distributional drift and semantic anomalies in production Gen AI agents, combining embedding-based domain representation with LLM-scored neighbourhood retrieval
- Outperformed projected Wasserstein distance on drift detection and Local Outlier Factor on anomaly detection across the evaluation datasets

**Customer Vulnerability Detection (PoC)**

- Built the proof of concept the safety research above grew out of, identifying customer vulnerability in conversation so downstream systems can apply the right policy response, whether escalation, a support channel, or none

**Infrastructure & Tooling**

- Trained and fine-tuned LLMs at scale on AWS SageMaker and HyperPod, with vLLM for efficient inference and Kubernetes for distributed training
- Used MLflow for experiment tracking across projects, keeping training runs reproducible

</div>

<div class="timeline-entry timeline-entry--muted reveal" markdown>

## :material-finance: Wells Fargo: Senior Quantitative Model Solutions Specialist

<div class="timeline-meta" markdown>
<span class="timeline-date">Jul 2022 - Jun 2024</span>
<span class="timeline-sep">·</span>
<span class="timeline-date">Bengaluru, India</span>
</div>

Quantitative modeling, economic forecasting, and production ML systems in financial risk.

**Economic Forecast Tool (full stack)**

- Built both the backend and the front end of a tool giving leadership instant access to economic forecasts, including comparison against the previous quarter's forecasts
- Replaced a manual Excel process that had taken analysts several days each cycle
- Automated structured chart and table generation directly into PowerPoint templates, producing hundreds of slides within minutes
- Designed the UI for non-technical users, so leadership could self-serve without an analyst in the loop

**Pre-Provision Net Revenue (PPNR) Model**

- Supported annual CCAR submissions and mid-year financial assessments
- Ran six statistical forecast models and analyzed key drivers
- Achieved a 90x efficiency improvement through Python automation
- Integrated PSI monitoring into the production control process

**Customer Attrition NLP Challenge**

- 9th place globally out of thousands of entries (one of two Indian teams in the top 10)
- Built an NLP solution using customer-bank communication data
- Applied RoBERTa, AllenNLP, TF-IDF, BERT, and topic modeling (Gensim)
- Weighted ensemble models with balanced class weights on PCA components

</div>

<div class="timeline-entry timeline-entry--muted reveal" markdown>

## :material-bank-outline: ICICI Bank: Manager 1, Risk Analytics

<div class="timeline-meta" markdown>
<span class="timeline-date">Oct 2020 - Jun 2022</span>
<span class="timeline-sep">·</span>
<span class="timeline-date">Mumbai, India</span>
</div>

Risk modeling, statistical profiling, and production model monitoring for the retail portfolio.

**Master Rating Scale Development**

- Developed an instrumental rating scale for risk differentiation
- Used K-means clustering for PD bin formation in the retail portfolio

**Statistical Profiling Model for Sales Hiring**

- Quantified behavioral psychology for candidate scoring
- Used AHP (Analytic Hierarchy Process) and Mahalanobis distance
- Personality trait assessment using PCA

**SME ML Model Monitoring**

- PSI-CSI analysis for model stability evaluation
- Automated feature recategorization and WOE computation
- Built Python-based production monitoring scripts

**Model Validation (US GAAP CECL)**

- Automated PD-LGD aggregation for the retail portfolio
- Validated ARIMAX models across 21 retail segments
- Systemic factor estimation using Nelder-Mead optimization

</div>

</div>

<span class="eyebrow">Preprint</span>

## Research

<div class="pub-card reveal" markdown>

<p class="pub-card-title" markdown>[EmbGen: Teaching with Reassembled Corpora](https://arxiv.org/abs/2605.19394)</p>

<p class="pub-card-authors" markdown>Arun K Lenin, Kai Rouse, Andrea Nicastro, Anna Leontjeva</p>

<p class="pub-card-meta" markdown>Lead author · arXiv:2605.19394 · May 2026</p>

A synthetic data generation algorithm for LLM fine-tuning that captures how concepts relate across a document rather than in isolation; outperformed existing baselines on internal benchmarks.

</div>

<span class="eyebrow">Academic foundation</span>

## Education

<div class="reveal" markdown>

**B.Tech in Chemical Engineering** (Minor: Data Driven Modeling & Systems Engineering)
Indian Institute of Technology Madras, 2020

Coursework: Applied Time Series Analysis, Multivariate Data Analysis, Machine Learning for Engineering, Mathematics for Data Science

??? info "Academic Projects"

    **Model Identification using IPCA & NCA**

    - Face recognition on the YaleFace dataset
    - Pipeline network leak detection and chemometrics calibration

    **Time Series Forecasting**

    - SARIMA modeling with ACF/PACF analysis

    **Credit Card Fraud Detection**

    - SVM implementation (linear, quadratic, and Gaussian kernels)
    - 91% accuracy using grid search and 10-fold cross-validation

</div>

<span class="eyebrow">Beyond the work</span>

## Community & Mentoring

<div class="reveal" markdown>

- **Hackathon Problem Design**: designed the problem statement for a CBA India hackathon within two months of joining, and for the Gen AI Banking Hackathon, a three-week program guiding 30 graduate hires through real, use-case-driven projects
- **Competitive ML Learning Programme**: co-built a community learning program
- **Mentoring**: guided junior data scientists through independent research projects
- **Campus Recruitment**: designed coding assessments and recruited at IITs

</div>

<span class="eyebrow">Toolkit</span>

## Technical Skills

<div class="skills-grid" markdown>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">Languages</span>
<p class="skill-card-items" markdown>Python, PySpark, R, SQL, MATLAB, Bash</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">ML / Deep Learning</span>
<p class="skill-card-items" markdown>LLM fine-tuning, LoRA/QLoRA adaptation, synthetic data generation, data selection (SIFT/submodular), NER/PII detection, ensemble methods, multimodal VLM fine-tuning, reinforcement learning, structured pruning, distillation, quantization</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">Algorithms & Statistics</span>
<p class="skill-card-items" markdown>UMAP, HDBSCAN, Gaussian Processes, K-means clustering, PSI/CSI analysis, submodular optimization, drift detection</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">NLP & Evaluation</span>
<p class="skill-card-items" markdown>RoBERTa, AllenNLP, BERT, GENSIM, TF-IDF, LLM-as-judge evaluation</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">Cloud & Infrastructure</span>
<p class="skill-card-items" markdown>AWS SageMaker, HyperPod, vLLM, Kubernetes, distributed training</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">MLOps & Tools</span>
<p class="skill-card-items" markdown>MLflow, Optuna, H2O.ai, Tableau, modular OO architecture, reproducible experiment tracking</p>
</div>

<div class="skill-card reveal" markdown>
<span class="skill-card-label">Libraries</span>
<p class="skill-card-items" markdown>Keras, NumPy, Pandas, NLTK, Gensim, Scikit-learn</p>
</div>

</div>
