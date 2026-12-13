// Deterministic scoring engine. Same selections always give the same scores.
// ALL WEIGHTS ARE HYPOTHETICAL PLACEHOLDERS until the Rule Register is verified (docs/rule-register-sources.md).
// Delta order: [Equity, Accountability, Sustainability, Privacy, Safety]. Option: [label, deltas, who gains, who loses]
(function () {
  const BASELINE = 50;
  const INDICATORS = [
    { name: "Social Equity & Non-Discrimination", tag: "Equity & Social Justice", axis: "Social Equity" },
    { name: "Democratic Accountability", tag: "Technology Governance", axis: "Democratic Accountability" },
    { name: "Environmental Sustainability", tag: "Computing & Sustainability", axis: "Environmental Sustainability" },
    { name: "Privacy & Data Security", tag: "Privacy & Cybersecurity", axis: "Privacy" },
    { name: "Public Safety Efficacy", tag: "Operational Safety", axis: "Safety Efficacy" }
  ];
  const VARIABLES = [
    { id: "V1", name: "AI Analytical Capability", value: "Detection power vs. equal treatment and anonymity",
      rule: { why: "Biometric identification has documented higher error rates for some demographic groups, so it scores lowest on equity and privacy but highest on safety capability.",
        evidence: "Buolamwini & Gebru (2018); Grother, Ngan & Hanaoka (2019, NIST IR 8280).",
        weight: "Biometric matching gets the largest penalties (equity -18, privacy -20) because errors fall on identifiable people. Its safety gain (+12) is the largest too, but contested.",
        concept: "Justice as fairness (Rawls); privacy as contextual integrity. [Confirm against IS 201 modules]",
        assumption: "Assumes lab error rates carry over to real city conditions." },
      options: [
        ["Passive Recording Only (No analytics)", [0, -2, 2, 6, -6], "Residents keep anonymity.", "Police lose analytic leads and faster response."],
        ["Basic Motion & Crowd Density Only (Non-biometric)", [10, 0, 2, 8, 0], "Residents (nobody is identified); crowd managers.", "Investigators who want suspects identified."],
        ["Object & Behavior Detection (Non-biometric)", [2, -4, -2, 0, 6], "Responders who get incident alerts.", "People whose behaviour is misread as suspicious."],
        ["Real-Time Facial Recognition & Biometric Matching", [-18, -10, -6, -20, 12], "Investigators tracking known suspects.", "Groups with higher false-match rates; everyone's anonymity in public."]] },
    { id: "V2", name: "Deployment Geography", value: "Coverage vs. freedom of movement and assembly",
      rule: { why: "Wider coverage extends monitoring into everyday and residential space, raising chilling effects while increasing detection coverage.",
        evidence: "Welsh & Farrington (2009) CCTV meta-analysis: effects are mixed and context-dependent.",
        weight: "Safety rises modestly with coverage (+6 citywide) while privacy falls more (-8), reflecting weak evidence of broad crime reduction.",
        concept: "Proportionality; utilitarian aggregate safety vs. individual liberty. [Confirm against IS 201 modules]",
        assumption: "Assumes diminishing safety returns from coverage; not modelled numerically." },
      options: [
        ["Targeted Hotspots Only (Court-approved zones)", [4, 3, 4, 6, -4], "Residents outside the zones; courts keep control.", "Victims in uncovered areas."],
        ["Major Transit & Commercial Corridors", [1, 0, -2, -2, 3], "Commuters and businesses on busy routes.", "People who use those corridors daily."],
        ["Ubiquitous Citywide Coverage (All streets, parks, residential zones)", [-2, -3, -6, -8, 6], "Police and emergency responders with full coverage.", "Residents near their homes; protest and assembly freedom."]] },
    { id: "V3", name: "Data Retention & Sharing", value: "Investigative history vs. data minimisation",
      rule: { why: "Longer retention and wider sharing increase breach, misuse and function-creep risk.",
        evidence: "Data minimisation and storage limitation: RA 10173 (Data Privacy Act of 2012); GDPR Art. 5.",
        weight: "Indefinite sharing carries the heaviest privacy penalty (-18) because harm grows with volume and number of holders.",
        concept: "Data minimisation; purpose limitation. [Confirm against IS 201 modules]",
        assumption: "Assumes breach risk grows with retention length; no breach-rate data is used." },
      options: [
        ["Edge-Only Processing, 24-Hour Purge", [4, 3, 3, 8, -4], "Residents: little data to breach.", "Investigators lose past footage."],
        ["Centralized 30-Day Storage (Warranted Police Access)", [0, 2, -2, -4, 1], "Investigators with warrants.", "Residents exposed to breach for 30 days."],
        ["Indefinite Retention & Inter-Agency Sharing", [-10, -8, -6, -18, 5], "Agencies with a full history.", "Residents: long-term profiling, breach and misuse risk."]] },
    { id: "V4", name: "Oversight & Governance", value: "Operational speed vs. democratic answerability",
      rule: { why: "Independent audits, warrants and appeals make operators answerable; internal-only discretion removes outside checks.",
        evidence: "GDPR Art. 5(2) accountability principle; RA 10173 accountability provisions.",
        weight: "Largest swing on accountability (-18 to +20) because governance is the main driver of that indicator.",
        concept: "Accountability and transparency; procedural justice. [Confirm against IS 201 modules]",
        assumption: "Assumes oversight rules are actually enforced." },
      options: [
        ["Internal Police Discretion Only", [-8, -18, 0, -8, 2], "Police agency (freedom to act).", "The public: no way to challenge misuse."],
        ["Independent Oversight Board Audits", [4, 10, 0, 3, 0], "The public, through audits.", "Police face delay and cost."],
        ["Public Transparency Portal, Warrant Rule & Citizen Appeal", [8, 20, 0, 6, -2], "Citizens: transparency, warrants, right to appeal.", "Police speed and secrecy; the city pays admin costs."]] },
    { id: "V5", name: "Compute & Power Infrastructure", value: "Model capability vs. sustainability",
      rule: { why: "Edge inference on low-power hardware with solar power uses less energy than centralised GPU datacenters.",
        evidence: "Strubell, Ganesh & McCallum (2019) on the energy cost of large-scale compute.",
        weight: "Sustainability swings -12 to +14 because infrastructure is the main driver of that indicator.",
        concept: "Sustainability; intergenerational justice. [Confirm against IS 201 modules]",
        assumption: "Assumes comparable accuracy at the edge; ignores hardware manufacturing footprint." },
      options: [
        ["Centralized Cloud GPU Datacenter", [0, -2, -12, -2, 2], "Analysts with the most powerful models.", "Environment; communities near datacenters."],
        ["Hybrid Cloud + Edge", [0, 0, 0, 0, 0], "A balance of cost and accuracy.", "Only partial energy savings."],
        ["Low-Power Edge NPUs + Solar Microgrid Nodes", [1, 0, 14, 4, -2], "Environment and future generations.", "Accuracy ceiling; higher upfront cost for the city."]] }
  ];
  // [test, delta, title, what it does, evidence, weight, concept, assumption]
  const INTERACTIONS = [
    [s => s[0] === 3 && s[1] === 2, [-8, 0, 0, -8, 0], "Citywide biometric matching",
      "Compounds bias and chilling effects when facial recognition runs everywhere.", "Buolamwini & Gebru (2018); Grother et al. (2019).", "-8 equity and -8 privacy: the same error rate hits far more people at scale.", "Justice as fairness; chilling effects.", "Assumes harm scales with the number of people scanned."],
    [s => s[3] === 2 && s[1] === 2, [0, 3, 0, 0, 0], "Strong oversight at city scale",
      "Public oversight matters more when coverage is broad, so accountability gets a bonus.", "GDPR Art. 5(2); RA 10173.", "+3 accountability: small, because the main effect is already in V4.", "Accountability and transparency.", "Assumes the transparency portal is used by the public."],
    [s => s[3] === 0 && s[0] === 3, [0, -6, 0, 0, 0], "Biometrics with no outside oversight",
      "Identification power with no external check is the riskiest accountability gap.", "GDPR Art. 5(2); Grother et al. (2019).", "-6 accountability on top of the V4 penalty.", "Procedural justice; power and answerability.", "Assumes internal review is not independent."],
    [s => s[2] === 2 && s[3] === 0, [0, 0, 0, -6, 0], "Indefinite sharing, internal-only oversight",
      "Data kept forever and shared widely, with nobody outside checking its use.", "GDPR Art. 5; RA 10173.", "-6 privacy: misuse is likelier when no one audits access.", "Data minimisation; purpose limitation.", "Assumes misuse risk rises when audits are absent."]
  ];
  const PRESETS = {
    "Balanced Rights-Respecting": [1, 1, 0, 2, 2],
    "Maximum Dragnet Surveillance": [3, 2, 2, 0, 0],
    "Minimal Edge-Only Pilot": [1, 0, 0, 1, 2]
  };
  const clamp = v => Math.max(0, Math.min(100, v));
  function compute(sel) {
    const total = Array(5).fill(BASELINE), trace = [];
    sel.forEach((o, i) => VARIABLES[i].options[o][1].forEach((d, k) => (total[k] += d)));
    INTERACTIONS.forEach(it => {
      if (it[0](sel)) { it[1].forEach((d, k) => (total[k] += d)); trace.push(it[2] + ": " + it[3]); }
    });
    return { scores: total.map(clamp), trace };
  }
  window.Engine = { INDICATORS, VARIABLES, INTERACTIONS, PRESETS, DEFAULT: [1, 2, 1, 2, 2], compute };
})();
