document.addEventListener("DOMContentLoaded", () => {
  const snowLayer = document.getElementById("snow-layer");
  const sparkleLayer = document.getElementById("sparkle-layer");
  const treeBtn = document.getElementById("cute-tree");
  const bubble = document.getElementById("tree-bubble");
  const heartsLayer = document.getElementById("hearts-layer");

  const blushMessage = "Don't touch me! 🙈";
  const clickMessage = "Aiyooo! 🤭";

  let resetTimer = null;

  /* Disable Copy, Cut, Right-Click & Common Shortcuts */
  ["copy", "cut", "contextmenu", "dragstart", "selectstart"].forEach((evt) => {
    document.addEventListener(evt, (e) => e.preventDefault());
  });

  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ["c", "x", "u", "s", "a"].includes(key)) {
      e.preventDefault();
    }
  });

  /* 1. Generate Falling Snow */
  const snowflakeCount = window.innerWidth < 600 ? 32 : 52;
  for (let i = 0; i < snowflakeCount; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = Math.random() * 5 + 3;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${Math.random() * 7 + 6}s`;
    flake.style.animationDelay = `${Math.random() * 8}s`;
    flake.style.opacity = `${Math.random() * 0.55 + 0.3}`;
    snowLayer.appendChild(flake);
  }

  /* 2. Generate Twinkling Magical Sparkles */
  const sparkleCount = window.innerWidth < 600 ? 16 : 26;
  const sparkleSymbols = ["✦", "✧", "✨"];
  for (let i = 0; i < sparkleCount; i++) {
    const sp = document.createElement("span");
    sp.className = "sparkle";
    sp.textContent = sparkleSymbols[i % sparkleSymbols.length];
    sp.style.left = `${Math.random() * 96 + 2}vw`;
    sp.style.top = `${Math.random() * 92 + 2}vh`;
    sp.style.fontSize = `${Math.random() * 10 + 10}px`;
    sp.style.animationDuration = `${Math.random() * 2.5 + 1.8}s`;
    sp.style.animationDelay = `${Math.random() * 3}s`;
    sparkleLayer.appendChild(sp);
  }

  /* 3. Drop Pretty Custom SVG Hearts From Branches (Only on Touch/Click) */
  const heartColors = ["#ff85a2", "#ff5d8f", "#ffd6e0", "#f5c95e", "#ff9ebb"];

  function createPrettyHeartSVG(color, size) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 32 30");
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M16 27.2C14.7 26.1 3 16.9 3 9.4C3 5.2 6.3 2 10.3 2C12.7 2 14.9 3.2 16 5.1C17.1 3.2 19.3 2 21.7 2C25.7 2 29 5.2 29 9.4C29 16.9 17.3 26.1 16 27.2Z"
    );
    path.setAttribute("fill", color);
    path.setAttribute("stroke", "#fff8eb");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linejoin", "round");

    const shine = document.createElementNS(svgNS, "ellipse");
    shine.setAttribute("cx", "10.5");
    shine.setAttribute("cy", "8.2");
    shine.setAttribute("rx", "2.6");
    shine.setAttribute("ry", "1.6");
    shine.setAttribute("transform", "rotate(-30 10.5 8.2)");
    shine.setAttribute("fill", "#ffffff");
    shine.setAttribute("opacity", "0.75");

    svg.appendChild(path);
    svg.appendChild(shine);
    return svg;
  }

  function dropHeartsLikeFruits(count = 12) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const wrapper = document.createElement("span");
        wrapper.className = "pretty-heart";
        const color = heartColors[Math.floor(Math.random() * heartColors.length)];
        const size = Math.round(Math.random() * 12 + 20);
        wrapper.appendChild(createPrettyHeartSVG(color, size));

        const leftPercent = 28 + Math.random() * 44;
        const topPercent = 22 + Math.random() * 34;
        const swayX = (Math.random() - 0.5) * 48;
        const endX = (Math.random() - 0.5) * 60;
        const dropDist = 220 + Math.random() * 130;
        const endRot = (Math.random() - 0.5) * 55;
        const duration = 2.0 + Math.random() * 0.9;

        wrapper.style.left = `${leftPercent}%`;
        wrapper.style.top = `${topPercent}%`;
        wrapper.style.setProperty("--sway-x", `${swayX}px`);
        wrapper.style.setProperty("--end-x", `${endX}px`);
        wrapper.style.setProperty("--drop-dist", `${dropDist}px`);
        wrapper.style.setProperty("--end-rot", `${endRot}deg`);
        wrapper.style.setProperty("--fall-dur", `${duration}s`);

        heartsLayer.appendChild(wrapper);
        setTimeout(() => wrapper.remove(), duration * 1000 + 120);
      }, i * 70);
    }
  }

  function showBubble(text, pop = false) {
    bubble.textContent = text;
    bubble.classList.add("is-visible");
    if (pop) {
      bubble.classList.add("pop");
      setTimeout(() => bubble.classList.remove("pop"), 220);
    }
  }

  function hideBubble() {
    bubble.classList.remove("is-visible", "pop");
  }

  /* 4. Hover: Close Eyes With Pretty Hands & Show Blush Bubble */
  function startShyHover() {
    clearTimeout(resetTimer);
    if (!treeBtn.classList.contains("is-shaking")) {
      showBubble(blushMessage, true);
    }
  }

  function stopShyHover() {
    clearTimeout(resetTimer);
    if (!treeBtn.classList.contains("is-shaking")) {
      hideBubble();
    }
  }

  /* 5. Touch / Click: Shake, Say "Aiyooo! 🤭" & Drop Pretty Hearts */
  function triggerTouchDrop() {
    clearTimeout(resetTimer);
    treeBtn.classList.remove("is-shaking");
    void treeBtn.offsetWidth;
    treeBtn.classList.add("is-shaking");
    showBubble(clickMessage, true);

    dropHeartsLikeFruits(12);

    resetTimer = setTimeout(() => {
      treeBtn.classList.remove("is-shaking");
      if (treeBtn.matches(":hover")) {
        showBubble(blushMessage, false);
      } else {
        hideBubble();
      }
    }, 1150);
  }

  // Event Listeners
  treeBtn.addEventListener("mouseenter", startShyHover);
  treeBtn.addEventListener("mouseleave", stopShyHover);
  treeBtn.addEventListener("click", triggerTouchDrop);
  treeBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    triggerTouchDrop();
  }, { passive: false });
});