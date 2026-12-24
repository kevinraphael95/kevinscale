// KevinScale — calcul des scores (à charger après questions.js)

// ── Calcul des scores ────────────────────────────────────
// BAREME[ta réponse][réponse de Kévin]
// 0 = à fond oui … 4 = pas du tout. Camps opposés = 0.
const BAREME = [
  [100,  75,   50,   0,   0],
  [ 75, 100,  50,   0,   0],
  [  0,  50, 100,  50,   0],
  [  0,   0,  50, 100,  75],
  [  0,   0,   50,  75, 100],
];

function computeScores(questions, answers) {
  const final = {};
  AXES.forEach(a => {
    const points = questions
      .filter(q => q.axis === a.id && answers[q.id] !== undefined)
      .map(q => BAREME[answers[q.id]][q.kevinAnswer]);
    const sum = points.reduce((s, p) => s + p, 0);
    final[a.id] = points.length ? Math.round(sum / points.length) : 0;
  });
  return final;
}
