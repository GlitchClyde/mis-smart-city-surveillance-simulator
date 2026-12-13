# Smart City Surveillance Ethics Simulator

**IS 201 Final Project · Technology and Society Ethics Simulator**
University of the Philippines Open University · Master of Information Systems

**Live site:** https://glitchclyde.github.io/smart-city-surveillance-simulator/
**Presentation and demo video:** [YouTube link to be added]

---

## Abstract

Cities increasingly propose AI-enabled cameras in public space as a tool for public safety. These systems are not a single choice but a bundle of linked design decisions: what the software may detect, where cameras are placed, how long data is kept and shared, who oversees the system, and what computing infrastructure runs it. Each decision redistributes benefits and burdens among different groups.

This project is an interactive, browser-based ethics simulator that makes those trade-offs visible. Users set five deployment decisions and observe how five consequence indicators respond (equity, accountability, sustainability, privacy and public safety), together with a plain-language account of who gains, who loses and which values are traded off. The scoring model is deterministic, rule-based and fully disclosed. All weights are hypothetical and are presented as an aid to ethical reasoning, not as a prediction or a policy recommendation.

## 1. Research question and objectives

**Guiding question.** How do alternative design and governance choices for AI-enabled public surveillance redistribute safety, privacy, fairness, accountability and environmental cost across stakeholders?

**Objectives**
1. Represent a surveillance deployment as a small set of explicit, inspectable design variables.
2. Translate documented ethical, legal and empirical considerations into transparent scoring rules, including cross-variable interactions.
3. Give users immediate feedback in two forms: quantitative indicators and qualitative ethical explanations.
4. Disclose every assumption, limitation and use of AI so that the model can be critiqued rather than simply trusted.

## 2. Conceptual framework

The model draws on four strands of ethical and governance thinking. Exact course terminology is to be aligned with the IS 201 modules.

| Strand | How it informs the model |
|---|---|
| Justice as fairness (Rawls) | Equity is scored from the standpoint of the worst-off group, especially those at greater risk of misidentification. |
| Contextual integrity and data protection principles | Privacy scoring reflects data minimisation, purpose limitation and storage limitation (RA 10173; GDPR Art. 5). |
| Accountability and procedural justice | Governance options are scored on transparency, warrants and a right of appeal (GDPR Art. 5(2)). |
| Sustainability and intergenerational justice | Compute choices are scored on energy and environmental burden. |

## 3. Model specification

### 3.1 Decision variables

| ID | Variable | Options |
|---|---|---|
| V1 | AI analytical capability | 4 (passive recording only → real-time facial recognition) |
| V2 | Deployment geography | 3 (targeted hotspots → ubiquitous citywide) |
| V3 | Data retention and sharing | 3 (24-hour edge purge → indefinite inter-agency sharing) |
| V4 | Oversight and governance | 3 (internal discretion → public portal, warrant rule and appeal) |
| V5 | Compute and power infrastructure | 3 (centralised GPU cloud → low-power edge with solar nodes) |

### 3.2 Consequence indicators

Social Equity and Non-Discrimination · Democratic Accountability · Environmental Sustainability · Privacy and Data Security · Public Safety Efficacy

### 3.3 Scoring function

Let $o = (o_1,\dots,o_5)$ be the selected options, $w_{i,o_i,k}$ the point adjustment of option $o_i$ of variable $i$ on indicator $k$, and $\delta_{j,k}$ the adjustment of interaction $j$, active when its condition $c_j(o)$ holds. The score for indicator $k$ is

$$S_k(o) = \operatorname{clamp}_{[0,100]}\Big(50 + \sum_{i=1}^{5} w_{i,o_i,k} + \sum_{j} \mathbb{1}[c_j(o)]\,\delta_{j,k}\Big)$$

The baseline of 50 is deliberately neutral. The function is deterministic: identical selections always produce identical scores.

### 3.4 Interaction rules

Four interactions capture combinations that are worse (or better) than the sum of their parts:

1. Citywide biometric matching compounds bias and chilling effects.
2. Strong public oversight matters more at city scale.
3. Biometric matching with no external oversight widens the accountability gap.
4. Indefinite data sharing under internal-only oversight raises misuse risk.

Each rule, with its evidence, weight rationale, applied course concept and rule-specific assumption, is documented on the **How the Model Works** page.

### 3.5 Ethical explanation layer

For every selected option the simulator reports who gains, who loses and the value being traded off (for example, detection power against equal treatment and anonymity), and lists any active interaction effects. This keeps the numbers tied to stakeholders rather than treating them as abstract scores.

## 4. Methodology and evidence base

Weights are ordinal expert judgements (roughly ±2 minor, ±6 moderate, ±10 or more strong), informed by the sources listed below. They are not estimated from data. Evidence is tracked rule by rule in `docs/rule-register-sources.md`, and each rule is marked verified or unverified. Until a rule is verified, its weight should be read as a placeholder.

## 5. Limitations and threats to validity

- **Construct simplification.** Five variables and five indicators cannot capture local law, budget, culture or technical quality. Effects are additive apart from the four interactions, so feedback loops are omitted.
- **Evidence transfer.** Findings from other settings (for example, algorithmic accuracy studies or CCTV meta-analyses) may not hold in a given city. Safety effects in particular are contested.
- **Perspective gaps.** People with disabilities, children, migrants and communities with low trust in policing may experience surveillance differently from the stakeholders modelled.
- **Value dependence.** Different value systems rank the trade-offs differently. A safety-first view would weight Public Safety Efficacy more heavily than this model does.
- **Not a recommendation.** Scores are for discussion and learning. They are not a verdict on any real deployment.

## 6. Repository structure

```
smart-city-surveillance-simulator/
├── index.html                  Home: group, scenario overview, embedded video
├── pages/
│   ├── simulator.html          Decision interface, indicators, ethical explanations
│   ├── methodology.html        Rules, interactions, assumptions and limitations
│   └── ai-attribution.html     References, AI use declaration, contributions
├── engine/
│   └── scoring.js              Variables, weights, interactions, deterministic scorer
├── assets/
│   ├── css/style.css           Shared styles
│   └── media/                  Images and other media
└── docs/
    ├── rule-register-sources.md  Evidence tracker for each rule
    ├── ai-usage-log.md           Running log of AI use
    └── meeting-notes.md          Group meeting notes
```

The site uses only HTML, CSS and JavaScript, with no build step and no external dependencies, so it runs as submitted from GitHub Pages.

## 7. Running and deploying

**Locally**
```bash
git clone https://github.com/GlitchClyde/smart-city-surveillance-simulator.git
cd smart-city-surveillance-simulator
python -m http.server 8000      # then open http://localhost:8000
```
A local server is recommended so that all pages load consistently.

**On GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root.

## 8. Reproducibility and verification

- The scoring engine has no randomness and no network calls, so any reported result can be reproduced by loading the same selections.
- With the default selections the model returns Equity 67, Accountability 72, Sustainability 58, Privacy 56 and Safety 53.
- Every weight lives in a single file (`engine/scoring.js`), which makes changes easy to review in pull requests.

## 9. Declaration of AI use

Generative AI tools were used in this project. A first prototype was produced with AI assistance, and Claude (Anthropic) was used to draft the repository structure, page layouts, scoring-engine code and first-pass rule justifications. Group members reviewed, tested and edited the outputs. The full account, including how outputs were verified, is on the **References, AI Use and Contributions** page and in `docs/ai-usage-log.md`.

## 10. Team

| Member | GitHub | Contribution |
|---|---|---|
| Clyde Justine Nate | [GlitchClyde](https://github.com/GlitchClyde) | [Contribution] |
| Dean Reight Billedo | [deanbilledo](https://github.com/deanbilledo) | [Contribution] |
| Rizahtin Camama | [rzbngkr-hub](https://github.com/rzbngkr-hub) | [Contribution] |
| Jeezrel Sumulat | [x0Jezreel0X](https://github.com/x0Jezreel0X) | [Contribution] |
| Francis Gamo | francisgamo(https://github.com/francisgamo)| [Contribution] |

## 11. References

Verify each entry against the original source before submission.

- Buolamwini, J., & Gebru, T. (2018). Gender Shades: Intersectional accuracy disparities in commercial gender classification. *Proceedings of Machine Learning Research, 81*, 77–91.
- Grother, P., Ngan, M., & Hanaoka, K. (2019). *Face Recognition Vendor Test (FRVT) Part 3: Demographic Effects* (NIST IR 8280). National Institute of Standards and Technology.
- Welsh, B. C., & Farrington, D. P. (2009). Public area CCTV and crime prevention: An updated systematic review and meta-analysis. *Justice Quarterly, 26*(4), 716–745.
- Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. *Proceedings of ACL 2019*.
- Republic of the Philippines. Republic Act No. 10173, Data Privacy Act of 2012.
- European Union. Regulation (EU) 2016/679 (General Data Protection Regulation).

## 12. License

Released under the MIT License. See `LICENSE`.

---

*Academic coursework. All quantitative weights are hypothetical and intended for ethical reasoning and discussion only.*
