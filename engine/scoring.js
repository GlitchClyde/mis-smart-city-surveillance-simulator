// Rule-driven deterministic scoring engine. Same selections always give the same scores.
// "register" rules come from the group's Rule Register (docs/rule-register-sources.md).
// "provisional" rules are placeholders for indicators/variables the Register does not cover yet.
// Indicator order in every delta vector: [Equity, Governance, Sustainability, Privacy, Safety]
(function () {
  const BASELINE = 50;
  const INDICATORS = [
    { name: "Social Equity & Non-Discrimination", tag: "Equity & Social Justice", axis: "Social Equity", short: "Equity" },
    { name: "Democratic Accountability", tag: "Technology Governance", axis: "Democratic Accountability", short: "Governance" },
    { name: "Environmental Sustainability", tag: "Computing & Sustainability", axis: "Environmental Sustainability", short: "Sustainability" },
    { name: "Privacy & Data Security", tag: "Privacy & Cybersecurity", axis: "Privacy", short: "Privacy" },
    { name: "Public Safety Efficacy", tag: "Operational Safety", axis: "Safety Efficacy", short: "Safety" }
  ];
  // Option: [label, who gains, who loses]
  const VARIABLES = [
    { id: "V1", name: "AI Analytical Capability", value: "Detection power vs. equal treatment and anonymity", options: [
      ["Basic CCTV (no biometric extraction)", "Residents (nothing biometric is extracted); operators with simple monitoring.", "Investigators who want automated alerts or identification."],
      ["AI Behavior Analytics", "Responders who get real-time anomaly alerts.", "People whose movement is misread as suspicious; everyone's anonymity."],
      ["Facial Recognition", "Investigators tracking known suspects.", "Groups with higher false-match rates; everyone's anonymity in public."]] },
    { id: "V2", name: "Transparency", value: "Public visibility vs. operational secrecy", options: [
      ["Secret (no public notice)", "Operators (no public scrutiny).", "The public, who cannot know they are watched or challenge it."],
      ["Published Policy", "Residents who can read the policy and contact the data protection officer.", "Little: a policy informs but does not stop intrusion."],
      ["Public Dashboard + Impact Assessment", "Residents, journalists and watchdogs who can verify claims.", "Operators, who face scrutiny and reporting workload."]] },
    { id: "V3", name: "Oversight", value: "Operational speed vs. answerability", options: [
      ["None", "Operators (freedom to act).", "The public: no check on misuse."],
      ["Internal Review", "Operators and residents through traceable access logs.", "The public still relies on the institution reviewing itself."],
      ["Independent Audit + Warrant", "Residents: due process and external checks.", "Investigators: possible delays in urgent cases."]] },
    { id: "V4", name: "Deployment Geography", value: "Coverage vs. freedom of movement and assembly", options: [
      ["Targeted Hotspots Only (court-approved zones)", "Residents outside the zones.", "Victims in uncovered areas."],
      ["Major Transit & Commercial Corridors", "Commuters and businesses on busy routes.", "People who use those corridors daily."],
      ["Ubiquitous Citywide Coverage", "Police and responders with full coverage.", "Residents near their homes; protest and assembly freedom."]] },
    { id: "V5", name: "Data Retention & Sharing", value: "Investigative history vs. data minimisation", options: [
      ["Edge-Only Processing, 24-Hour Purge", "Residents: little data to breach.", "Investigators lose past footage."],
      ["Centralized 30-Day Storage (warranted access)", "Investigators with warrants.", "Residents exposed to breach for 30 days."],
      ["Indefinite Retention & Inter-Agency Sharing", "Agencies with a full history.", "Residents: profiling, breach and misuse risk."]] },
    { id: "V6", name: "Compute & Power Infrastructure", value: "Model capability vs. sustainability", options: [
      ["Centralized Cloud GPU Datacenter", "Analysts with the most powerful models.", "Environment; communities near datacenters."],
      ["Hybrid Cloud + Edge", "A balance of cost and accuracy.", "Only partial energy savings."],
      ["Low-Power Edge NPUs + Solar Microgrid", "Environment and future generations.", "Accuracy ceiling; higher upfront city cost."]] }
  ];
  const L = (l, u) => [l, u];
  const CCTV = "https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf";
  const S = {
    cctv: L("NPC Circular No. 2024-02 (CCTV Systems)", CCTV),
    cctv35: L("NPC Circular No. 2024-02, Sec. 2(B), 3 and 5 (definition of CCTV; general principles; safeguards)", CCTV),
    cctv11: L("NPC Circular No. 2024-02, Sec. 2(I), 3(D) and 5(B)(5) (video analytics including facial recognition and AI; fairness; impact assessments)", CCTV),
    cctv416: L("NPC Circular No. 2024-02, Sec. 5(A)(3), 5(A)(10) and 7(B)(1)-(2) (impact assessments and audits; written law-enforcement request; court order)", CCTV),
    cctv3a5a: L("NPC Circular No. 2024-02, Sec. 3(A) and 5(A) (CCTV notices; documented policy)", CCTV),
    cctv5a36: L("NPC Circular No. 2024-02, Sec. 3(A)(2)-(3) and 5(A)(6) (visible notices that state purpose and scope; designated authorized personnel)", CCTV),
    cctv5a3: L("NPC Circular No. 2024-02, Sec. 5(A)(3) and 5(B)(5) (regular privacy impact assessments, including for video analytics)", CCTV),
    cctv5b3b: L("NPC Circular No. 2024-02, Sec. 5(B)(3)(b) (access logs for CCTV footage)", CCTV),
    ai: L("NPC Advisory No. 2024-04 (Guidelines on AI)", "https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf"),
    dpa: L("Republic Act 10173, Data Privacy Act of 2012", "https://privacy.gov.ph/data-privacy-act/#w3"),
    dpa74: L("RA 10173, Sec. 7 & 4", "https://privacy.gov.ph/data-privacy-act/#w3"),
    ao: L("NPC Advisory Opinion No. 2023-025", "https://privacy.gov.ph/wp-content/uploads/2024/01/Advisory-Opinion-No.-2023-025.pdf"),
    euh: L("EU AI Act Art. 5(1)(h)", "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202401689"),
    eu5: L("EU AI Act, Article 5", "https://artificialintelligenceact.eu/article/5/"),
    sfban: L("San Francisco bans facial recognition technology (NYT, 2019)", "https://www.nytimes.com/2019/05/14/us/facial-recognition-ban-san-francisco.html"),
    habeas: L("Writ of Habeas Data (A.M. No. 08-1-16-SC)", "https://sc.judiciary.gov.ph/wp-content/uploads/2023/07/08-1-16-SC.pdf"),
    acm: L("ACM Code of Ethics and Professional Conduct", "https://www.acm.org/code-of-ethics"),
    sford: L("San Francisco Surveillance Ordinance (Admin Code, 2019)", "https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-47320"),
    sim: L("SIM Registration Act (RA 11934), Sec. 10", "https://lawphil.net/statutes/repacts/ra2022/ra_11934_2022.html"),
    gs: L("Buolamwini & Gebru (2018), Gender Shades", "https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf"),
    nist: L("NIST IR 8280 (2019)", "https://nvlpubs.nist.gov/nistpubs/ir/2019/nist.ir.8280.pdf"),
    n17: L("NPC Advisory No. 2017-03", "https://privacy.gov.ph/wp-content/uploads/2022/01/NPC_AdvisoryNo.2017-03.pdf"),
    n16: L("NPC Circular repealing Circular 16-01 (as linked)", "https://privacy.gov.ph/wp-content/uploads/2024/03/NPC-Circular-Repeal-16-01-Signed.pdf"),
    cctv3c: L("NPC Circular No. 2024-02, Sec. 3(C) (necessity and proportionality)", CCTV),
    cctv5b1: L("NPC Circular No. 2024-02, Sec. 5(B)(1)(a) (cameras monitor only intended spaces)", CCTV),
    cctv5b4: L("NPC Circular No. 2024-02, Sec. 5(B)(3)-(4) (secure storage; keep footage only as long as necessary)", CCTV),
    cctv7: L("NPC Circular No. 2024-02, Sec. 7(B) (disclosure to law enforcement and other third parties)", CCTV),
    piza: L("Piza, Welsh, Farrington & Thomas (2019), CCTV surveillance for crime prevention, Criminology & Public Policy 18(1)", "https://doi.org/10.1111/1745-9133.12419"),
    wf08: L("Welsh & Farrington (2008), Effects of Closed Circuit Television Surveillance on Crime, Campbell Systematic Reviews 4(1)", "https://ideas.repec.org/a/wly/camsys/v4y2008i1p1-73.html"),
    iea: L("IEA, Energy and AI (executive summary)", "https://www.iea.org/reports/energy-and-ai/executive-summary"),
    nist8280: L("Grother, Ngan & Hanaoka (2019), NIST IR 8280: Face Recognition Vendor Test Part 3, Demographic Effects", "https://doi.org/10.6028/NIST.IR.8280"),
    amnesty: L("Amnesty International (2022), Facial recognition technology reinforcing racist stop-and-frisk policing in New York", "https://www.amnesty.org/en/latest/news/2022/02/usa-facial-recognition-technology-reinforcing-racist-stop-and-frisk-policing-in-new-york-new-research/"),
    ensign: L("Ensign et al. (2018), Runaway Feedback Loops in Predictive Policing, PMLR 81", "https://arxiv.org/abs/1706.09847")
  };
  // Register rules: [id, variable, option, indicator, points, IF, because, sources, grade, assumption, limitation, owner]
  const REG = [
    ["L1-P-AN0", 0, 0, 3, 0, "Analytics = Basic CCTV", "Basic CCTV only captures video footage without biometric extraction. It is usually used for monitoring and regulated under CCTV rules.", [S.cctv35], "B", "There is visible signage on the CCTV premises.", "Neutral baseline (0) still records public video of identifiable individuals.", ""],
    ["L1-P-AN1", 0, 1, 3, -12, "Analytics = AI Behavior", "AI behavior analytics CCTV continuously processes personal behavioral data and diminishes anonymity. There is also a risk of biased algorithmic judgement.", [S.ai, S.cctv11, S.dpa], "B", "Behavior analytics flags anomalies in real time. Zero retention of facial analysis.", "Intrusion varies depending on the movement that the AI tracks.", ""],
    ["L1-P-AN2", 0, 2, 3, -25, "Analytics = Facial Recognition", "Facial recognition captures biometric/personal data directly ascertainable to an individual's identity and can infer sensitive attributes without consent. Other countries have banned or restricted it to prevent excessive monitoring and protect basic human rights.", [S.dpa, S.ao, S.ai, S.euh, S.sfban], "B", "Applies to all coverage.", "Scanning whole crowds and checking each person's face is considered intrusion.", ""],
    ["L1-P-TRN1", 1, 1, 3, 4, "Transparency = Published Policy", "It adheres to the basic CCTV guidelines mandated under Philippine privacy guidelines.", [S.cctv3a5a, S.dpa], "B", "Signage is visible to the public.", "Published policies inform individuals of surveillance but do not stop the intrusion on personal privacy.", ""],
    ["L1-P-TRN2", 1, 2, 3, 8, "Transparency = Public Dashboard + Impact Assessment", "The public dashboard shows what the CCTV system collects, why it collects it and how to raise privacy concerns. The impact assessment helps ensure the system is strictly regulated to protect privacy.", [S.cctv5a3, S.dpa], "B", "The dashboard is accessible and information is available. Privacy assessment findings are acted upon.", "People may struggle to understand raw system logs and surveillance statistics. The circular requires impact assessments and visible notices, not a public dashboard, so this option goes beyond the legal minimum.", ""],
    ["L1-G-TRN0", 1, 0, 1, -10, "Transparency = Secret", "Secret surveillance prevents individuals from understanding the purpose of the CCTV system, leaving them unaware that they are being monitored, which is also a privacy intrusion.", [S.dpa, S.habeas], "B", "No public notice or record of the Personal Information Controller.", "Assumes the covert surveillance is sustained without investigative leaks.", ""],
    ["L1-G-TRN1", 1, 1, 1, 8, "Transparency = Published Policy", "CCTV notices are visible and state what the system does, and the CCTV policy names the authorized personnel who handle access requests.", [S.cctv5a36, S.dpa], "B", "The policy is strictly followed and the designated personnel are responsive.", "It does not guarantee access to CCTV footage.", ""],
    ["L1-G-TRN2", 1, 2, 1, 15, "Transparency = Public Dashboard + Impact Assessment", "Impact reports demonstrate accountability and allow individuals to verify claims independently.", [S.acm, S.sford], "B", "Dashboard data is accurate, updated and complete.", "Risk of selective metric reporting.", ""],
    ["L1-G-OVR0", 2, 0, 1, -15, "Oversight = None", "Operating public surveillance without oversight violates legal compliance as well as ACM and IEEE engineering ethics regarding risk assessment.", [S.dpa, S.acm], "B", "No regular audits and reviews exist.", "It fails to differentiate between harmless administrative carelessness and purposeful misconduct.", ""],
    ["L1-G-OVR1", 2, 1, 1, 5, "Oversight = Internal Review", "Internal access logs create traceability.", [S.cctv5b3b], "B", "Logs are maintained accurately.", "Reviewers can be influenced by the institution they work for.", ""],
    ["L1-G-OVR2", 2, 2, 1, 20, "Oversight = Independent Audit + Warrant", "External oversight and judicial review establish institutional checks and due process.", [S.eu5, S.sim, S.cctv416, S.dpa74], "B", "Audits are genuinely independent and resourced.", "May delay situations that require urgent investigations. The circular requires regular audits and allows disclosure by court order, but it does not require independent auditors or a warrant for all access, so this option goes beyond the legal minimum.", ""],
    ["L1-P-GEO0", 3, 0, 3, 6, "Geography = Targeted Hotspots Only (court-approved zones)", "Cameras are limited to zones justified by a specific purpose, so ordinary residents elsewhere are not monitored. This matches the requirement that surveillance be necessary and proportional and cover only the intended spaces.", [S.cctv3c, S.cctv5b1], "B", "Hotspots are chosen on documented evidence and are court-approved.", "Residents inside the hotspots are still monitored. The circular does not prescribe how large a zone may be, so the +6 is a hypothetical weight.", ""],
    ["L1-P-GEO1", 3, 1, 3, -2, "Geography = Major Transit & Commercial Corridors", "Corridors expose everyone who commutes or shops there, a larger group than hotspots, though the purpose is still defined.", [S.cctv3c, S.cctv5b1], "B", "Corridors are covered for a stated purpose and signage is displayed.", "Many commuters have no alternative route, so exposure is hard to avoid. The -2 is a hypothetical weight.", ""],
    ["L1-P-GEO2", 3, 2, 3, -8, "Geography = Ubiquitous Citywide Coverage", "Covering the whole city is difficult to justify as necessary and proportional to a stated purpose, and it exposes people near their homes and in places of assembly.", [S.cctv3c, S.cctv5b1], "B", "Coverage extends to residential and semi-public areas.", "The circular does not ban wide coverage. It requires a documented justification and a check for less intrusive means. The -8 is a hypothetical weight.", ""],
    ["L1-P-RET0", 4, 0, 3, 8, "Retention = Edge-Only Processing, 24-Hour Purge", "Footage is kept only as long as necessary and destroyed afterwards. A 24-hour purge keeps the least data that could be breached or reused.", [S.cctv5b4, S.cctv3c, S.dpa], "B", "The purge actually runs and is documented in the retention policy.", "The circular sets no fixed number of days, so 24 hours is a design choice. Short retention also limits investigative use (see Safety).", ""],
    ["L1-P-RET1", 4, 1, 3, -4, "Retention = Centralized 30-Day Storage (warranted access)", "Stored footage must be encrypted with restricted access, but a centralised 30-day store is a larger breach target than a 24-hour edge purge.", [S.cctv5b4, S.cctv7], "B", "Storage is encrypted, access is logged, and disclosure follows the circular's rules for law enforcement and court orders.", "The circular sets no fixed number of days, so 30 days is a design choice. The -4 is a hypothetical weight.", ""],
    ["L1-P-RET2", 4, 2, 3, -14, "Retention = Indefinite Retention & Inter-Agency Sharing", "Keeping footage with no end date conflicts with keeping it only as long as necessary, and open-ended sharing across agencies conflicts with disclosure only on a documented request, court order or lawful basis.", [S.cctv5b4, S.cctv7, S.cctv3c, S.dpa], "B", "Footage is retained and shared with no fixed end date or per-request basis.", "Some indefinite retention could be lawful with a documented justification, for example evidence held for a pending case. The -14 is a hypothetical weight.", ""],
    ["L1-S-GEO0", 3, 0, 4, -4, "Geography = Targeted Hotspots Only (court-approved zones)", "Cameras cover only some places, so areas outside the zones get no crime-prevention benefit. Reviews find CCTV works best when narrowly targeted, so the loss is small.", [S.piza, S.wf08], "A", "Crime outside the zones is not affected by cameras.", "Evidence shows only a modest average effect, strongest for vehicle and property crime and not found for violent crime. The magnitude is hypothetical.", ""],
    ["L1-S-GEO1", 3, 1, 4, 3, "Geography = Major Transit & Commercial Corridors", "Corridors add coverage in busy areas, where reviews find modest crime reductions, especially for vehicle and property crime.", [S.piza, S.wf08], "A", "Corridors include the settings where CCTV has the strongest evidence.", "Effects were weaker in city centres and public transport than in car parks. The magnitude is hypothetical.", ""],
    ["L1-S-GEO2", 3, 2, 4, 6, "Geography = Ubiquitous Citywide Coverage", "More cameras cover more places, and reviews find denser coverage works better. The same reviews say CCTV should be narrowly targeted, so the safety gain is modest and may be overstated here.", [S.piza, S.wf08], "A", "Added coverage adds crime-prevention effect at a modest rate.", "Reviews found a modest average effect and none for violent crime. Whether crime moves elsewhere is not established. The +6 is hypothetical.", ""],
    ["L1-S-CMP0", 5, 0, 2, -12, "Infrastructure = Centralized Cloud GPU Datacenter", "Data centres, driven mainly by AI, are a fast-growing source of electricity demand, so centralised GPU processing of city-wide video carries a large energy footprint.", [S.iea], "C", "Centralised GPU inference draws more energy per camera than lower-power local processing.", "The IEA reports global data-centre trends and does not measure energy per camera feed. The -12 is a hypothetical weight.", ""],
    ["L1-E-AN2", 0, 2, 0, -18, "Analytics = Facial Recognition", "Facial analysis is less accurate for some groups. One audit of three commercial gender classifiers found error rates up to 34.7% for darker-skinned women against 0.8% for lighter-skinned men, and a NIST test of 189 face-matching algorithms found false-match rates that often differ by a factor of 10 to over 100 between demographic groups. Wrongful matches therefore fall unevenly.", [S.gs, S.nist8280], "A", "The deployed system performs like the commercial algorithms tested and has not been validated on the local population.", "Gender Shades tested gender classification, not identification. NIST found that some algorithms show much smaller differences, and neither study used representative Philippine populations. The -18 is a hypothetical weight.", ""],
    ["L1-E-OVR0", 2, 0, 0, -4, "Oversight = None", "With no outside review, nobody checks whether enforcement is applied unevenly. Simulations of predictive policing show that systems trained on records produced by earlier patrols can keep sending attention back to the same neighbourhoods.", [S.ensign], "C", "Biased records or deployment choices are not corrected by anyone outside the operator.", "The source is a simulation of predictive policing, not a measurement of CCTV. The -4 is a hypothetical weight.", ""],
    ["L1-E-RET0", 4, 0, 0, 4, "Retention = Edge-Only Processing, 24-Hour Purge", "Short retention leaves little stored history that can later be searched, linked or shared to profile particular communities.", [S.ensign, S.amnesty], "C", "Little or no searchable history exists after the purge.", "Inferred from research on biased policing records and camera concentration, not measured for retention periods. The +4 is a hypothetical weight.", ""],
    ["L1-E-RET2", 4, 2, 0, -10, "Retention = Indefinite Retention & Inter-Agency Sharing", "Long-held, shared footage can feed profiling and repeated attention on groups that are already heavily watched. Amnesty found more facial-recognition-compatible cameras in New York neighbourhoods with more non-white residents, and feedback-loop research shows biased records reinforce themselves.", [S.amnesty, S.ensign], "C", "Retained and shared footage is used to build records on people or places.", "The Amnesty result is about where cameras are placed in one US city, and the feedback-loop paper is a simulation. The link to retention is an inference. The -10 is a hypothetical weight.", ""]
  ];
  // Provisional rules (NOT yet in the Register): [id, variable, option, delta vector, reason]
  const PROV = [
    ["PV-AN1", 0, 1, [-4, 0, -2, 0, 6], "Behavior detection can misread some groups, needs more compute, and gives real-time alerts."],
    ["PV-AN2", 0, 2, [0, 0, -6, 0, 12], "Heavy compute; strongest identification capability (Sustainability and Safety only; Equity is in the register)."],
    ["PV-TRN0", 1, 0, [0, 0, 0, 0, 4], "Operating in secret preserves the element of surprise, so offenders cannot plan around camera locations or detection methods."],
    ["PV-TRN2", 1, 2, [0, 0, 0, 0, -5], "Publishing coverage maps and detection methods lets offenders adapt and avoid monitored areas (displacement)."],
    ["PV-OVR0", 2, 0, [0, 0, 0, 0, 1], "Operators act faster without outside review (Safety only; Equity is in the register)."],
    ["PV-OVR2", 2, 2, [4, 0, 0, 0, -2], "Independent review reduces unequal enforcement; may delay urgent cases (limitation of L1-G-OVR2)."],
    ["PV-GEO0", 3, 0, [4, 0, 4, 0, 0], "Hotspot-only coverage uses fewer cameras and monitors fewer people. Equity evidence cuts both ways, because cameras tend to cluster in non-white neighbourhoods (Amnesty 2022) and hotspot selection can create feedback loops (Ensign et al. 2018), so this stays provisional (Equity and Sustainability only; Privacy and Safety are in the register)."],
    ["PV-GEO1", 3, 1, [1, 0, -2, 0, 0], "Corridors cover busy areas at moderate cost (Equity and Sustainability only; Privacy and Safety are in the register)."],
    ["PV-GEO2", 3, 2, [-2, 0, -6, 0, 0], "Citywide coverage raises chilling effects and compute load (Equity and Sustainability only; Privacy and Safety are in the register)."],
    ["PV-RET0", 4, 0, [0, 0, 3, 0, -4], "Short retention means less data stored and processed, but investigators lose past footage (Sustainability and Safety only; Privacy and Equity are in the register)."],
    ["PV-RET1", 4, 1, [0, 0, -2, 0, 1], "Thirty-day storage uses more storage and gives investigators a month of history (Sustainability and Safety only; Privacy is in the register)."],
    ["PV-RET2", 4, 2, [0, 0, -6, 0, 5], "Indefinite retention adds storage load and gives investigators full history (Sustainability and Safety only; Privacy and Equity are in the register)."],
    ["PV-CMP0", 5, 0, [0, 0, 0, -2, 2], "Centralised compute moves footage off-site (Privacy) and allows the most powerful models (Safety). Sustainability is in the register."],
    ["PV-CMP2", 5, 2, [1, 0, 14, 4, -2], "Edge inference on solar power cuts energy use; accuracy ceiling is lower."]
  ];
  const RULES = REG.map(r => { const d = [0, 0, 0, 0, 0]; d[r[3]] = r[4];
    return { id: r[0], v: r[1], o: r[2], d, ind: r[3], pts: r[4], st: "register", ifT: r[5], because: r[6], src: r[7], grade: r[8], assume: r[9], limit: r[10], owner: r[11] }; })
    .concat(PROV.map(p => ({ id: p[0], v: p[1], o: p[2], d: p[3], st: "provisional", because: p[4] })));
  // Interactions (register). Index of selections: s[0]=analytics, s[1]=transparency, s[2]=oversight
  const INTERACTIONS = [
    { id: "I1", test: s => s[0] === 2 && s[2] === 0, vec: () => [0, -10, 0, 0, 0], ifT: "Analytics = Facial Recognition AND Oversight = None", then: "Governance -10",
      because: "Facial analysis risks demographic disparities depending on a person's face, skin tone or gender. Gender Shades found error rates up to 34.7% for darker-skinned women, and the 2019 NIST evaluation found false-positive disparities of roughly 10x to 100x across groups. Unvalidated and unaudited facial analysis therefore risks governance failure.",
      src: [S.gs, S.nist], grade: "A", assume: "Facial recognition technology (FRT) is not validated locally.", limit: "Reference datasets used in benchmarks lacked representative Philippine cohorts.", note: "Biometric matching with no outside check" },
    { id: "I3", test: s => s[1] > 0 && s[2] > 0, vec: s => [0, 10 * (s[1] / 2) * (s[2] / 2), 0, 0, 0], ifT: "Transparency AND Oversight (t, o each 0-2)", then: "Governance +10 x (t/2) x (o/2)",
      because: "A public dashboard and impact assessments, together with independent auditor verification and enforcement, demonstrate accountability.",
      src: [S.n17, S.n16, S.sford], grade: "C", assume: "Auditors review assessment data.", limit: "Assumes auditors can interpret published dashboard data and that reporting is not selective. The +10 maximum is a hypothetical weight, and the bonus scales with how strong each choice is.", note: "Transparency and oversight reinforce each other" },
    { id: "I2", test: s => s[0] === 2 && s[4] === 2, vec: () => [0, 0, 0, -10, 0], ifT: "Analytics = Facial Recognition AND Retention = Indefinite Retention & Inter-Agency Sharing", then: "Privacy -10",
      because: "Facial templates are biometric identifiers that cannot be changed if leaked. Keeping them indefinitely and sharing them across agencies multiplies breach, profiling and misuse risk beyond the separate effects of each choice, and conflicts with the data-minimisation and proportionality principles.",
      src: [S.dpa, S.cctv5b4, S.cctv7, S.ai], grade: "B", assume: "Biometric templates, not only raw footage, are retained and shared.", limit: "The -10 is a hypothetical weight. Real exposure depends on encryption and access controls, which the model does not represent.", note: "Biometric data kept forever and shared" },
    { id: "I4", test: s => s[2] === 0 && s[4] === 2, vec: () => [0, -10, 0, 0, 0], ifT: "Oversight = None AND Retention = Indefinite Retention & Inter-Agency Sharing", then: "Governance -10",
      because: "Without oversight, indefinitely retained and shared footage can drift to purposes it was never collected for (function creep), and no one is positioned to detect or stop the reuse. This conflicts with the purpose-limitation and proportionality principles.",
      src: [S.dpa, S.cctv3c, S.cctv7, S.acm], grade: "B", assume: "Shared data can be reused by receiving agencies for new purposes.", limit: "The -10 is a hypothetical weight. Strong data-sharing agreements could limit reuse even without a dedicated oversight body.", note: "Unchecked data sharing invites function creep" },
    { id: "I5", test: s => s[3] === 2 && s[5] === 0, vec: () => [0, 0, -8, 0, 0], ifT: "Geography = Ubiquitous Citywide Coverage AND Infrastructure = Centralized Cloud GPU Datacenter", then: "Sustainability -8",
      because: "Streaming and analysing video from every part of a city in a centralised datacenter makes compute load and energy use grow with the number of camera feeds, so the penalty is larger than either choice alone.",
      src: [S.iea], grade: "C", assume: "Energy use grows roughly with the number of analysed video streams.", limit: "The IEA documents rising data-centre demand but does not measure energy per camera feed, so the scaling with feeds is an assumption. The -8 is a hypothetical weight.", note: "Citywide video processed in one datacentre" }
  ];

  // Notes shown on the How the Model Works page. wt = how the weight was set; concepts = IS 201 concepts the rule applies.
  const NOTES = {
    "L1-P-AN0": ["Reference point. The least intrusive analytics option sets the baseline (0), so the other options are measured against it.", "Privacy and data protection; notice and proportionality"],
    "L1-P-AN1": ["Strong tier (-12), about half of facial recognition, because it infers behaviour from movement and does not identify a named person.", "Privacy and data protection; AI and algorithmic bias"],
    "L1-P-AN2": ["Severe tier (-25), the largest single Privacy effect, because it directly identifies people from a biometric feature.", "Privacy and data protection; digital rights; AI"],
    "L1-P-TRN1": ["Minor tier (+4). A published policy informs people but does not stop the intrusion, so it stays small next to the analytics penalties.", "Privacy and data protection; notice and consent"],
    "L1-P-TRN2": ["Moderate tier (+8), double the policy-only effect, because a dashboard and impact assessment add verifiable detail and a route for complaints.", "Privacy and data protection; transparency; impact assessment"],
    "L1-G-TRN0": ["Moderate tier (-10). Secrecy removes the public's ability to know about or challenge surveillance. It is set below the +15 dashboard bonus because missing notice is a smaller failure than the verification a dashboard adds.", "Technology governance; transparency and accountability; digital rights"],
    "L1-G-TRN1": ["Moderate tier (+8), roughly half the dashboard effect, because a policy and a named contact give some accountability but no way to verify claims.", "Technology governance; transparency"],
    "L1-G-TRN2": ["Strong tier (+15). Independent verification by the public is the strongest transparency mechanism in the model.", "Technology governance; accountability; professional responsibility (ACM Code)"],
    "L1-G-OVR0": ["Strong tier (-15). Running surveillance with no check at all is the main governance failure, set about three times the benefit of internal review.", "Technology governance; professional responsibility (ACM Code); accountability"],
    "L1-G-OVR1": ["Minor tier (+5). Internal logs create traceability but the reviewer is not independent.", "Technology governance; accountability; auditability"],
    "L1-G-OVR2": ["Severe tier (+20), the strongest governance rule, because it adds an outside check and judicial due process.", "Technology governance; due process; accountability"],
    "L1-P-GEO0": ["Moderate tier (+6). Fewer people are monitored, so it ranks above the other geography options but below the data-handling rules.", "Privacy and data protection; necessity and proportionality"],
    "L1-P-GEO1": ["Minor tier (-2). Many commuters are exposed but the purpose is still defined.", "Privacy and data protection; proportionality"],
    "L1-P-GEO2": ["Moderate tier (-8). Whole-city coverage exposes the most people, including near their homes and in places of assembly.", "Privacy and data protection; proportionality; freedom of assembly and the chilling effect"],
    "L1-P-RET0": ["Moderate tier (+8), the biggest Privacy gain among retention options, because the least data exists to be breached or reused.", "Privacy and data protection; data minimisation; cybersecurity"],
    "L1-P-RET1": ["Minor tier (-4). Encrypted, access-controlled storage limits the harm, but a central store is still a breach target.", "Privacy and data protection; cybersecurity (breach exposure)"],
    "L1-P-RET2": ["Strong tier (-14), the largest retention penalty, because open-ended storage and sharing multiplies breach, profiling and misuse risk.", "Privacy and data protection; purpose limitation; cybersecurity"],
    "L1-S-GEO0": ["Minor tier (-4). Cameras cover few places, but reviews find CCTV works best when narrowly targeted, so the loss is small.", "Public safety effectiveness; evidence-based policy (rights-based versus utilitarian reasoning)"],
    "L1-S-GEO1": ["Minor tier (+3). Added coverage in busy areas, where the evidence is strongest for vehicle and property crime.", "Public safety effectiveness; evidence-based policy"],
    "L1-S-GEO2": ["Moderate tier (+6). More coverage helps, but reviews find only a modest effect, so the gain is kept small.", "Public safety effectiveness; utilitarian reasoning against rights"],
    "L1-S-CMP0": ["Strong tier (-12), set as the biggest Sustainability penalty because centralised GPU processing of all feeds has the largest energy footprint.", "Computing and sustainability; energy use of AI"],
    "L1-E-AN2": ["Strong tier (-18), the largest Equity effect, because the documented error gaps between groups are large and fall on groups that are already disadvantaged.", "Equity and social justice; AI and algorithmic bias; fairness"],
    "L1-E-OVR0": ["Minor tier (-4). The evidence is indirect, so the weight is kept small.", "Equity and social justice; accountability; feedback loops in AI systems"],
    "L1-E-RET0": ["Minor tier (+4), a mirror of the long-retention penalty at less than half its size, because the evidence is indirect.", "Equity and social justice; data minimisation; profiling"],
    "L1-E-RET2": ["Moderate tier (-10). Profiling harm is serious but the link to retention is inferred, so it is smaller than the facial recognition effect.", "Equity and social justice; profiling; feedback loops"],
    "I1": ["Moderate tier (-10). Added on top of the separate effects because the harm is worse when a biased method runs with no outside check.", "AI and algorithmic bias; accountability; professional responsibility (ACM Code)"],
    "I2": ["Moderate tier (-10). Biometric data cannot be changed after a leak, so the combination is worse than the two choices added together.", "Privacy and data protection; cybersecurity; data minimisation"],
    "I3": ["Scaled bonus up to +10. Grows with how strong each choice is (t/2 x o/2), because disclosure helps most when an auditor can act on it.", "Technology governance; transparency and accountability"],
    "I4": ["Moderate tier (-10). Reuse of shared data is hardest to detect with no oversight, so it adds to the separate effects.", "Privacy and data protection; purpose limitation; function creep"],
    "I5": ["Moderate tier (-8). Compute grows with the number of camera feeds, but the source is general, so the weight is kept below the other interactions.", "Computing and sustainability; scalability and energy use"]
  };
  RULES.concat(INTERACTIONS).forEach(r => { const n = NOTES[r.id]; if (n) { r.wt = n[0]; r.concepts = n[1]; } });
  const PENDING = ["the Equity effects of Behavior Analytics, Independent Oversight and Deployment Geography (evidence on geography cuts both ways)", "the Sustainability effects of Analytics, Retention and Edge NPU + Solar, the Safety effects of Analytics, Retention and Oversight, and the Privacy effect of Centralized Compute"];
  const PRESETS = {
    "Balanced Rights-Respecting": [0, 2, 2, 0, 0, 2],
    "Maximum Dragnet Surveillance": [2, 0, 0, 2, 2, 0],
    "Minimal Edge-Only Pilot": [0, 1, 1, 0, 0, 2]
  };
  const clamp = v => Math.max(0, Math.min(100, v));
  function fired(sel) { return sel.map((o, i) => RULES.filter(r => r.v === i && r.o === o)); }
  function compute(sel) {
    const t = Array(5).fill(BASELINE), trace = [];
    RULES.forEach(r => { if (sel[r.v] === r.o) r.d.forEach((x, k) => (t[k] += x)); });
    INTERACTIONS.forEach(x => { if (x.test(sel)) { const d = x.vec(sel); d.forEach((y, k) => (t[k] += y));
      const parts = d.map((y, k) => y ? `${INDICATORS[k].short} ${y > 0 ? "+" : ""}${Math.round(y * 10) / 10}` : "").filter(Boolean).join(", ");
      trace.push(`${x.id} ${x.note}: ${parts}`); } });
    return { scores: t.map(v => Math.round(clamp(v))), trace };
  }
  window.Engine = { INDICATORS, VARIABLES, RULES, INTERACTIONS, PENDING, PRESETS, DEFAULT: [0, 1, 1, 1, 1, 1], fired, compute };
})();