const form = document.getElementById("fitness-form");
const activityList = document.getElementById("activity-list");
const totalActivities = document.getElementById("total-activities");
const totalCalories = document.getElementById("total-calories");

let activities = JSON.parse(localStorage.getItem("activities")) || [];

function updateUI() {
    activityList.innerHTML = "";
    let totalCal = 0;

    activities.forEach((act, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${act.name}</strong><br>
            Duration: ${act.duration} min | Calories: ${act.calories}
            <button onclick="deleteActivity(${index})" style="float:right;">❌</button>
        `;
        activityList.appendChild(li);
        totalCal += act.calories;
    });

    totalActivities.innerText = activities.length;
    totalCalories.innerText = totalCal;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("activity").value;
    const duration = document.getElementById("duration").value;
    const calories = document.getElementById("calories").value;

    activities.push({
        name,
        duration,
        calories: Number(calories)
    });

    localStorage.setItem("activities", JSON.stringify(activities));

    form.reset();
    updateUI();
});

function deleteActivity(index) {
    activities.splice(index, 1);
    localStorage.setItem("activities", JSON.stringify(activities));
    updateUI();
}

// Load on start
updateUI();