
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


export function winProbability(profile, scholarship) {
  if (!profile || !profile.category) {
    return { score: 0, label: "Unknown", color: "gray" };
  }


  let eligible = true;


  const openCats = ["General", "Women", "Defence", "Science", "Orphan/Martyrs"];
  const catMatch =
    scholarship.category === profile.category ||
    openCats.includes(scholarship.category) ||
    (scholarship.category === "SC/ST" && (profile.category === "SC" || profile.category === "ST"));
  if (!catMatch) eligible = false;


  const stateMatch =
    scholarship.state === "All India" || scholarship.state === profile.state;
  if (!stateMatch) eligible = false;


  const courseMatch =
    scholarship.course === "Any" || scholarship.course === profile.course;
  if (!courseMatch) eligible = false;


  const incomeOk =
    scholarship.income === 0 ||
    !profile.income ||
    profile.income <= scholarship.income;
  if (!incomeOk) eligible = false;


  const cgpaOk =
    scholarship.cgpa === 0 ||
    !profile.cgpa ||
    profile.cgpa >= scholarship.cgpa;
  if (!cgpaOk) eligible = false;

  if (!eligible) {
    return { score: 0, label: "Not Eligible", color: "red" };
  }

  let score = 0;


  if (scholarship.cgpa > 0 && profile.cgpa) {
    const excess = profile.cgpa - scholarship.cgpa;

    score += Math.min(30, Math.round((excess / 3.0) * 30));
  } else {

    score += 15;
  }


  if (scholarship.income > 0 && profile.income) {
    const ratio = 1 - profile.income / scholarship.income;
    score += Math.round(ratio * 20);
  } else {
    score += 10;
  }


  if (scholarship.category === profile.category) {
    score += 20;
  } else if (openCats.includes(scholarship.category)) {
    score += 10;
  }


  if (scholarship.state !== "All India" && scholarship.state === profile.state) {
    score += 5;
  }
  if (scholarship.course !== "Any" && scholarship.course === profile.course) {
    score += 5;
  }


  const tags = scholarship.tags || [];
  if (tags.includes("central")) {
    score -= 10;
  }
  if (tags.includes("private") || tags.includes("state")) {
    score += 5;
  }
  if (tags.includes("women") || tags.includes("disability") || tags.includes("orphan")) {
    score += 8;
  }


  const daysLeft = Math.ceil(
    (new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24)
  );
  if (daysLeft < 15) {
    score -= 5;
  } else if (daysLeft < 30) {
    score -= 2;
  }


  score = Math.max(5, Math.min(98, score));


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
