# Smart City Surveillance Ethics Simulator: Project Charter & Requirements

**Course:** IS 201 Final Project | **Final Submission:** Dec 20, 2026, 11:59 PM (GMT+8) | **Internal Milestone Target:** Dec 18, 2026

**Document Status:** DRAFT v1.0. All quantitative weights and scoring parameters are **hypothetical placeholders** pending verification against the Rule Register (Part C). Referenced literature must be fully validated before baseline configuration finalization.

Source: [Working document (Google Docs)](https://docs.google.com/document/d/1hMkNaIdB_8PjZmGh8SIUUpMzAMQb6TVtaO9wW4Rn7zk/edit?usp=sharing)

## Executive Summary & Core Priorities

- **Priority 1, Rule Register Verification:** Complete empirical and legal evidence sourcing for all 30+ simulation rules prior to Milestone M2 (Dec 3).
- **Priority 2, Core Engine & Visual Analytics:** Implement deterministic 5-layer scoring engine with real-time indicator updates, trade-off frontier mapping, and Monte Carlo uncertainty estimation by Milestone M3 (Dec 7).
- **Priority 3, Interactive Web Experience:** Deliver a cohesive four-page public web portal including comprehensive methodology disclosures, AI attribution logs, and multimedia overviews by Milestone M4 (Dec 12).

## Part A. Meeting Pack

### A1. Meeting 1: Project Kickoff & Model Charter

| Specification Element | Operational Details |
|---|---|
| Scheduled Session | Nov 29, 2026 20:00 - 21:00 (GMT+8) |
| Duration | 60 Minutes (Time-boxed) |
| Meeting Platform | Google Meet / Shared Project Channel |
| Mandatory Pre-read | IS 201 Project Brief; Part B Model Specification |

**Attendees and roles**

| Member | Role | Primary ownership |
|---|---|---|
| Clyde | Leader / QA | Schedule, checklist, merging, live-link test, submission |
| Tin | Evidence and Ethics Researcher | Sources; why, what supports it, assumptions and limitations for every rule |
| Dean | Model Designer | Variables, indicators, weights, interactions, validation |
| Jezz | Developer | HTML/CSS/JS, GitHub Pages, simulator engine |
| Francis | Content, UX and Video | Home page, design, video, AI-use and contributions log |

### A2. Research streams to assign

| Stream | Question to answer | Leads to verify |
|---|---|---|
| R1 Law and governance | What do PH law and regulators require of public surveillance? | Data Privacy Act (RA 10173); National Privacy Commission guidance; Writ of Habeas Data; SIM Registration Act; EU AI Act on biometric identification; San Francisco 2019 facial recognition ban |
| R2 Accuracy and bias | How do error rates differ across demographic groups? | Buolamwini and Gebru, Gender Shades (2018); NIST demographic effects report (2019); documented wrongful-arrest cases |
| R3 Effectiveness | What does evidence say CCTV and analytics actually do for crime? | Welsh and Farrington CCTV systematic reviews; predictive policing feedback-loop studies (Lum and Isaac; Ensign et al.) |
| R4 Security | What risks come from data retention and foreign vendor hosting? | Documented breaches of camera and biometric databases; vendor-risk and data sovereignty literature |
| R5 Sustainability | What are the energy, storage and e-waste costs of analytics? | Data-center and video-analytics energy studies; e-waste literature |

Also cover chilling effects (e.g., Penney's study on post-2013 behavior changes) and professional duty (ACM Code of Ethics 2018, IEEE) as part of R1 and R2.

### A3. Meeting cadence

| Meeting | Date | Purpose | Gate |
|---|---|---|---|
| M1 Kickoff | Nov 29-30 | Charter, roles, research streams | Streams assigned |
| M2 Rule review | Dec 3 | Review candidate rules and sources | Rule Register has at least 30 rows, each with a source or an honest evidence grade |
| M3 Build checkpoint | Dec 7 | Demo the engine with real weights | Indicators update on every decision change |
| M4 Content review | Dec 12 | Review Pages 1, 3, 4 | All explanations are on the site, none in a separate report |
| M5 Video shoot | Dec 14-15 | Record; every member on camera | Raw footage complete |
| M6 Final QA | Dec 17 | Full checklist run on the hosted URL, on another device | Zero blocking defects |
| Buffer | Dec 19 | Fixes only | No new features |

### A4. Decision log

| # | Date | Decision | Rationale | Owner |
|---|---|---|---|---|
| D1 | | Scenario: Smart City Surveillance | | |
| D2 | | Adopt the five-layer model in Part B | | |
| D3 | | | | |

### A5. Action items

| # | Action | Owner | Due | Status |
|---|---|---|---|---|
| 1 | Create public GitHub repo and enable Pages | Member 4 | Dec 1, 2026 | Done (repository created by Clyde) |
| 2 | Draft the Rule Register skeleton | Member 3 | Dec 1, 2026 | Open |
| 3 | Research streams R1 to R5 (execute literature review & empirical sourcing) | Member 2 (R1, R2), Member 3 (R3), Member 4 (R4), Member 5 (R5) | Dec 3, 2026 | Open |
| 4 | Set up the contributions and AI-use log | Member 5 | Dec 1, 2026 | Open |
| 5 | Confirm scenario slot | Member 1 | Nov 30, 2026 | Open |

### A6. Formal Minutes Record (M1 Kickoff Session)

**Meeting Title:** Kickoff & Governance Charter | **Date:** Nov 29, 2026 | **Attendees:** Members 1-5 | **Absent:** None

**Executive Summary:** Convened kickoff session to confirm project scope, adopt the 5-layer deterministic simulation framework, and allocate team responsibilities across five specialized research streams. Established technical delivery guidelines and GitHub workflow.

**Key Decisions Adopted:** Formally selected "Smart City Surveillance Ethics" scenario; adopted multi-layer model structure (Part B); approved evidence grading hierarchy (A/B/C).

**Action Items Assigned:** Repository setup (Member 4, Dec 1); Rule Register skeleton (Member 3, Dec 1); Research streams R1-R5 (Member 2 & team, Dec 3).

**Risk Mitigation & Blockers:** High uncertainty on local legislative parameters; mitigated by prioritizing R1 Data Privacy Act (RA 10173) research.

**Next Session:** M2 Rule Review scheduled for Dec 3, 2026.

### A7. Final Meeting Record (Dec 20, 2026)

**Meeting Title:** Final Meeting and Project Delivery | **Date:** Sunday, Dec 20, 2026, 10:00 AM (GMT+8) | **Attendees:** Clyde, Dean, Rizahtin, Jezreel | **Absent:** Francis

**Executive Summary:** Held the final group meeting before submission. The group's presentation video was recorded and uploaded, and the site, repository and documentation were prepared for hand-in.

**Deliverables:**

| Deliverable | Status / link |
|---|---|
| Presentation and demo video | Uploaded: https://youtu.be/itG-kRgvxaU (embedded on the Home page) |
| Live site (GitHub Pages) | https://glitchclyde.github.io/mis-smart-city-surveillance-simulator/ |
| Repository | https://github.com/GlitchClyde/mis-smart-city-surveillance-simulator |
| Rule Register and documentation | In the repository under `docs/` |

**Video segments delivered:**

| Member | Segment |
|---|---|
| Dean | Decision variables, indicators and scoring |
| Rizahtin | Rules, evidence and interaction I1 |
| Clyde | Live demo of the simulator |
| Jezreel | Ethical insights, limitations and closing |

Francis did not appear in the video.

**Next step:** Final submission on Dec 20, 2026, 11:59 PM (GMT+8). Clyde (Leader / QA) submits.

## Part B. Model Specification

### B1. Purpose and scope

The simulator answers the guiding question by letting users set seven governance and design decisions for a municipal surveillance system. A deterministic, rule-based model then computes seven indicators, shows the rules that fired, and exposes uncertainty. It illustrates trade-offs. It does not predict real-world outcomes.

The model is built in five layers, so each design choice is traceable.

| Layer | Role | Why it exists |
|---|---|---|
| L1 Main effects | Additive points from each decision | Transparent baseline rules |
| L2 Interactions | Conditional and multiplicative terms | Effects that depend on another decision |
| L3 Bounding | Logistic squash to 0-100 | Diminishing returns; no artificial clipping |
| L4 Distributional equity | Group-level net benefit, maximin-weighted | Equity as who bears the burden, not an average |
| L5 Derived trust and uncertainty | Trust from other indicators; Monte Carlo bands; Pareto frontier | Honest limits and visible trade-offs |

### B2. Decision variables

| Variable | Level 0 | Level 1 | Level 2 |
|---|---|---|---|
| Coverage (c) | Targeted hotspots | District-wide | Citywide |
| Analytics (a) | Basic CCTV | AI behavior analytics | Facial recognition |
| Retention (r) | 7 days | 30 days | 180 days |
| Oversight (o) | None | Internal review | Independent audit with judicial warrant |
| Transparency (t) | Secret | Published policy | Public dashboard plus impact assessment |
| Hosting (h) | Local government servers | Foreign vendor cloud | n/a |
| Energy (e) | Standard grid | Efficient or renewable-backed | n/a |

### B3. Indicators (0-100, 50 is the neutral baseline)

| Code | Indicator | Interpretation | Required area |
|---|---|---|---|
| S | Public Safety | Modeled crime-deterrence and response benefit | Governance and responsible innovation |
| P | Privacy and Rights | Protection of data, anonymity, assembly | Privacy, data, digital rights |
| G | Governance and Accountability | Ability to audit, contest and correct the system | Technology governance |
| C | Cybersecurity Resilience | Attack surface and data-breach exposure | Cybersecurity |
| U | Sustainability | Energy, storage, e-waste footprint | Computing and sustainability |
| E | Equity (distributional) | Fairness of burdens and benefits across groups | Equity and social justice |
| T | Public Trust (derived) | Legitimacy as the public would perceive it | Governance, ethics |

Coverage of the "apply at least two" areas: privacy and data (P), cybersecurity (C), AI (analytics variable, bias term), and ethical frameworks (maximin in L4; see B8).

### B4. Layer 1: main-effect points (hypothetical, to be calibrated from evidence)

Points are added to a running total z for each indicator. Positive helps, negative hurts. Blank means no direct effect.

| Decision (level 0 / 1 / 2) | S | P | G | C | U |
|---|---|---|---|---|---|
| Coverage | +3 / +5 / +6 | 0 / -10 / -22 | 0 / -3 / -8 | 0 / -4 / -10 | 0 / -6 / -14 |
| Analytics | 0 / +3 / +4 | 0 / -12 / -25 | 0 / -4 / -8 | 0 / -3 / -6 | 0 / -6 / -10 |
| Retention | 0 / +1 / +2 | +6 / 0 / -18 | | +5 / 0 / -12 | +3 / 0 / -8 |
| Oversight | 0 / 0 / -1 | 0 / +6 / +14 | -15 / +5 / +20 | 0 / +3 / +6 | |
| Transparency | 0 / 0 / -1 | 0 / +4 / +8 | -10 / +8 / +15 | 0 / -1 / -3 | |
| Hosting (0 / 1) | 0 / +1 | 0 / -8 | 0 / -6 | 0 / -12 | |
| Energy (0 / 1) | | | | | 0 / +14 |

Design notes. Safety gains are deliberately small and show diminishing returns, because systematic reviews generally find modest, context-dependent crime effects. Verify this in R3 and adjust. Several variables affect each indicator, as the brief requires.

### B5. Layer 2: interactions

Each interaction involves a different pair of variables. Normalizing levels as c/2, a/2 and so on keeps them in [0, 1].

| ID | Pair | Rule | Stated justification (to evidence) |
|---|---|---|---|
| I1 | Analytics x Oversight | IF analytics = facial recognition AND oversight = none, THEN G -10 (and the bias term in B7 is unreduced) | Without audit, demographic error differences go uncaught (NIST 2019; wrongful-arrest cases) |
| I2 | Retention x Hosting | C changes by -10 x (r/2) x h | Longer-held data on foreign vendor infrastructure enlarges breach and sovereignty exposure |
| I3 | Transparency x Oversight | G changes by +10 x (t/2) x (o/2) | Auditors can only check what is disclosed; transparency without a reviewer changes little |
| I4 | Coverage x Analytics | S changes by +4 x (a/2) x (1 - c/2); U changes by -8 x (c/2) x (a/2) | Analytics are most precise when targeted (fewer false alerts) while energy cost scales with both |
| I5 | Analytics x Retention | P changes by -10 x (a/2) x (r/2) | Stored biometric and behavioral data enables long-term profiling |
| I6 | Energy x Coverage | U changes by +8 x (c/2) x e | Efficient or renewable-backed power offsets more when the footprint is larger |

Per the brief, a well-justified interaction counts for more than an extra one. Drop any interaction you cannot justify with evidence rather than keeping it as filler.

### B6. Layer 3: bounding

For indicators S, P, G, C and U, with z the sum of L1 and L2 points:

```
score = 100 / (1 + exp(-z / 20))
```

z = 0 gives 50. z = +20 gives about 73. z = -20 gives about 27. The curve gives diminishing returns near the extremes and avoids the artifact of many configurations all pinned at 0 or 100. Document the scale parameter 20 as a design choice.

### B7. Layer 4: distributional equity (Rawlsian maximin weighting)

Three stakeholder groups: general residents (R), marginalized communities (M), activists and journalists (A). Let the L3 scores S and P be in [0, 1] here.

```
exposure_g = min(1, base_g + slope_g * c + protest_g * [a >= 1])
bias_g     = beta_g * (a/2) * (1 - 0.6 * (o/2))
net_g      = access_g * S - exposure_g * (1 - P) * (1 + bias_g)
E          = 50 + 50 * tanh(2 * (0.7 * min(net) + 0.3 * mean(net)))
```

| Group | base | slope | protest | access | beta |
|---|---|---|---|---|---|
| R general residents | 0.30 | 0.20 | 0 | 1.0 | 0.2 |
| M marginalized communities | 0.50 | 0.25 | 0 | 0.8 | 0.8 |
| A activists and journalists | 0.20 | 0.20 | 0.2 | 1.0 | 0.3 |

All values are assumptions. Justify each with evidence (camera siting studies, response-time disparities, protest-surveillance cases) or mark it Grade C (normative judgment). The 0.7/0.3 weighting prioritizes the worst-off group, in the spirit of Rawls' difference principle, while still counting the average. Offer a toggle to a utilitarian weighting (0/1) so users see how the ethical framework changes the result.

### B8. Layer 5: trust, uncertainty and trade-off frontier

**Trust (derived).** T = 50 + sum of lambda_i x (I_i - 50), with lambda: G 0.30, P 0.25, E 0.20, S 0.15, C 0.10. Justify from trust and legitimacy literature or mark Grade C.

**Evidence grades and uncertainty.** Every L1 and L2 coefficient carries a grade:

| Grade | Meaning | Relative uncertainty band |
|---|---|---|
| A | Empirical study or measured data | plus or minus 20% |
| B | Law, regulation or documented case | plus or minus 35% |
| C | Normative or expert judgment | plus or minus 60% |

**Monte Carlo.** For N = 1,000 runs, draw each coefficient from a triangular distribution (low, base, high) set by its grade, recompute all indicators, and report the 10th to 90th percentile band next to each score. A narrow band means the conclusion is robust to the weights; a wide band means the result depends on assumptions, and the interface should say so.

**Sensitivity.** One-at-a-time: change each decision across its levels, hold the rest fixed, and display a tornado chart of ranges per indicator. This shows which decision matters most.

**Trade-off frontier.** Enumerate all 3^5 x 2^2 = 972 configurations in the browser. A configuration is Pareto-dominated if another is at least as good on S, P, E and G and strictly better on one. Show the user's configuration against the non-dominated set. This demonstrates that no configuration wins everywhere, which is the trade-off the brief requires.

### B9. Worked example (hand-computed, round-off applies; confirm in code)

Configuration: coverage district (1), analytics AI behavior (1), retention 30 days (1), oversight internal (1), transparency published policy (1), hosting local (0), energy grid (0).

| Indicator | z | Score |
|---|---|---|
| S | +10 (5 + 3 + 1 + I4 + 1) | about 62 |
| P | -14.5 (-10 - 12 + 0 + 6 + 4, I5 -2.5) | about 33 |
| G | +8.5 (-3 - 4 + 5 + 8, I3 +2.5) | about 60 |
| C | -5 | about 44 |
| U | -14 (-6 - 6, I4 -2) | about 33 |
| E | M group net is negative (about -0.15) | about 43 |
| T | derived | about 49 |

Reading: moderate surveillance with light oversight gives a modest safety gain, a privacy and sustainability deficit, and a negative net impact on marginalized communities. Raising oversight to independent audit lifts G, P and E at a small safety cost. That is the trade-off the interface should highlight.

### B10. What the interface must show per decision

1. Updated scores with uncertainty bands.
2. The rule log: which rules fired, their points, and the BECAUSE source.
3. Who gains and loses (the group net impacts from L4).
4. The main trade-off in plain language, generated from rule data, not hand-written outcomes.
5. A link to the full rule table on Page 3.

## Part C. Rule Register (the heart of Page 3)

One row per rule. A rule with no source gets Grade C and says so plainly. Target: at least 30 rows before M2, each with a verified source or an honest grade.

| Rule ID | IF | THEN | Because | Source | Grade | Assumption | Limitation | Owner |
|---|---|---|---|---|---|---|---|---|
| L1-P-AN0 | Analytics = Basic CCTV | P-0 | Basic CCTV only captures video footage without biometric extraction. Usually used for monitoring and regulated under CCTV rules. | [NPC Circular No. 2024-02 Sec. 3 & 5 (pp. 3-6), 2024](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf) | B | There is visible signage on the CCTV premises. | Neutral baseline (0) still records public video of identifiable individuals. | Rizahtin Camama |
| L1-P-AN1 | Analytics = AI Behavior | P-12 | AI behavior analytics CCTV continuously processes personal behavioral data and diminishes anonymity. There is also a risk of biased algorithmic judgement. | [NPC Advisory No. 2024-04](https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf)<br>[NPC Circular No. 2024-02 Sec. 11](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/) | B | Behavior analytics flags anomalies in real time. Zero retention of facial analysis. | Intrusion varies depending on the movement that the AI tracks. | Rizahtin Camama |
| L1-P-ANL2 | Analytics = Facial Recognition | P-25 | Facial recognition captures biometric/personal data which is directly ascertainable to an individual's identity and infers sensitive attributes without consent. Other countries have also banned the use of AI facial recognition to prevent excessive monitoring and going against basic human rights. | [Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/)<br>[NPC Advisory Opinion No. 2023-025](https://privacy.gov.ph/wp-content/uploads/2024/01/Advisory-Opinion-No.-2023-025.pdf)<br>[NPC Advisory No. 2024-04](https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf)<br>[EU AI Act Art. 5(1)(h)](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202401689)<br>[San Francisco bans facial recognition technology (NYT)](https://www.nytimes.com/2019/05/14/us/facial-recognition-ban-san-francisco.html) | B | Applies to all coverage. | Scanning whole crowds and checking each person's face are considered intrusion. | Rizahtin Camama |
| L1-P-TRN1 | Transparency = Published Policy | P+4 | It adheres to the basic CCTV guidelines mandated under Philippine privacy guidelines. | [NPC Circular No. 2024-02](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/) | B | Signage is visible to the public. | Published policies inform individuals of surveillance, but do not stop the intrusion on personal privacy. | Rizahtin Camama |
| L1-P-TRN2 | Transparency = Public Dashboard + Impact Assessment | P+8 | The public dashboard increases visibility to everyone, allowing them to understand what the CCTV system collects, why it collects the data and how to raise privacy concerns. Impact assessment guarantees that the CCTV system is strictly regulated to protect privacy. | [NPC Circular No. 2024-02](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/) | B | The dashboard is accessible and information is available. The privacy assessment findings should be acted upon. | People may struggle to understand raw system logs and surveillance statistics. | Rizahtin Camama |
| L1-G-TRN0 | Transparency = Secret | G-10 | Secret surveillance prevents individuals from understanding the purpose of the CCTV systems, leaving them unaware that they are being monitored, which also poses a privacy intrusion. | [Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/)<br>[Writ of Habeas Data (A.M. No. 08-1-16-SC)](https://sc.judiciary.gov.ph/wp-content/uploads/2023/07/08-1-16-SC.pdf) | B | No public notice or record of the Personal Information Controller. | The covert surveillance was sustained without investigative leaks. | Rizahtin Camama |
| L1-G-TRN1 | Transparency = Published Policy | G+8 | CCTV notices are visible and contact details of authorized personnel (such as data protection officers) are available. | [NPC Circular No. 2024-02](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/) | B | Policy is strictly followed and the designated personnel are responsive. | It does not guarantee access to CCTV footage. | Rizahtin Camama |
| L1-G-TRN2 | Transparency = Public Dashboard + Impact Assessment | G+15 | Impact reports demonstrate accountability and allow individuals to verify claims independently. | [ACM Code of Ethics and Professional Conduct](https://www.acm.org/code-of-ethics)<br>[San Francisco Surveillance Ordinance (2019)](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-47320) | B | Dashboard data is accurate, updated and complete. | Risk of selective metric reporting. | Rizahtin Camama |
| L1-G-OVR0 | Oversight = None | G-15 | Operating public surveillance without oversight violates legal compliance as well as ACM and IEEE engineering ethics regarding risk assessment. | [Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/)<br>[ACM Code of Ethics and Professional Conduct](https://www.acm.org/code-of-ethics) | B | No regular audits and reviews exist. | It fails to differentiate between harmless administrative carelessness and purposeful misconduct. | Rizahtin Camama |
| L1-G-OVR1 | Oversight = Internal Review | G+5 | Internal access logs create traceability. | [NPC Circular No. 2024-02](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf) | B | Logs are maintained accurately. | Reviewers can be influenced by the institution's management. | Rizahtin Camama |
| L1-G-OVR2 | Oversight = Independent Audit + Warrant | G+20 | External oversight and judicial review establish institutional checks and due process. | [EU AI Act, Article 5](https://artificialintelligenceact.eu/article/5/)<br>[SIM Registration Act (RA 11934), Sec. 10 (PH context)](https://lawphil.net/statutes/repacts/ra2022/ra_11934_2022.html)<br>[NPC Circular No. 2024-02, Sec. 4 & Sec. 16](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Data Privacy Act (RA 10173), Sec. 7 & Sec. 4](https://privacy.gov.ph/data-privacy-act/) | B | Audits are genuinely independent and resourced. | May delay situations that require urgent investigations. | Rizahtin Camama |
| L1-P-OVR1 | Oversight = Internal Review | P+6 | Keeping access logs and a dedicated review team ensures requests to view personal data are handled properly. | [NPC Circular No. 2024-02 (Guidelines on CCTV Systems)](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Republic Act 10173, Data Privacy Act of 2012](https://privacy.gov.ph/data-privacy-act/) | B | Internal reviewers strictly follow the policies. | Internal reviewers may hesitate to report violations due to organizational influence. | Rizahtin Camama |
| L1-P-OVR2 | Oversight = Independent Audit + Warrant | P+14 | Independent audits and requiring a warrant prevent invasive searches and enforce the deletion of unlawful records. | [NPC Circular No. 2024-02, Sec. 7(B)(2)](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf)<br>[Writ of Habeas Data (A.M. No. 08-1-16-SC)](https://sc.judiciary.gov.ph/wp-content/uploads/2023/07/08-1-16-SC.pdf)<br>[EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | B | Warrants are required in accessing footage. | Judicial processes are usually slow and can cause delays in situations that require urgent investigations. | Rizahtin Camama |
| I1 | Analytics = 2 AND Oversight = 0 | G-10 | Facial analysis risks demographic disparities depending on a person's face, skin tone, or gender. For example, the Gender Shades study found that AI systems misclassified dark-skinned females as male, reaching up to a 34.7% error rate, while a 2019 NIST evaluation revealed that algorithms have 10x-100x false-positive disparities in identity matching. This proves that unvalidated and unaudited facial analysis technologies pose a risk of governance failure. | [Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf)<br>[NIST IR 8280 (2019)](https://nvlpubs.nist.gov/nistpubs/ir/2019/nist.ir.8280.pdf) | A | Facial recognition technology (FRT) is not validated locally. | Reference datasets used in benchmarks lacked representative Philippine cohorts. | Rizahtin Camama |
| I3 | Transparency AND Oversight | G+10 x (t/2) x (o/2) | Public dashboard and PIAs with an independent auditor verification and enforcement demonstrate accountability. | [NPC Advisory No. 2017-03](https://privacy.gov.ph/wp-content/uploads/2022/01/NPC_AdvisoryNo.2017-03.pdf)<br>[NPC Circular repealing 16-01](https://privacy.gov.ph/wp-content/uploads/2024/03/NPC-Circular-Repeal-16-01-Signed.pdf)<br>[San Francisco Admin Code (2019)](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-47320) | C | Auditors review assessment data. | Restricted access to the algorithm hides system flaws from the auditor, leading to undetected errors of the surveillance. | Rizahtin Camama |
| I5 | Analytics x Retention | P changes by -10 x (a/2) x (r/2) | Stored biometric and behavioral data enables long-term profiling and it violates data minimization. | [Republic Act No. 10173, Sec. 11(d)-(f)](https://privacy.gov.ph/data-privacy-act/)<br>[NPC Circular No. 2024-02, Sec. 3(C) & Sec. 5(B)(4)-(5)](https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf) | B | The CCTV system keeps all data generated about you, creating privacy and security risk and potentially leading to excessive monitoring. | Biometric data is encrypted and role-based access control is established. | Rizahtin Camama |

## Part D. Reference Implementation (plain JavaScript, no build step)

```js
const MAIN = {
  coverage:    {S:[3,5,6], P:[0,-10,-22], G:[0,-3,-8], C:[0,-4,-10], U:[0,-6,-14]},
  analytics:   {S:[0,3,4], P:[0,-12,-25], G:[0,-4,-8], C:[0,-3,-6], U:[0,-6,-10]},
  retention:   {S:[0,1,2], P:[6,0,-18], C:[5,0,-12], U:[3,0,-8]},
  oversight:   {S:[0,0,-1], P:[0,6,14], G:[-15,5,20], C:[0,3,6]},
  transparency:{S:[0,0,-1], P:[0,4,8], G:[-10,8,15], C:[0,-1,-3]},
  hosting:     {S:[0,1], P:[0,-8], G:[0,-6], C:[0,-12]},
  energy:      {U:[0,14]}
};
const GROUPS = {
  R:{base:.3, slope:.2,  protest:0,  access:1,  beta:.2},
  M:{base:.5, slope:.25, protest:0,  access:.8, beta:.8},
  A:{base:.2, slope:.2,  protest:.2, access:1,  beta:.3}
};
const TRUST_W = {G:.30, P:.25, E:.20, S:.15, C:.10};
const squash = z => 100 / (1 + Math.exp(-z / 20));

function simulate(x, main = MAIN, maximin = 0.7) {
  const {coverage:c, analytics:a, retention:r, oversight:o,
         transparency:t, hosting:h, energy:e} = x;
  const z = {S:0, P:0, G:0, C:0, U:0}, log = [];
  const add = (k, pts, rule) => { z[k] += pts; log.push({rule, ind:k, pts}); };

  // Layer 1: main effects
  for (const v in main)
    for (const k in main[v]) add(k, main[v][k][x[v]], `${v}=${x[v]}`);

  // Layer 2: interactions (log only when they change something)
  if (a === 2 && o === 0) add('G', -10, 'I1 facial recognition without oversight');
  add('C', -10 * (r/2) * h, 'I2 retention x foreign hosting');
  add('G', 10 * (t/2) * (o/2), 'I3 transparency x oversight');
  add('S', 4 * (a/2) * (1 - c/2), 'I4a analytics precision when targeted');
  add('U', -8 * (c/2) * (a/2), 'I4b analytics energy at scale');
  add('P', -10 * (a/2) * (r/2), 'I5 analytics x retention profiling');
  add('U', 8 * (c/2) * e, 'I6 efficient energy offsets footprint');

  // Layer 3: bounding
  const s = {};
  for (const k in z) s[k] = squash(z[k]);

  // Layer 4: distributional equity
  const net = Object.values(GROUPS).map(g => {
    const exposure = Math.min(1, g.base + g.slope*c + (a >= 1 ? g.protest : 0));
    const bias = g.beta * (a/2) * (1 - 0.6 * (o/2));
    return g.access * (s.S/100) - exposure * (1 - s.P/100) * (1 + bias);
  });
  const mean = net.reduce((p, q) => p + q, 0) / net.length;
  s.E = 50 + 50 * Math.tanh(2 * (maximin * Math.min(...net) + (1 - maximin) * mean));

  // Layer 5: derived trust
  s.T = 50 + Object.entries(TRUST_W).reduce((p, [k, l]) => p + l * (s[k] - 50), 0);
  return {scores: s, z, log, net};
}

// Monte Carlo: sample each main-effect point from a triangular distribution
function tri(lo, base, hi) {
  const u = Math.random(), f = (base - lo) / (hi - lo);
  return u < f ? lo + Math.sqrt(u * (hi - lo) * (base - lo))
               : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - base));
}

// Pareto check across the 972-configuration space
const dominates = (A, B, ks = ['S','P','E','G']) =>
  ks.every(k => A[k] >= B[k]) && ks.some(k => A[k] > B[k]);
```

## Part E. Validation Plan (for Page 3)

| Test | What it checks | Pass condition |
|---|---|---|
| Monotonicity | More oversight never lowers G; more retention never raises P | Holds across all 972 configurations |
| Boundary cases | All-minimum and all-maximum configurations | Scores stay in 0-100 and are interpretable |
| Interaction isolation | Setting the interacting variable to its neutral level removes the interaction term | Matches hand calculation |
| Hand reconciliation | The B9 worked example reproduces in code | Within rounding |
| Trade-off existence | No single configuration is best on all indicators | Pareto front has many members |
| Sensitivity | Indicators are not dominated by one coefficient | Tornado shows spread across decisions |
| Reviewer check | Someone outside the group reads Page 3 and explains one rule back | Without help |

### Limitations to state on the site

- Coefficients are stylized and hypothetical where evidence is thin.
- The model is static and does not capture adaptation, displacement or feedback loops.
- Group exposure and access values are assumptions about a generic city.
- Trust is a derived proxy, not a survey measure.
- The model supports reasoning about trade-offs; it is not a policy recommendation.

## Part F. Website Mapping

| Page | Content from this document | Owner |
|---|---|---|
| 1 Home | Scenario context, guiding question, embedded 10-12 min video | Member 5 |
| 2 Simulator | Part B2 controls, B3 indicators, B10 outputs | Member 4 |
| 3 How the Model Works | B1 to B8, Part C rule table, Part E validation and limitations | Members 2 and 3 |
| 4 References, AI Use, and Contributions | Verified references, AI-use log, contributions log | Member 5 plus all |

## Part G. Open Questions for M1

1. Which evidence grade do we assign when only Philippine-specific evidence is missing but international evidence exists?
2. Do we keep the utilitarian toggle in L4, or only maximin?
3. How many Monte Carlo runs are acceptable for browser performance (target under 100 ms)?
4. Who owns the final 972-configuration Pareto view?
