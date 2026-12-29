/* =========================
   WORKOUT DATA
========================= */

const workouts = [

    // DAY 1 - CHEST & BACK

    {
        title: "Chest & Back",

        exercises: [

            {
                name: "Standard Push-ups",
                category: "CHEST",
                description: "Keep your body straight. Lower your chest towards the floor and push yourself back up.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },

            {
                name: "Wide Push-ups",
                category: "CHEST",
                description: "Position your hands wider than shoulder width. Lower your chest while maintaining a straight body.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },

            {
                name: "Diamond Push-ups",
                category: "CHEST",
                description: "Bring your hands close together beneath your chest. Lower yourself with controlled elbows.",
                sets: "2",
                reps: "6–10",
                rest: "60 sec"
            },

            {
                name: "Archer Push-ups",
                category: "CHEST",
                description: "Shift your weight towards one arm while extending the opposite arm sideways. Alternate sides.",
                sets: "2",
                reps: "5–8 each",
                rest: "90 sec"
            },

            {
                name: "Decline Push-ups",
                category: "CHEST",
                description: "Place your feet on a stable, low surface. Lower your chest towards the floor and push upwards.",
                sets: "2",
                reps: "8–10",
                rest: "60 sec"
            },

            {
                name: "Pull-ups",
                category: "BACK",
                description: "Use an overhand grip. Pull yourself towards the bar and lower slowly without swinging.",
                sets: "3",
                reps: "1–2",
                rest: "90 sec"
            },

            {
                name: "Chin-ups",
                category: "BACK",
                description: "Use an underhand grip. Pull upwards while keeping your elbows close to your body.",
                sets: "2",
                reps: "1–2",
                rest: "90 sec"
            },

            {
                name: "Prone Y Raises",
                category: "BACK",
                description: "Lie face down with your arms extended in a Y position. Raise your arms and squeeze your upper back.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },

            {
                name: "Prone T Raises",
                category: "BACK",
                description: "Lie face down with your arms extended sideways. Raise your arms while squeezing your shoulder blades.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },

            {
                name: "Superman Raises",
                category: "BACK",
                description: "Lie face down and gently lift your arms and legs. Hold briefly and lower slowly.",
                sets: "2",
                reps: "10–12",
                rest: "45 sec"
            }

        ]
    },

    // DAY 2 - BICEPS & TRICEPS

    {
        title: "Biceps & Triceps",

        exercises: [

            {
                name: "Chin-ups",
                category: "BICEPS",
                description: "Use an underhand grip and pull yourself towards the bar. Focus on controlled movement.",
                sets: "3",
                reps: "1–2",
                rest: "90 sec"
            },

            {
                name: "Close-Grip Chin-ups",
                category: "BICEPS",
                description: "Bring your hands closer together using an underhand grip. Pull upwards without swinging.",
                sets: "2",
                reps: "1–2",
                rest: "90 sec"
            },

            {
                name: "Commando Pull-ups",
                category: "BICEPS",
                description: "Grip the bar with your hands close together, one in front of the other. Pull towards one side and alternate.",
                sets: "2",
                reps: "2–4 total",
                rest: "90 sec"
            },

            {
                name: "Towel Biceps Curls",
                category: "BICEPS",
                description: "Stand on the middle of a towel and hold both ends. Curl upwards while your feet resist the movement.",
                sets: "2",
                reps: "10–12",
                rest: "60 sec"
            },

            {
                name: "Self-Resisted Curls",
                category: "BICEPS",
                description: "Use one hand to resist the opposite arm as you perform a slow curl. Alternate arms.",
                sets: "2",
                reps: "10 each",
                rest: "45 sec"
            },

            {
                name: "Diamond Push-ups",
                category: "TRICEPS",
                description: "Keep your hands close together and elbows controlled. Push through your palms.",
                sets: "2",
                reps: "6–10",
                rest: "60 sec"
            },

            {
                name: "Sphinx Push-ups",
                category: "TRICEPS",
                description: "Start on your forearms. Push through your hands until your arms straighten.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },

            {
                name: "Triceps Extensions",
                category: "TRICEPS",
                description: "Face a wall with your hands against it. Bend your elbows towards the wall and push yourself away.",
                sets: "2",
                reps: "10–12",
                rest: "60 sec"
            },

            {
                name: "Close-Grip Push-ups",
                category: "TRICEPS",
                description: "Keep your hands shoulder-width apart. Lower your chest while keeping your elbows close to your body.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },

            {
                name: "Reverse Plank",
                category: "TRICEPS",
                description: "Place your hands behind you and lift your hips. Keep your body straight and hold.",
                sets: "2",
                reps: "20–30 sec",
                rest: "60 sec"
            }

        ]
    },

    // DAY 3 - SHOULDERS & LEGS

    {
        title: "Shoulders & Legs",

        exercises: [

            {
                name: "Pike Push-ups",
                category: "SHOULDERS",
                description: "Start in an inverted V position. Lower your head towards the floor and push yourself back up.",
                sets: "2",
                reps: "6–10",
                rest: "90 sec"
            },

            {
                name: "Pike Shoulder Taps",
                category: "SHOULDERS",
                description: "Hold a pike position and lift one hand to tap the opposite shoulder. Alternate sides.",
                sets: "2",
                reps: "10 total",
                rest: "60 sec"
            },

            {
                name: "Prone Y Raises",
                category: "SHOULDERS",
                description: "Lie face down with your arms extended in a Y shape. Raise your arms while keeping your shoulders controlled.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },

            {
                name: "Prone W Raises",
                category: "SHOULDERS",
                description: "Lie face down with elbows bent into a W shape. Lift your arms and squeeze your shoulder blades.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },

            {
                name: "Pike Hold",
                category: "SHOULDERS",
                description: "Get into an inverted V position. Keep your arms straight and hold your body stable.",
                sets: "2",
                reps: "20–30 sec",
                rest: "60 sec"
            },

            {
                name: "Bodyweight Squats",
                category: "LEGS",
                description: "Stand shoulder-width apart. Lower your hips while keeping your heels on the floor.",
                sets: "2",
                reps: "15",
                rest: "60 sec"
            },

            {
                name: "Reverse Lunges",
                category: "LEGS",
                description: "Step backwards into a lunge. Lower your back knee towards the floor and return to standing.",
                sets: "2",
                reps: "10 each",
                rest: "60 sec"
            },

            {
                name: "Glute Bridges",
                category: "LEGS",
                description: "Lie on your back with knees bent. Drive through your heels and raise your hips.",
                sets: "2",
                reps: "15",
                rest: "45 sec"
            },

            {
                name: "Calf Raises",
                category: "LEGS",
                description: "Stand upright and push through the balls of your feet. Raise your heels and lower slowly.",
                sets: "2",
                reps: "15–20",
                rest: "45 sec"
            },

            {
                name: "Split Squats",
                category: "LEGS",
                description: "Take a staggered stance. Lower your back knee towards the floor and push back up. Complete both legs.",
                sets: "2",
                reps: "8 each",
                rest: "60 sec"
            }

        ]
    }

];


/* =========================
   STATE
========================= */

const STORAGE_KEY = "formWorkout";

let state = {
    day: 1,
    completed: []
};


/* =========================
   DOM ELEMENTS
========================= */

const elements = {

    dayLabel: document.getElementById("dayLabel"),
    dayCounter: document.getElementById("dayCounter"),
    workoutTitle: document.getElementById("workoutTitle"),

    progressText: document.getElementById("progressText"),
    progressPercentage: document.getElementById("progressPercentage"),
    progressBar: document.getElementById("progressBar"),

    exerciseCard: document.getElementById("exerciseCard"),
    completedCard: document.getElementById("completedCard"),
    restCard: document.getElementById("restCard"),

    exerciseCategory: document.getElementById("exerciseCategory"),
    exerciseCount: document.getElementById("exerciseCount"),
    exerciseName: document.getElementById("exerciseName"),
    exerciseDescription: document.getElementById("exerciseDescription"),

    exerciseSets: document.getElementById("exerciseSets"),
    exerciseReps: document.getElementById("exerciseReps"),
    exerciseRest: document.getElementById("exerciseRest"),

    completeButton: document.getElementById("completeButton"),
    nextDayButton: document.getElementById("nextDayButton"),
    restButton: document.getElementById("restButton")

};


/* =========================
   LOAD SAVED PROGRESS
========================= */

function loadState() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return;

        const parsed = JSON.parse(saved);

        if (
            Number.isInteger(parsed.day) &&
            parsed.day >= 1 &&
            Array.isArray(parsed.completed)
        ) {

            state.day = parsed.day;

            state.completed = parsed.completed.filter(
                index => Number.isInteger(index) &&
                index >= 0 &&
                index < 10
            );

        }

    } catch (error) {

        console.error("Unable to load saved workout progress.");

    }

}


/* =========================
   SAVE PROGRESS
========================= */

function saveState() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
    );

}


/* =========================
   GET CURRENT DAY
========================= */

function getCycleDay() {

    return ((state.day - 1) % 4) + 1;

}


function isRestDay() {

    return getCycleDay() === 4;

}


function getWorkout() {

    return workouts[(getCycleDay() - 1)];

}


/* =========================
   GET NEXT EXERCISE
========================= */

function getNextExercise() {

    const workout = getWorkout();

    return workout.exercises.findIndex(
        (exercise, index) =>
            !state.completed.includes(index)
    );

}


/* =========================
   UPDATE PROGRESS
========================= */

function updateProgress() {

    const total = 10;

    const completed = state.completed.length;

    const percentage = Math.round(
        (completed / total) * 100
    );

    elements.progressText.textContent =
        `${completed} of ${total} completed`;

    elements.progressPercentage.textContent =
        `${percentage}%`;

    elements.progressBar.style.width =
        `${percentage}%`;

}


/* =========================
   DISPLAY EXERCISE
========================= */

function displayExercise() {

    const workout = getWorkout();

    const index = getNextExercise();

    const exercise = workout.exercises[index];

    elements.exerciseCategory.textContent =
        exercise.category;

    elements.exerciseCount.textContent =
        `${String(index + 1).padStart(2, "0")} / 10`;

    elements.exerciseName.textContent =
        exercise.name;

    elements.exerciseDescription.textContent =
        exercise.description;

    elements.exerciseSets.textContent =
        exercise.sets;

    elements.exerciseReps.textContent =
        exercise.reps;

    elements.exerciseRest.textContent =
        exercise.rest;

}


/* =========================
   RENDER APP
========================= */

function render() {

    const cycleDay = getCycleDay();

    elements.dayLabel.textContent =
        `DAY ${String(state.day).padStart(2, "0")}`;

    elements.dayCounter.textContent =
        `${String(cycleDay).padStart(2, "0")} / 04`;

    // Hide every card first

    elements.exerciseCard.classList.add("hidden");

    elements.completedCard.classList.add("hidden");

    elements.restCard.classList.add("hidden");

    // Update progress

    updateProgress();

    // Rest day

    if (isRestDay()) {

        elements.workoutTitle.textContent = "Rest Day";

        elements.restCard.classList.remove("hidden");

        return;

    }

    // Workout day

    const workout = getWorkout();

    elements.workoutTitle.textContent = workout.title;

    // All exercises completed

    if (state.completed.length === workout.exercises.length) {

        elements.completedCard.classList.remove("hidden");

        return;

    }

    // Show next exercise

    displayExercise();

    elements.exerciseCard.classList.remove("hidden");

}


/* =========================
   COMPLETE EXERCISE
========================= */

function completeExercise() {

    const index = getNextExercise();

    if (index === -1) return;

    state.completed.push(index);

    saveState();

    render();

}


/* =========================
   NEXT DAY
========================= */

function nextDay() {

    state.day++;

    state.completed = [];

    saveState();

    render();

}


/* =========================
   EVENT LISTENERS
========================= */

elements.completeButton.addEventListener(
    "click",
    completeExercise
);

elements.nextDayButton.addEventListener(
    "click",
    nextDay
);

elements.restButton.addEventListener(
    "click",
    nextDay
);


/* =========================
   INITIALIZE
========================= */

loadState();

render();
