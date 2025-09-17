// Function to add schedule
function addSchedule() {
    const time = document.getElementById("scheduleTime").value;
    const subject = document.getElementById("scheduleSubject").value;
    const scheduleList = document.getElementById("scheduleList");

    if (time === "" || subject.trim() === "") {
        alert("Please enter both time and subject!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${time} - ${subject}`;

    // Add a remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className="delete-btn";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => scheduleList.removeChild(li);

    li.appendChild(removeBtn);
    scheduleList.appendChild(li);

    // clear inputs
    document.getElementById("scheduleTime").value = "";
    document.getElementById("scheduleSubject").value = "";
}
// Timer variables
let minutes = 25;
let seconds = 0;
let timer;
let isRunning = false;

// Start Pomodoro Timer
function startTimer() {
    if (isRunning) return; // prevent multiple starts
    isRunning = true;

    timer = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(timer);
                alert("Time's up! Take a short break 🎉");
                isRunning = false;
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }
        updateDisplay();
    }, 1000);
}

// Reset Timer
function resetTimer() {
    clearInterval(timer);
    minutes = 25;
    seconds = 0;
    isRunning = false;
    updateDisplay();
}

// Update Timer Display
function updateDisplay() {
    document.getElementById("timer").textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Initialize display when page loads
updateDisplay();


function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() !== "") {
        let li = document.createElement("li");
        li.innerHTML = `
            ${taskInput.value} 
            <button class="delete-btn" onclick="removeTask(this)">X</button>
        `;
        taskList.appendChild(li);
        taskInput.value = "";
    }
}

function removeTask(btn){
    btn.parentElement.remove();
}