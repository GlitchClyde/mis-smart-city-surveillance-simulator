// Deterministic 5-layer scoring engine (skeleton)
// Same inputs must always produce the same outputs.

const LAYERS = 5;

function scoreLayer(layerNumber, activeRules) {
  // TODO: apply verified weights from rules.json
  return 0;
}

function computeScore(activeRules) {
  const layerScores = [];
  for (let i = 1; i <= LAYERS; i++) {
    layerScores.push(scoreLayer(i, activeRules));
  }
  return { layerScores, total: layerScores.reduce((a, b) => a + b, 0) };
}

// Export for use in the web pages
window.computeScore = computeScore;
