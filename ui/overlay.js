const panel = document.createElement("div");
panel.innerHTML = `
  <div>
    <h3>Smart Stats</h3>
    <p>Fluff Score: 32%</p>
  </div>
`;

panel.style.position = "fixed";
panel.style.right = "20px";
panel.style.top = "100px";
panel.style.zIndex = 9999;
document.body.appendChild(panel);
