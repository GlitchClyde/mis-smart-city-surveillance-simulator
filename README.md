# Smart City Surveillance Ethics Simulator

**IS 201 Final Project · Technology and Society Ethics Simulator**
University of the Philippines Open University · Master of Information Systems

**Live site:** https://glitchclyde.github.io/smart-city-surveillance-simulator/
**Presentation and demo video:** [YouTube link to be added]

---

## Abstract

Cities increasingly propose AI-enabled cameras in public space as a tool for public safety. These systems are not a single choice but a bundle of linked design decisions: what the software may detect, where cameras are placed, how long data is kept and shared, who oversees the system, and what computing infrastructure runs it. Each decision redistributes benefits and burdens among different groups.

This project is an interactive, browser-based ethics simulator that makes those trade-offs visible. Users set six deployment decisions and observe how five consequence indicators respond (equity, accountability, sustainability, privacy and public safety), together with a plain-language account of who gains, who loses and which values are traded off. The scoring model is deterministic, rule-based and fully disclosed. All weights are hypothetical and are presented as an aid to ethical reasoning, not as a prediction or a policy recommendation.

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
| Contextual integrity and data protection principles | Privacy scoring reflects data minimisation, purpose limitation and storage limitation (RA 10173; NPC Circular 2024-02). |
| Accountability and procedural justice | Governance options are scored on transparency, warrants and a right of appeal (NPC Circular 2024-02; ACM Code). |
| Sustainability and intergenerational justice | Compute choices are scored on energy and environmental burden. |

## 3. Model specification

### 3.1 Decision variables

| ID | Variable | Options | Register status |
|---|---|---|---|
| V1 | AI analytical capability | Basic CCTV · AI behavior analytics · Facial recognition | Registered (Privacy, Equity); Sustainability, Safety and part of Equity provisional |
| V2 | Transparency | Secret · Published policy · Public dashboard + impact assessment | Registered (Privacy, Governance); Safety provisional |
| V3 | Oversight | None · Internal review · Independent audit + warrant | Registered (Governance, Equity for no oversight); Safety and part of Equity provisional |
| V4 | Deployment geography | Targeted hotspots · Corridors · Citywide | Registered (Privacy, Safety); Equity and Sustainability provisional |
| V5 | Data retention and sharing | 24-hour edge purge · 30-day storage · Indefinite sharing | Registered (Privacy, Equity); Sustainability and Safety provisional |
| V6 | Compute and power infrastructure | Cloud GPU · Hybrid · Edge NPUs with solar | Registered (Sustainability for cloud GPU only); the rest provisional |

### 3.2 Consequence indicators

Social Equity and Non-Discrimination · Democratic Accountability · Environmental Sustainability · Privacy and Data Security · Public Safety Efficacy

### 3.3 Scoring function

Let $o = (o_1,\dots,o_6)$ be the selected options and $R$ the set of rules. A rule $r$ fires when its variable is set to its option, contributing a vector $d_r$ over the five indicators. Interaction rules $j$ contribute $\delta_j(o)$ when their condition holds. The score for indicator $k$ is

$$S_k(o) = \operatorname{clamp}_{[0,100]}\Big(50 + \sum_{r \in R:\, o_{v(r)} = \text{opt}(r)} d_{r,k} + \sum_{j} \mathbb{1}[c_j(o)]\,\delta_{j,k}(o)\Big)$$

and is rounded to the nearest integer for display. The baseline of 50 is neutral. The function is deterministic.

### 3.4 Interaction rules

Five interactions, each on a different pair of variables:

- **I1 (V1 × V3):** Facial recognition AND no oversight → Governance −10 (grade A; Buolamwini & Gebru 2018; NIST IR 8280).
- **I2 (V1 × V5):** Facial recognition AND indefinite retention and sharing → Privacy −10 (grade B; RA 10173; NPC Circular 2024-02).
- **I3 (V2 × V3):** Transparency AND oversight → Governance +10 × (t/2) × (o/2), with t and o each 0–2 (grade C).
- **I4 (V3 × V5):** No oversight AND indefinite retention and sharing → Governance −10 (grade B; RA 10173; NPC Circular 2024-02).
- **I5 (V4 × V6):** Citywide coverage AND centralized cloud GPU → Sustainability −8 (grade C; IEA 2025).

### 3.5 Ethical explanation layer

For every selected option the simulator reports who gains, who loses and the value being traded off (for example, detection power against equal treatment and anonymity), and lists any active interaction effects. This keeps the numbers tied to stakeholders rather than treating them as abstract scores.

## 4. Methodology and evidence base

The model is driven by a **Rule Register**: each rule has an ID, an IF condition, a THEN effect, a rationale (*Because*), sources, an evidence grade (A, B or C), an assumption, a limitation and an owner. Rules are tagged by layer and indicator (for example `L1-P-AN2` is a Layer 1 Privacy rule on Analytics, `L1-G-OVR2` a Layer 1 Governance rule on Oversight and `L1-E-AN2` a Layer 1 Equity rule on Analytics). The full register is in [`docs/rule-register-sources.md`](docs/rule-register-sources.md), which mirrors the data in `engine/scoring.js`. If a rule changes, update both. Every registered rule and interaction also records how its weight was set and which course concepts it applies.

Point values are ordinal group judgements informed by the cited law, regulation, professional codes and empirical studies. Rules prefixed `PV-` are **provisional**: they cover indicator effects the register does not address yet and must not be read as verified evidence. Where a rule is only partly registered, the provisional row holds just the remaining indicators.

## 5. Limitations and threats to validity

- **Construct simplification.** Five variables and five indicators cannot capture local law, budget, culture or technical quality. Effects are additive apart from the five interactions, so feedback loops are omitted.
- **Evidence transfer.** Findings from other settings may not hold in a given city. The facial recognition studies did not use representative Philippine populations, and the CCTV reviews find only a modest crime effect that is strongest for vehicle and property crime, so the Safety gain from wide coverage may be overstated. Safety effects in particular are contested.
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
│   └── scoring.js              Rule Register data, interactions, deterministic scorer
├── assets/
│   ├── css/style.css           Shared styles
│   └── media/                  Images and other media
└── docs/
    ├── rule-register-sources.md  Rule Register: IF/THEN, sources, grade, assumptions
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
- With the default selections (Basic CCTV, published policy, internal review, corridors, 30-day storage, hybrid compute) the model returns Equity 51, Governance 66, Sustainability 46, Privacy 48 and Safety 54.
- Every weight lives in a single file (`engine/scoring.js`), which makes changes easy to review in pull requests.

## 9. Declaration of AI use

Generative AI tools were used in this project. A first prototype was produced with AI assistance, and Claude (Anthropic) was used to draft the repository structure, page layouts, scoring-engine code and first-pass rule justifications. Claude was also used for model-design support (Dean Billedo): testing all 729 decision combinations, drafting interactions and rule wording, and searching for sources. Group members reviewed, tested and edited the outputs. The full account, including how outputs were verified, is on the **References, AI Use and Contributions** page and in `docs/ai-usage-log.md`.

## 10. Team

| Member | GitHub | Contribution |
|---|---|---|
| Clyde Justine Nate | [GlitchClyde](https://github.com/GlitchClyde) | [Leader / QA / Video] |
| Dean Reight Billedo | [deanbilledo](https://github.com/deanbilledo) | [Model Designer] |
| Rizahtin Camama | [rzbngkr-hub](https://github.com/rzbngkr-hub) | [Evidence and Ethics Researcher] |
| Jeezrel Sumulat | [x0Jezreel0X](https://github.com/x0Jezreel0X) | [Developer] |
| Francis Gamo | [francisgamo](https://github.com/francisgamo)| [Content, UX] |

## 11. References

Verify each entry and section number against the original before submission. Links are on the site's References page.

- Republic Act No. 10173, Data Privacy Act of 2012.
- National Privacy Commission. Circular No. 2024-02 (CCTV Systems); Advisory No. 2024-04 (Guidelines on AI); Advisory Opinion No. 2023-025; Advisory No. 2017-03.
- Supreme Court of the Philippines. Rule on the Writ of Habeas Data (A.M. No. 08-1-16-SC).
- Republic Act No. 11934 (SIM Registration Act).
- European Union. Artificial Intelligence Act, Regulation (EU) 2024/1689, Art. 5.
- City and County of San Francisco (2019). Surveillance Ordinance, Administrative Code.
- Association for Computing Machinery. ACM Code of Ethics and Professional Conduct.
- Piza, E. L., Welsh, B. C., Farrington, D. P., & Thomas, A. L. (2019). CCTV surveillance for crime prevention: A 40-year systematic review with meta-analysis. *Criminology & Public Policy, 18*(1), 134–159.
- Welsh, B. C., & Farrington, D. P. (2008). Effects of closed circuit television surveillance on crime. *Campbell Systematic Reviews, 4*(1), 1–73.
- Ensign, D., Friedler, S. A., Neville, S., Scheidegger, C., & Venkatasubramanian, S. (2018). Runaway feedback loops in predictive policing. *Proceedings of Machine Learning Research, 81*.
- Amnesty International. (2022). USA: Facial recognition technology reinforcing racist stop-and-frisk policing in New York.
- International Energy Agency. (2025). *Energy and AI*.
- Buolamwini, J., & Gebru, T. (2018). Gender Shades. *Proceedings of Machine Learning Research, 81*, 77–91.
- Grother, P., Ngan, M., & Hanaoka, K. (2019). *Face Recognition Vendor Test Part 3: Demographic Effects* (NIST IR 8280).
- Welsh, B. C., & Farrington, D. P. (2009). Public area CCTV and crime prevention. *Justice Quarterly, 26*(4), 716–745.
- Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. *Proceedings of ACL 2019*.

## 12. License

Released under the MIT License. See `LICENSE`.

---

*Academic coursework. All quantitative weights are hypothetical and intended for ethical reasoning and discussion only.*