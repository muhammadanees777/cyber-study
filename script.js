const content = document.getElementById("content");
const title = document.getElementById("title");

let state = "days";
let selectedDay = null;
let selectedTopic = null;

// Show Days
function showDays() {
  state = "days";
  title.innerText = "Study Plan";
  content.innerHTML = "";

  for (let i = 1; i <= 30; i++) {
    let card = createCard("Day " + i, () => {
      selectedDay = i;
      showTopics();
    });
    content.appendChild(card);
  }
}

// Show Topics
function showTopics() {
  state = "topics";
  title.innerText = "Day " + selectedDay;
  content.innerHTML = "";

  let topics = ["Basics", "Tools", "Attacks", "Defense"];

  topics.forEach(topic => {
    let card = createCard(topic, () => {
      selectedTopic = topic;
      showNotes();
    });
    content.appendChild(card);
  });
}

// Show Notes
function showNotes() {
  state = "notes";
  title.innerText = `Day ${selectedDay} - ${selectedTopic}`;

  content.innerHTML = `
    <textarea id="notesBox" placeholder="Write your notes here..."></textarea>
    <br><br>
    <button onclick="saveNotes()">Save</button>
    <button onclick="goBack()">Back</button>
  `;

  let saved = localStorage.getItem(`${selectedDay}-${selectedTopic}`);
  if(saved) {
    document.getElementById("notesBox").value = saved;
  }
}

// Save Notes
function saveNotes() {
  let text = document.getElementById("notesBox").value;
  localStorage.setItem(`${selectedDay}-${selectedTopic}`, text);
  alert("Saved!");
}

// Back Navigation
function goBack() {
  if(state === "notes") showTopics();
  else if(state === "topics") showDays();
}

// Card Creator
function createCard(text, action) {
  let div = document.createElement("div");
  div.className = "card";
  div.innerText = text;
  div.onclick = action;
  return div;
}

// Start
showDays();