const creatureName = document.getElementById("creatureName");
const message = document.getElementById("message");

// Save the creature to localStorage.
function saveCreature() {
    if (creatureName.value === "") {
        message.textContent = "Please enter a creature name.";
        return;
    }

    let creature = {
        name: creatureName.value,
        powerLevel: 10
    };

    localStorage.setItem("creature", JSON.stringify(creature));
    message.textContent = "Creature saved.";
}

// Load the saved creature.
function loadCreature() {
    let savedCreature = localStorage.getItem("creature");

    if (savedCreature === null) {
        message.textContent = "No saved creature.";
        return;
    }

    let creature = JSON.parse(savedCreature);

    creatureName.value = creature.name;
    message.textContent = "Creature loaded. Power level: " + creature.powerLevel;
}

// Clear the creature from storage and the input.
function clearCreature() {
    localStorage.removeItem("creature");
    creatureName.value = "";
    message.textContent = "Creature cleared.";
}

document.getElementById("saveButton").addEventListener("click", saveCreature);
document.getElementById("loadButton").addEventListener("click", loadCreature);
document.getElementById("clearButton").addEventListener("click", clearCreature);

// Restore the saved creature when the page loads.
loadCreature();
