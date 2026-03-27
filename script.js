let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

/* ADD WORKOUT */
function addWorkout() {
  const exercise = document.getElementById("exercise").value;
  const reps = document.getElementById("reps").value;
  const weight = document.getElementById("weight").value;
  const restTime = document.getElementById("restTime").value;

  if (!exercise || !reps || !weight || !restTime) {
    alert("Fill all fields");
    return;
  }

  workouts.push({ exercise, reps, weight, restTime });
  save();
}

/* SAVE */
function save() {
  localStorage.setItem("workouts", JSON.stringify(workouts));
  displayWorkouts();
}

/* DISPLAY */
function displayWorkouts() {
  const list = document.getElementById("workoutList");
  list.innerHTML = "";

  workouts.forEach((w, i) => {
    const div = document.createElement("div");
    div.className = "workout";

    div.innerHTML = `
      <p><b>${w.exercise}</b> - ${w.reps} reps - ${w.weight}kg</p>

      <label>
        <input type="checkbox" onchange="startTimer(${i}, this)">
        Completed
      </label>

      <p id="timer-${i}"></p>

      <div class="progress-bar">
        <div id="progress-${i}" class="progress"></div>
      </div>

      <div class="buttons">
        <button class="duplicate-btn" onclick="duplicateWorkout(${i})">+</button>
        <button onclick="editWorkout(${i})">Edit</button>
        <button onclick="deleteWorkout(${i})">Delete</button>
      </div>
    `;

    list.appendChild(div);
  });
}

/* DUPLICATE */
function duplicateWorkout(i) {
  workouts.push({ ...workouts[i] });
  save();
}

/* DELETE */
function deleteWorkout(i) {
  workouts.splice(i, 1);
  save();
}

/* EDIT */
function editWorkout(i) {
  const w = workouts[i];

  const exercise = prompt("Exercise", w.exercise);
  const reps = prompt("Reps", w.reps);
  const weight = prompt("Weight", w.weight);

  workouts[i] = { ...w, exercise, reps, weight };
  save();
}

/* TIMER */
function startTimer(i, checkbox) {
  if (!checkbox.checked) return;

  let time = workouts[i].restTime;
  const display = document.getElementById(`timer-${i}`);
  const progress = document.getElementById(`progress-${i}`);
  const beep = document.getElementById("beep");

  const total = time;

  const interval = setInterval(() => {
    display.textContent = `Rest: ${time}s`;

    let percent = ((total - time) / total) * 100;
    progress.style.width = percent + "%";

    time--;

    if (time < 0) {
      clearInterval(interval);
      display.textContent = "Go again 💪";
      progress.style.width = "100%";
      beep.play();
    }
  }, 1000);
}

/* DARK MODE */
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
}

/* LOAD DARK MODE */
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark");
}

/* INIT */
displayWorkouts();