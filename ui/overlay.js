function createOverlay(results) {
  const sponsorCount = results.filter((r) => r.isSponsor).length;
  const avgDensity = results.reduce((sum, r) => sum + r.density, 0) / results.length;
  const fluffScore = Math.round((1 - avgDensity) * 100);

  const panel = document.createElement("div");
  panel.id = "yt-skip-overlay";
  panel.innerHTML = `
    <h3>Smart Stats</h3>
    <p>Segments: ${results.length}</p>
    <p>Sponsor segments: ${sponsorCount}</p>
    <p>Fluff Score: ${fluffScore}%</p>
  `;

  document.body.appendChild(panel);
}
