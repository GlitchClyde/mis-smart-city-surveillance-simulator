// Monte Carlo uncertainty estimation (skeleton)

function runMonteCarlo(activeRules, runs = 1000) {
  // TODO: perturb weights within their uncertainty ranges,
  // call computeScore() each run, and return mean and spread.
  return { runs, mean: 0, low: 0, high: 0 };
}

window.runMonteCarlo = runMonteCarlo;
