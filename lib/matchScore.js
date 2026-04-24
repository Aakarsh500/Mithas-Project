/**
 * Basic match score (kept for backward compat).
 */
export function matchScore(profile, scholarship) {
  if (!profile || !profile.category) return 0;
  let score = 0;
  const openCats = ["General", "Women", "Defence", "Science", "Orphan/Martyrs"];
  const catMatch = scholarship.category === profile.category
    || openCats.includes(scholarship.category)
    || (scholarship.category === "SC/ST" && (profile.category === "SC" || profile.category === "ST"));
  if (catMatch) score += 30;
  if (scholarship.state === "All India" || scholarship.state === profile.state) score += 20;
  if (scholarship.course === "Any" || scholarship.course === profile.course) score += 15;
  if (scholarship.income === 0 || (profile.income && profile.income <= scholarship.income)) score += 20;
  if (scholarship.cgpa === 0 || (profile.cgpa && profile.cgpa >= scholarship.cgpa)) score += 15;
  return score;
}

/**
 * Advanced Win-Probability Scoring.
 *
 * Factors:
 *   1. Eligibility pass/fail gates (hard requirements)
 *   2. Academic overperformance  (CGPA headroom above minimum)
 *   3. Income headroom           (how far below the income ceiling)
 *   4. Category advantage        (exact match vs "General" open)
 *   5. Competition estimate      (central/popular tags → high competition)
 *   6. Deadline proximity        (approaching deadlines = less preparation time)
 *
 * Returns { score: 0-100, label, color }
 */
export function winProbability(profile, scholarship) {
  if (!profile || !profile.category) {
    return { score: 0, label: "Unknown", color: "gray" };
  }

  // ── 1. Hard eligibility gates ────────────────────────────
  let eligible = true;

  // Category gate
  const openCats = ["General", "Women", "Defence", "Science", "Orphan/Martyrs"];
  const catMatch =
    scholarship.category === profile.category ||
    openCats.includes(scholarship.category) ||
    (scholarship.category === "SC/ST" && (profile.category === "SC" || profile.category === "ST"));
  if (!catMatch) eligible = false;

  // State gate
  const stateMatch =
    scholarship.state === "All India" || scholarship.state === profile.state;
  if (!stateMatch) eligible = false;

  // Course gate
  const courseMatch =
    scholarship.course === "Any" || scholarship.course === profile.course;
  if (!courseMatch) eligible = false;

  // Income gate
  const incomeOk =
    scholarship.income === 0 ||
    !profile.income ||
    profile.income <= scholarship.income;
  if (!incomeOk) eligible = false;

  // CGPA gate
  const cgpaOk =
    scholarship.cgpa === 0 ||
    !profile.cgpa ||
    profile.cgpa >= scholarship.cgpa;
  if (!cgpaOk) eligible = false;

  if (!eligible) {
    return { score: 0, label: "Not Eligible", color: "red" };
  }

  let score = 0;

  // ── 2. Academic overperformance (0-30 pts) ───────────────
  if (scholarship.cgpa > 0 && profile.cgpa) {
    const excess = profile.cgpa - scholarship.cgpa;
    // Max bonus at +3.0 CGPA above requirement
    score += Math.min(30, Math.round((excess / 3.0) * 30));
  } else {
    // No CGPA requirement → everyone is equal → 15 pts baseline
    score += 15;
  }

  // ── 3. Income headroom (0-20 pts) ────────────────────────
  if (scholarship.income > 0 && profile.income) {
    const ratio = 1 - profile.income / scholarship.income;
    score += Math.round(ratio * 20);
  } else {
    score += 10; // No income requirement
  }

  // ── 4. Category advantage (0-20 pts) ─────────────────────
  if (scholarship.category === profile.category) {
    score += 20; // Exact category match → full points
  } else if (openCats.includes(scholarship.category)) {
    score += 10; // Open to all → moderate
  }

  // ── 5. State/course specificity (0-10 pts) ──────────────
  if (scholarship.state !== "All India" && scholarship.state === profile.state) {
    score += 5; // State-specific → less competition
  }
  if (scholarship.course !== "Any" && scholarship.course === profile.course) {
    score += 5; // Course-specific → fewer applicants
  }

  // ── 6. Competition estimate (−15 to +10 pts) ────────────
  const tags = scholarship.tags || [];
  if (tags.includes("central")) {
    score -= 10; // Very high competition
  }
  if (tags.includes("private") || tags.includes("state")) {
    score += 5; // Lower competition
  }
  if (tags.includes("women") || tags.includes("disability") || tags.includes("orphan")) {
    score += 8; // Niche → fewer applicants
  }

  // ── 7. Deadline proximity (−5 to 0 pts) ─────────────────
  const daysLeft = Math.ceil(
    (new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24)
  );
  if (daysLeft < 15) {
    score -= 5; // Very tight
  } else if (daysLeft < 30) {
    score -= 2;
  }

  // Clamp to 5-98 (never 0 if eligible, never 100)
  score = Math.max(5, Math.min(98, score));

  // ── Label ────────────────────────────────────────────────
  let label, color;
  if (score >= 70) {
    label = "High Chance";
    color = "green";
  } else if (score >= 40) {
    label = "Medium Chance";
    color = "yellow";
  } else {
    label = "Low Chance";
    color = "red";
  }

  return { score, label, color };
}
