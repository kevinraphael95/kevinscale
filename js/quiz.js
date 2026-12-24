// KevinScale — déroulement du quiz (après questions.js et calcul.js)

(function () {
  "use strict";

  const ANSWER_OPTS = [
    { text: "Absolument d'accord",  cls: "agree-2"    },
    { text: "Plutôt d'accord",      cls: "agree-1"    },
    { text: "Neutre ou hésitant",   cls: "neutral"    },
    { text: "Plutôt pas d'accord",  cls: "disagree-1" },
    { text: "Pas du tout d'accord", cls: "disagree-2" },
  ];

  let state = { current: 0, answers: {}, shuffled: [] };
  let locked = false; // évite de sauter une question en double-cliquant

  // ── Mode Kévin ───────────────────────────────────────────
  let kevinMode = localStorage.getItem("ks_kevin_mode") === "1";

  // Vert = proche (75-100), jaune = moyen (50), rouge = opposé (0)
  function couleurKevin(pct) {
    if (pct >= 75) return "#2e7d32";
    if (pct >= 50) return "#f9a825";
    return "#c62828";
  }

  // ── Mélange entrelacé par axe ────────────────────────────
  function shuffle(arr) {
    const byAxis = {};
    arr.forEach(q => {
      if (!byAxis[q.axis]) byAxis[q.axis] = [];
      byAxis[q.axis].push(q);
    });
    Object.values(byAxis).forEach(g => {
      for (let i = g.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [g[i], g[j]] = [g[j], g[i]];
      }
    });
    const keys = Object.keys(byAxis);
    const result = [];
    let round = 0;
    while (result.length < arr.length) {
      keys.forEach(k => { if (byAxis[k][round]) result.push(byAxis[k][round]); });
      round++;
    }
    return result;
  }

  // ── Filtrage selon le mode ───────────────────────────────
  function getQuestions() {
    const mode = sessionStorage.getItem("ks_mode") || "short";
    const shuffled = shuffle([...QUESTIONS]);
    if (mode === "short") {
      const perAxis = Math.ceil(30 / AXES.length);
      const byAxis = {};
      shuffled.forEach(q => {
        if (!byAxis[q.axis]) byAxis[q.axis] = [];
        if (byAxis[q.axis].length < perAxis) byAxis[q.axis].push(q);
      });
      return Object.values(byAxis).flat();
    }
    return shuffled;
  }

  // ── Rendu question ───────────────────────────────────────
  function render(index) {
    const q = state.shuffled[index];
    if (!q) return;

    const total = state.shuffled.length;
    const pct = Math.round((index / total) * 100);

    document.getElementById("q-text").textContent = q.text;
    document.getElementById("q-progress-label").textContent = `Question ${index + 1} sur ${total}`;
    document.getElementById("q-progress-pct").textContent = pct + "%";
    document.getElementById("progress-fill").style.width = pct + "%";

    const list = document.getElementById("answer-list");
    list.innerHTML = "";

    ANSWER_OPTS.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "ans-btn " + opt.cls;
      btn.textContent = opt.text;
      if (kevinMode) {
        const score = BAREME[i][q.kevinAnswer];
        btn.textContent += ` — ${score} %`;
        if (i === q.kevinAnswer) btn.textContent += " (Kévin)";
        btn.style.background = couleurKevin(score);
        if (score === 50) btn.style.color = "#111";
      }
      if (state.answers[q.id] === i) btn.classList.add("selected");
      btn.addEventListener("click", () => select(q.id, i));
      list.appendChild(btn);
    });

    const backBtn = document.createElement("button");
    backBtn.className = "ans-btn back-btn";
    backBtn.textContent = "← Précédent";
    if (index === 0) {
      backBtn.disabled = true;
      backBtn.style.opacity = ".35";
      backBtn.style.cursor = "not-allowed";
    }
    backBtn.addEventListener("click", () => {
      if (locked || state.current === 0) return;
      state.current--;
      sessionStorage.setItem("ks_current", state.current);
      render(state.current);
    });
    list.appendChild(backBtn);

    document.getElementById("btn-kevin").textContent = "Mode Kévin : " + (kevinMode ? "oui" : "non");
  }

  // ── Avancer ──────────────────────────────────────────────
  function advance() {
    locked = false;
    if (state.current >= state.shuffled.length - 1) {
      sessionStorage.setItem("ks_scores", JSON.stringify(computeScores(state.shuffled, state.answers)));
      sessionStorage.setItem("ks_spectre", JSON.stringify(computeSpectre(state.shuffled, state.answers)));
      window.location.href = "results.html";
    } else {
      state.current++;
      sessionStorage.setItem("ks_current", state.current);
      render(state.current);
    }
  }

  function select(qId, val) {
    if (locked) return;
    locked = true;
    state.answers[qId] = val;
    sessionStorage.setItem("ks_answers", JSON.stringify(state.answers));
    document.querySelectorAll(".ans-btn:not(.back-btn)").forEach((b, i) => {
      b.classList.toggle("selected", i === val);
    });
    setTimeout(advance, 300);
  }

  document.getElementById("btn-kevin").addEventListener("click", () => {
    if (locked) return;
    kevinMode = !kevinMode;
    localStorage.setItem("ks_kevin_mode", kevinMode ? "1" : "0");
    render(state.current);
  });

  // ── Init ─────────────────────────────────────────────────
  const savedShuffled = sessionStorage.getItem("ks_shuffled");
  const savedAnswers  = sessionStorage.getItem("ks_answers");
  const savedCurrent  = sessionStorage.getItem("ks_current");

  if (savedShuffled) {
    const ids = JSON.parse(savedShuffled);
    const qMap = {};
    QUESTIONS.forEach(q => qMap[q.id] = q);
    state.shuffled = ids.map(id => qMap[id]).filter(Boolean);
  } else {
    state.shuffled = getQuestions();
    sessionStorage.setItem("ks_shuffled", JSON.stringify(state.shuffled.map(q => q.id)));
  }

  if (savedAnswers) state.answers = JSON.parse(savedAnswers);
  if (savedCurrent) state.current = parseInt(savedCurrent, 10) || 0;

  render(state.current);
})();
