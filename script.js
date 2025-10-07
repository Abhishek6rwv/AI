// ============================
// 1. NAVIGATION & SECTION CONTROL
// ============================
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    const target = document.getElementById(sectionId);
    if (target) target.style.display = 'block';

    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-target="${sectionId}"]`);
    if (navItem) navItem.classList.add('active');
}

window.addEventListener("DOMContentLoaded", () => {
    showSection('dashboard');

    document.querySelectorAll('.nav-item').forEach(navItem => {
        navItem.addEventListener('click', () => {
            const target = navItem.getAttribute('data-target');
            showSection(target);
        });
    });
});

// ============================
// 2. DASHBOARD FEATURES
// ============================

// Water Intake
function addWater() {
    const waterAmount = document.getElementById('water-amount');
    const waterBar = document.getElementById('water-bar-inner');
    if (!waterAmount || !waterBar) return;

    let current = parseInt(waterAmount.textContent) || 0;
    if (current < 2000) current += 200;

    waterAmount.textContent = current;
    waterBar.style.width = `${Math.min(current / 2000 * 100, 100)}%`;
}

// Sleep Tracker
function logSleep() {
    const input = document.getElementById('sleep-input');
    const display = document.getElementById('sleep-hours');
    if (!input || !display) return;

    display.textContent = input.value || '0';
}

// Motivation Quotes
const quotes = [
    "Great things never come from comfort zones.",
    "Don’t stop when you’re tired. Stop when you’re done.",
    "The body achieves what the mind believes.",
    "Push yourself, because no one else is going to do it for you."
];
function newQuote() {
    const quoteText = document.getElementById('quote-text');
    if (!quoteText) return;
    quoteText.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}

// HIIT Generator
const hiitList = [
    "20s High knees + 30s Rest × 5",
    "15 Push-ups + 10 Jump squats × 3",
    "40s Burpees + 30s Mountain Climbers × 4"
];
function genHIIT() {
    const hiit = document.getElementById('hiit-workout');
    if (!hiit) return;
    hiit.textContent = hiitList[Math.floor(Math.random() * hiitList.length)];
}

// Nutrition Tips
const nutriTips = [
    "Eat colorful veggies for max nutrients!",
    "Stay hydrated – water is vital for recovery.",
    "Add lean protein to every meal.",
    "Choose whole grains for lasting energy."
];
function newTip() {
    const tipEl = document.getElementById('nutri-tip');
    if (!tipEl) return;
    tipEl.textContent = nutriTips[Math.floor(Math.random() * nutriTips.length)];
}

// ============================
// 3. WORKOUT EXERCISES CONFIG
// ============================
const exercises = [
  { id: "chest", name: "Push-ups" },
  { id: "shoulder", name: "Front Raises" },
  { id: "biceps", name: "Bicep Curls" },
  { id: "triceps", name: "Triceps Dips" },
  { id: "back", name: "Bent Over Rows" },
  { id: "legs", name: "Squats" },
  { id: "abs", name: "Crunches" },
  { id: "cardio", name: "Jump Rope" },
  { id: "fullbody", name: "Burpees" },
  { id: "yoga", name: "Sun Salutation" },
];

const container = document.getElementById("workout-container");

// Show selected workout
function showWorkout(id) {
    document.querySelectorAll(".workout-subsection").forEach(sec => sec.style.display = "none");
    const el = document.getElementById(id);
    if (el) el.style.display = "block";
}

// Fetch AI-generated exercise details safely
async function fetchExerciseDetails(exerciseName) {
    const prompt = `
        Provide a short exercise guide for ${exerciseName} including:
        1. Steps
        2. Reps and Sets
        3. Tips
        4. A short YouTube video URL demo
        Respond ONLY in valid JSON format:
        { "steps": "...", "reps": "...", "tips": "...", "video": "..." }
    `;
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer YOUR_API_KEY" // <-- Replace with your OpenAI API key
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                messages: [{ role: "user", content: prompt }],
                temperature: 0.7
            })
        });

        if (!response.ok) throw new Error(`API Error ${response.status}`);

        const data = await response.json();
        const content = JSON.parse(data.choices?.[0]?.message?.content || '{}');
        return content;
    } catch (err) {
        console.error("Error fetching exercise details:", err);
        return null;
    }
}

// Generate workout sections dynamically
async function generateWorkouts() {
    if (!container) return;
    for (const ex of exercises) {
        const details = await fetchExerciseDetails(ex.name);

        const section = document.createElement("div");
        section.id = ex.id;
        section.className = "workout-subsection";
        section.style.display = "none";

        if (details) {
            section.innerHTML = `
                <h3>${ex.name}</h3>
                <iframe width="350" height="200" src="${details.video}" title="${ex.name} Demo" frameborder="0" allowfullscreen></iframe>
                <p><b>Steps:</b> ${details.steps}</p>
                <p><b>Reps & Sets:</b> ${details.reps}</p>
                <p><b>Tips:</b> ${details.tips}</p>
            `;
        } else {
            section.innerHTML = `
                <h3>${ex.name}</h3>
                <p>AI details not available. Please try again later.</p>
            `;
        }

        container.appendChild(section);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    generateWorkouts();
});

// ============================
// 4. CALCULATORS
// ============================
function calculateBMI() {
    const heightCm = parseFloat(document.getElementById('bmi-height')?.value);
    const weightKg = parseFloat(document.getElementById('bmi-weight')?.value);
    if (!heightCm || !weightKg) return alert('Please enter valid height and weight.');
    const bmi = weightKg / ((heightCm/100) ** 2);
    let cat = bmi < 18.5 ? 'Underweight' : bmi < 24.9 ? 'Normal' : bmi < 29.9 ? 'Overweight' : 'Obese';
    const bmiResult = document.getElementById('bmi-result');
    if (bmiResult) bmiResult.textContent = `Your BMI is ${bmi.toFixed(2)} (${cat})`;
}

function calculateStepsCalories() {
    const steps = parseFloat(document.getElementById('steps-count')?.value);
    const weight = parseFloat(document.getElementById('steps-weight')?.value);
    if (!steps || !weight) return alert('Enter both steps and weight');
    const calories = (steps * weight * 0.00057).toFixed(2);
    const result = document.getElementById('steps-calories-result');
    if (result) result.textContent = `Burned approx. ${calories} kcal`;
}

function calculateBMR() {
    const age = parseInt(document.getElementById('bmr-age')?.value);
    const height = parseFloat(document.getElementById('bmr-height')?.value);
    const weight = parseFloat(document.getElementById('bmr-weight')?.value);
    const gender = document.getElementById('bmr-gender')?.value;
    if (!age || !height || !weight) return alert('Enter valid age, height, weight');
    let bmr = gender === 'male'
        ? 88.362 + (13.397*weight) + (4.799*height) - (5.677*age)
        : 447.593 + (9.247*weight) + (3.098*height) - (4.330*age);
    const res = document.getElementById('bmr-result');
    if (res) res.textContent = `Your BMR is ${bmr.toFixed(0)} kcal/day`;
}

function calculateCalories() {
    const activity = parseFloat(document.getElementById('activity-level')?.value);
    const bmrText = document.getElementById('bmr-result')?.textContent;
    if (!bmrText) return alert('Calculate BMR first');
    const bmrMatch = bmrText.match(/(\d+)/);
    if (!bmrMatch) return alert('BMR value not found');
    const calories = parseInt(bmrMatch[1],10) * activity;
    const res = document.getElementById('calorie-result');
    if (res) res.textContent = `Daily calorie needs: ${Math.round(calories)} kcal`;
}

// ============================
// 5. PROGRESS & ROUTINES
// ============================
function setProgress(percent) {
    const circle = document.querySelector('#progress-circle circle:nth-child(2)');
    if (!circle) return;
    const radius = circle.r.baseVal.value;
    const circumference = 2*Math.PI*radius;
    const offset = circumference - (percent/100)*circumference;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = offset;
    const text = document.querySelector('#progress-circle .progress-text');
    if (text) text.textContent = `${percent}%`;
}

setProgress(60);

// Daily routines
const routines = {
    0: [ // Sunday
        "🕖 8:00 AM: Late wake up & hydrate",
        "🧘 8:30 AM: Gentle yoga/stretch",
        "🍳 9:00 AM: Big healthy breakfast",
        "📖 10:00 AM: Reading/family time",
        "🚶 5:00 PM: Evening walk",
        "🍴 7:30 PM: Light dinner",
        "🛌 10:30 PM: Early to bed",
    ],
    1: [ // Monday
        "🕖 7:00 AM: Wake up & hydrate",
        "🏃 7:30 AM: 20-min jog",
        "🍽️ 8:30 AM: Oats, fruit, nuts",
        "🖥️ 9:00 AM: Work/Study",
        "💪 6:00 PM: Gym (Upper body)",
        "🥗 7:30 PM: Protein, veggies, rice",
        "🛌 11:00 PM: Bedtime",
    ],
    2: [ // Tuesday
        "🕖 7:10 AM: Wake up & stretch",
        "🚲 7:40 AM: Cycling 30-min",
        "🍳 8:30 AM: Eggs & toast",
        "👩‍💻 9:00 AM: Work/Project",
        "🏋️ 6:00 PM: Gym (Legs/abs)",
        "🥙 7:30 PM: Lentils, salad, roti",
        "🛌 10:30 PM: Relax & sleep",
    ],
    3: [ // Wednesday
        "🕖 7:00 AM: Early rise & hydrate",
        "🏃 7:30 AM: Fast walk 25-min",
        "🥣 8:30 AM: Muesli & yogurt",
        "🖥️ 9:00 AM: Work/Classes",
        "🥊 6:00 PM: HIIT/circuit",
        "🍛 7:30 PM: Brown rice, dal, veggies",
        "🛌 10:45 PM: Early lights out",
    ],
    4: [ // Thursday
        "🕖 7:30 AM: Wake up & hydrate",
        "🧘 8:00 AM: Relax & breathing exercises",
        "🍌 8:30 AM: Fruits & seeds",
        "⌨️ 9:00 AM: Work/Assignments",
        "🏋️ 6:30 PM: Gym (Back/biceps)",
        "🍗 8:00 PM: Chicken, soup, salad",
        "🛌 11:15 PM: Sleep",
    ],
    5: [ // Friday
        "🕖 7:00 AM: Wake up & stretch",
        "🚶 7:40 AM: Walk 20-min",
        "🥚 8:30 AM: Protein breakfast",
        "🖥️ 9:00 AM: Work/Meetings",
        "💪 6:00 PM: Gym (Shoulders/triceps)",
        "🥗 8:00 PM: Mixed veggies & brown rice",
        "🎬 10:00 PM: Movie or reading",
        "🛌 11:30 PM: Sleep late",
    ],
    6: [ // Saturday
        "🕖 8:30 AM: Weekend sleep in",
        "🥞 9:15 AM: Pancakes/fruit breakfast",
        "🧘 10:00 AM: Yoga/Pilates",
        "🛒 12:00 PM: Shopping/errands",
        "⚽ 5:00 PM: Sports/friends",
        "🍴 8:00 PM: Cheat meal night",
        "🛌 12:15 AM: Bedtime",
    ]
};

// DOM Elements
const select = document.getElementById("fitness-day-select");
const button = document.getElementById("show-fitness-routine");
const output = document.getElementById("fitness-routine-output");

if (button && select && output) {
    button.addEventListener("click", () => {
        const day = parseInt(select.value, 10); // Ensure it's a number
        const routine = routines[day];
        output.innerHTML = "";
        if (routine) {
            routine.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                output.appendChild(li);
            });
        } else {
            output.innerHTML = "<li>No routine found for this day.</li>";
        }
    });
}


// ============================
// 6. AI VOICE ASSISTANT
// ============================
const voiceBtn = document.getElementById("voice-assistant-btn");
const synth = window.speechSynthesis;
let recognition;

// Ensure workouts are generated first
let workoutsReady = false;
generateWorkouts().then(() => workoutsReady = true);

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => console.log("🎤 Listening...");
    recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.toLowerCase();
        if (!transcript) return;
        console.log("Heard:", transcript);

        // Wait until workouts are ready
        if (!workoutsReady) {
            speak("Please wait a few seconds. Loading workouts...");
            return;
        }

        handleCommand(transcript);
    };

    recognition.onerror = (event) => {
        console.log("Recognition error:", event.error);
        speak("Voice recognition failed. Try again.");
    };
} else {
    alert("Your browser does not support speech recognition. Use Chrome or Edge.");
}

// Speak helper
function speak(text){
    if (!text) return;
    if (synth.speaking) synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    synth.speak(utter);
}

// Show workout helper
function showWorkout(category) {
    if (!workoutsReady) {
        speak("Workouts are still loading. Please wait.");
        return;
    }
    const allSections = document.querySelectorAll(".workout-subsection");
    allSections.forEach(sec => sec.style.display = "none");

    const selected = document.getElementById(category);
    if (selected) selected.style.display = "block";
    else speak(`Workout category ${category} not found.`);
}

// Activate assistant
if (voiceBtn && recognition) {
    voiceBtn.addEventListener("click", () => {
        try {
            recognition.start();
            console.log("Voice assistant started...");
        } catch(err) {
            console.error("Recognition start error:", err);
            speak("Error starting voice assistant. Try again.");
        }
    });
}


// ==================
// 6. AI CHATBOT 
// ==================
// Select elements
// ======================
// 1. SELECT ELEMENTS
// ======================
const chatPopup = document.getElementById("assistantPopup");
const chatBody = document.getElementById("assistantBody");
const chatInput = document.getElementById("assistantInput");
const sendBtn = document.getElementById("assistantSendBtn");
const toggleBtn = document.getElementById("chatbotToggleBtn");
const closeBtn = document.getElementById("assistantCloseBtn");

// Gemini API endpoint
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAmLaVZEPkABOVtwxbro8kFvthgjVAXrKE`;

// ======================
// 2. TOGGLE CHATBOT POPUP
// ======================
toggleBtn.addEventListener("click", () => {
    chatPopup.classList.toggle("hide");
});

closeBtn.addEventListener("click", () => {
    chatPopup.classList.add("hide");
});

// ======================
// 3. CREATE CHAT BUBBLE
// ======================
function createChatBubble(text, sender="ai") {
    const bubble = document.createElement("div");
    bubble.textContent = text;
    bubble.classList.add(sender === "user" ? "user-bubble" : "ai-bubble");
    bubble.style.margin = "5px";
    bubble.style.padding = "8px 12px";
    bubble.style.borderRadius = "12px";
    bubble.style.maxWidth = "75%";
    bubble.style.wordWrap = "break-word";
    bubble.style.alignSelf = sender === "user" ? "flex-end" : "flex-start";
    bubble.style.background = sender === "user" ? "#42a5f5" : "#f0f0f0";
    bubble.style.color = sender === "user" ? "#fff" : "#333";
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// ======================
// 4. GET AI RESPONSE
// ======================
async function getAIResponse(message) {
    // Show loader
    const loader = document.createElement("div");
    loader.textContent = "⏳ AI is typing...";
    loader.style.fontStyle = "italic";
    loader.style.color = "#999";
    chatBody.appendChild(loader);
    chatBody.scrollTop = chatBody.scrollHeight;

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    { role: "user", parts: [{ text: message }] }
                ]
            })
        });

        const data = await res.json();
        loader.remove();

        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response received!";
        createChatBubble(aiText, "ai");
    } catch (err) {
        console.error(err);
        loader.textContent = "⚠️ Error fetching response!";
    }
}

// ======================
// 5. SEND MESSAGE HANDLER
// ======================
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    createChatBubble(message, "user");
    chatInput.value = "";
    getAIResponse(message);
}

// Button click
sendBtn.addEventListener("click", sendMessage);

// Enter key press
chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault(); // prevent form submission
        sendMessage();
    }
});
