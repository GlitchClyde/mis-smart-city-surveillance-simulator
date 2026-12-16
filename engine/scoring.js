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
    cctv35: L("NPC Circular No. 2024-02, Sec. 3 & 5", CCTV),
    cctv11: L("NPC Circular No. 2024-02, Sec. 11", CCTV),
    cctv416: L("NPC Circular No. 2024-02, Sec. 4 & 16", CCTV),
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
    n16: L("NPC Circular repealing Circular 16-01 (as linked)", "https://privacy.gov.ph/wp-content/uploads/2024/03/NPC-Circular-Repeal-16-01-Signed.pdf")
  };
  // Register rules: [id, variable, option, indicator, points, IF, because, sources, grade, assumption, limitation, owner]
  const REG = [
    ["L1-P-AN0", 0, 0, 3, 0, "Analytics = Basic CCTV", "Basic CCTV only captures video footage without biometric extraction. It is usually used for monitoring and regulated under CCTV rules.", [S.cctv35], "B", "There is visible signage on the CCTV premises.", "Neutral baseline (0) still records public video of identifiable individuals.", ""],
    ["L1-P-AN1", 0, 1, 3, -12, "Analytics = AI Behavior", "AI behavior analytics CCTV continuously processes personal behavioral data and diminishes anonymity. There is also a risk of biased algorithmic judgement.", [S.ai, S.cctv11, S.dpa], "B", "Behavior analytics flags anomalies in real time. Zero retention of facial analysis.", "Intrusion varies depending on the movement that the AI tracks.", ""],
    ["L1-P-AN2", 0, 2, 3, -25, "Analytics = Facial Recognition", "Facial recognition captures biometric/personal data directly ascertainable to an individual's identity and can infer sensitive attributes without consent. Other countries have banned or restricted it to prevent excessive monitoring and protect basic human rights.", [S.dpa, S.ao, S.ai, S.euh, S.sfban], "B", "Applies to all coverage.", "Scanning whole crowds and checking each person's face is considered intrusion.", ""],
    ["L1-P-TRN1", 1, 1, 3, 4, "Transparency = Published Policy", "It adheres to the basic CCTV guidelines mandated under Philippine privacy guidelines.", [S.cctv, S.dpa], "B", "Signage is visible to the public.", "Published policies inform individuals of surveillance but do not stop the intrusion on personal privacy.", ""],
    ["L1-P-TRN2", 1, 2, 3, 8, "Transparency = Public Dashboard + Impact Assessment", "The public dashboard shows what the CCTV system collects, why it collects it and how to raise privacy concerns. The impact assessment helps ensure the system is strictly regulated to protect privacy.", [S.cctv, S.dpa], "B", "The dashboard is accessible and information is available. Privacy assessment findings are acted upon.", "People may struggle to understand raw system logs and surveillance statistics.", ""],
    ["L1-G-TRN0", 1, 0, 1, -10, "Transparency = Secret", "Secret surveillance prevents individuals from understanding the purpose of the CCTV system, leaving them unaware that they are being monitored, which is also a privacy intrusion.", [S.dpa, S.habeas], "B", "No public notice or record of the Personal Information Controller.", "Assumes the covert surveillance is sustained without investigative leaks.", ""],
    ["L1-G-TRN1", 1, 1, 1, 8, "Transparency = Published Policy", "CCTV notices are visible and contact details of authorized personnel (such as data protection officers) are available.", [S.cctv, S.dpa], "B", "The policy is strictly followed and the designated personnel are responsive.", "It does not guarantee access to CCTV footage.", ""],
    ["L1-G-TRN2", 1, 2, 1, 15, "Transparency = Public Dashboard + Impact Assessment", "Impact reports demonstrate accountability and allow individuals to verify claims independently.", [S.acm, S.sford], "B", "Dashboard data is accurate, updated and complete.", "Risk of selective metric reporting.", ""],
    ["L1-G-OVR0", 2, 0, 1, -15, "Oversight = None", "Operating public surveillance without oversight violates legal compliance as well as ACM and IEEE engineering ethics regarding risk assessment.", [S.dpa, S.acm], "B", "No regular audits and reviews exist.", "It fails to differentiate between harmless administrative carelessness and purposeful misconduct.", ""],
    ["L1-G-OVR1", 2, 1, 1, 5, "Oversight = Internal Review", "Internal access logs create traceability.", [S.cctv], "B", "Logs are maintained accurately.", "Reviewers can be influenced by the institution they work for.", ""],
    ["L1-G-OVR2", 2, 2, 1, 20, "Oversight = Independent Audit + Warrant", "External oversight and judicial review establish institutional checks and due process.", [S.eu5, S.sim, S.cctv416, S.dpa74], "B", "Audits are genuinely independent and resourced.", "May delay situations that require urgent investigations.", ""]
  ];
  // Provisional rules (NOT yet in the Register): [id, variable, option, delta vector, reason]
  const PROV = [
    ["PV-AN1", 0, 1, [-4, 0, -2, 0, 6], "Behavior detection can misread some groups, needs more compute, and gives real-time alerts."],
    ["PV-AN2", 0, 2, [-18, 0, -6, 0, 12], "Higher error rates for some groups (Buolamwini & Gebru 2018; NIST IR 8280); heavy compute; strongest identification capability."],
    ["PV-TRN0", 1, 0, [0, 0, 0, 0, 4], "Operating in secret preserves the element of surprise, so offenders cannot plan around camera locations or detection methods."],
    ["PV-TRN2", 1, 2, [0, 0, 0, 0, -5], "Publishing coverage maps and detection methods lets offenders adapt and avoid monitored areas (displacement)."],
    ["PV-OVR0", 2, 0, [-4, 0, 0, 0, 1], "Without outside review, unequal enforcement goes unchecked; operators act faster."],
    ["PV-OVR2", 2, 2, [4, 0, 0, 0, -2], "Independent review reduces unequal enforcement; may delay urgent cases (limitation of L1-G-OVR2)."],
    ["PV-GEO0", 3, 0, [4, 0, 4, 6, -4], "Court-approved hotspots limit monitoring of ordinary residents but leave other areas uncovered."],
    ["PV-GEO1", 3, 1, [1, 0, -2, -2, 3], "Corridors cover busy areas at moderate cost."],
    ["PV-GEO2", 3, 2, [-2, 0, -6, -8, 6], "Citywide coverage raises chilling effects and compute load; CCTV evidence on crime is mixed (Welsh & Farrington 2009)."],
    ["PV-RET0", 4, 0, [4, 0, 3, 8, -4], "Short retention minimises data held (data minimisation under RA 10173)."],
    ["PV-RET1", 4, 1, [0, 0, -2, -4, 1], "Thirty-day storage adds breach exposure with warranted access."],
    ["PV-RET2", 4, 2, [-10, 0, -6, -14, 5], "Indefinite retention and sharing raise profiling, breach and misuse risk."],
    ["PV-CMP0", 5, 0, [0, 0, -12, -2, 2], "Centralized GPU compute has a larger energy footprint."],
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
      src: [S.n17, S.n16, S.sford], grade: "C", assume: "Auditors review assessment data.", limit: "[Group to complete]", note: "Transparency and oversight reinforce each other" },
    { id: "I2", test: s => s[0] === 2 && s[4] === 2, vec: () => [0, 0, 0, -10, 0], ifT: "Analytics = Facial Recognition AND Retention = Indefinite Retention & Inter-Agency Sharing", then: "Privacy -10",
      because: "Facial templates are biometric identifiers that cannot be changed if leaked. Keeping them indefinitely and sharing them across agencies multiplies breach, profiling and misuse risk beyond the separate effects of each choice, and conflicts with the data-minimisation and proportionality principles.",
      src: [S.dpa, S.cctv, S.ai], grade: "B", assume: "Biometric templates, not only raw footage, are retained and shared.", limit: "The -10 is a hypothetical weight. Real exposure depends on encryption and access controls, which the model does not represent.", note: "Biometric data kept forever and shared" },
    { id: "I4", test: s => s[2] === 0 && s[4] === 2, vec: () => [0, -10, 0, 0, 0], ifT: "Oversight = None AND Retention = Indefinite Retention & Inter-Agency Sharing", then: "Governance -10",
      because: "Without oversight, indefinitely retained and shared footage can drift to purposes it was never collected for (function creep), and no one is positioned to detect or stop the reuse. This conflicts with the purpose-limitation and proportionality principles.",
      src: [S.dpa, S.cctv, S.acm], grade: "B", assume: "Shared data can be reused by receiving agencies for new purposes.", limit: "The -10 is a hypothetical weight. Strong data-sharing agreements could limit reuse even without a dedicated oversight body.", note: "Unchecked data sharing invites function creep" },
    { id: "I5", test: s => s[3] === 2 && s[5] === 0, vec: () => [0, 0, -8, 0, 0], ifT: "Geography = Ubiquitous Citywide Coverage AND Infrastructure = Centralized Cloud GPU Datacenter", then: "Sustainability -8",
      because: "Streaming and analysing video from every part of a city in a centralised datacenter makes compute load and energy use grow with the number of camera feeds, so the penalty is larger than either choice alone.",
      src: [], grade: "C", assume: "Energy use grows roughly with the number of analysed video streams.", limit: "[Group to complete: source still needed] The -8 is a hypothetical weight. Real energy use depends on model efficiency and the electricity mix.", note: "Citywide video processed in one datacentre" }
  ];
  const PENDING = ["Register rows for Deployment Geography, Data Retention & Sharing and Compute & Power (covered by provisional rules until then)"];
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