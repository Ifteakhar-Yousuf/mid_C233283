const form = document.getElementById("activity-form");
const nameInput = document.getElementById("activity-name");
const dateInput = document.getElementById("activity-date");
const timeInput = document.getElementById("activity-time");
const descInput = document.getElementById("activity-description");
const listContainer = document.getElementById("activity-list");
const feedbackMessage = document.getElementById("feedback-message");

let activities = JSON.parse(localStorage.getItem("activities")) || [];
 function renderActivities() {
  listContainer.innerHTML = "";

  if (activities.length === 0) {
    listContainer.innerHTML = `<p class="text-gray-600 col-span-full text-center">No activities added yet.</p>`;
    return;
  }

  activities.forEach((activity, index) => {
    const card = document.createElement("div");
    card.className = `activity-card bg-white p-4 rounded-lg shadow-md border-l-4 ${
      activity.completed ? "border-gray-400" : "border-green-600"
    }`;

    card.innerHTML = `
      <h4 class="text-xl font-semibold mb-2 ${activity.completed ? "completed" : ""}">${activity.name}</h4>
      <p class="text-sm text-gray-600 mb-1"><strong>Date:</strong> ${activity.date}</p>
      <p class="text-sm text-gray-600 mb-1"><strong>Time:</strong> ${activity.time}</p>
      <p class="text-gray-700 mb-3 ${activity.completed ? "completed" : ""}">${activity.description}</p>
      <div class="flex justify-between">
        <button class="delete-btn bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Delete</button>
        <button class="complete-btn bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
          ${activity.completed ? "Undo" : "Completed"}
        </button>
      </div>
    `;

    
    card.querySelector(".delete-btn").addEventListener("click", () => deleteActivity(index));

    
    card.querySelector(".complete-btn").addEventListener("click", () => toggleComplete(index));

    listContainer.appendChild(card);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newActivity = {
    name: nameInput.value.trim(),
    date: dateInput.value,
    time: timeInput.value,
    description: descInput.value.trim(),
    completed: false,
  };

  activities.push(newActivity);
  localStorage.setItem("activities", JSON.stringify(activities));

  renderActivities();
  showMessage("Activity added successfully!");

  form.reset();
});


function deleteActivity(index) {
  activities.splice(index, 1);
  localStorage.setItem("activities", JSON.stringify(activities));
  renderActivities();
  showMessage("🗑️ Activity deleted!");
}
function toggleComplete(index) {
    activities[index].completed = !activities[index].completed
    localStorage.setItem("activities",JSON.stringify(activities));
    renderActivities();
}
function showMessage(msg){
    feedbackMessage.textContent = msg;
    feedbackMessage.classList.remove("hidden");
    setTimeout(() => {
    feedbackMessage.classList.add("hidden");}, 2000);

}