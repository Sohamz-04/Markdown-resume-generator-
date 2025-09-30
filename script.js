// Load habits from localStorage
document.addEventListener("DOMContentLoaded", loadHabits);

function addHabit() {
  const input = document.getElementById("habitInput");
  const habitText = input.value.trim();
  if (habitText === "") return;

  const habits = getHabits();
  habits.push({ text: habitText, completed: false });
  saveHabits(habits);

  input.value = "";
  renderHabits();
}

function toggleHabit(index) {
  const habits = getHabits();
  habits[index].completed = !habits[index].completed;
  saveHabits(habits);
  renderHabits();
}

function clearHabits() {
  localStorage.removeItem("habits");
  renderHabits();
}

function renderHabits() {
  const habitList = document.getElementById("habitList");
  habitList.innerHTML = "";

  const habits = getHabits();
  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    if (habit.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = habit.text;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = habit.completed;
    checkbox.onchange = () => toggleHabit(index);

    li.appendChild(span);
    li.appendChild(checkbox);
    habitList.appendChild(li);
  });
}

function getHabits() {
  return JSON.parse(localStorage.getItem("habits")) || [];
}

function saveHabits(habits) {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function loadHabits() {
  renderHabits();
}
