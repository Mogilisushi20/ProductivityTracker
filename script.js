// Load stored data from localStorage
let data = JSON.parse(localStorage.getItem("habitData")) || [];

// Save daily input
function saveData() {
  let today = new Date().toLocaleDateString();
  let study = parseFloat(document.getElementById("study").value) || 0;
  let coding = parseFloat(document.getElementById("coding").value) || 0;
  let exercise = parseFloat(document.getElementById("exercise").value) || 0;

  // Prevent duplicate entry for same day
  let existing = data.find(d => d.date === today);
  if (existing) {
    existing.study = study;
    existing.coding = coding;
    existing.exercise = exercise;
  } else {
    data.push({ date: today, study, coding, exercise });
  }

  localStorage.setItem("habitData", JSON.stringify(data));
  updateChart();
  updateProgressBars();
  alert("Data saved successfully!");
}

// Chart.js setup
let chartInstance;
function updateChart() {
  let labels = data.map(d => d.date);
  let studyData = data.map(d => d.study);
  let codingData = data.map(d => d.coding);
  let exerciseData = data.map(d => d.exercise);

  let ctx = document.getElementById("progressChart").getContext("2d");

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        { label: "Study Hours", data: studyData, borderColor: "blue", backgroundColor: "rgba(54,162,235,0.2)", fill: true },
        { label: "Coding Hours", data: codingData, borderColor: "red", backgroundColor: "rgba(255,99,132,0.2)", fill: true },
        { label: "Exercise (mins)", data: exerciseData, borderColor: "green", backgroundColor: "rgba(75,192,192,0.2)", fill: true }
      ]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } }
    }
  });
}

// Weekly Goals Progress
function updateProgressBars() {
  let last7Days = data.slice(-7); // get last 7 entries
  let studyTotal = last7Days.reduce((sum, d) => sum + parseFloat(d.study), 0);
  let codingTotal = last7Days.reduce((sum, d) => sum + parseFloat(d.coding), 0);
  let exerciseTotal = last7Days.reduce((sum, d) => sum + parseFloat(d.exercise), 0);

  let goalStudy = parseFloat(localStorage.getItem("goalStudy")) || 20;
  let goalCoding = parseFloat(localStorage.getItem("goalCoding")) || 10;
  let goalExercise = parseFloat(localStorage.getItem("goalExercise")) || 150;

  document.getElementById("studyBar").style.width = Math.min((studyTotal/goalStudy)*100,100) + "%";
  document.getElementById("studyBar").innerText = `${studyTotal}/${goalStudy}`;

  document.getElementById("codingBar").style.width = Math.min((codingTotal/goalCoding)*100,100) + "%";
  document.getElementById("codingBar").innerText = `${codingTotal}/${goalCoding}`;

  document.getElementById("exerciseBar").style.width = Math.min((exerciseTotal/goalExercise)*100,100) + "%";
  document.getElementById("exerciseBar").innerText = `${exerciseTotal}/${goalExercise}`;
}

function updateGoals() {
  let goalStudy = document.getElementById("goalStudy").value;
  let goalCoding = document.getElementById("goalCoding").value;
  let goalExercise = document.getElementById("goalExercise").value;

  localStorage.setItem("goalStudy", goalStudy);
  localStorage.setItem("goalCoding", goalCoding);
  localStorage.setItem("goalExercise", goalExercise);

  updateProgressBars();
  alert("Goals updated!");
}

// Initialize
window.onload = function() {
  // Load saved goals
  document.getElementById("goalStudy").value = localStorage.getItem("goalStudy") || 20;
  document.getElementById("goalCoding").value = localStorage.getItem("goalCoding") || 10;
  document.getElementById("goalExercise").value = localStorage.getItem("goalExercise") || 150;

  updateChart();
  updateProgressBars();
}
