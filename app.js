const workouts = [
    {
        title: "Chest & Back",
        exercises: [
            {
                name: "Standard Push-ups",
                category: "CHEST",
                description: "Keep your body straight, hands slightly wider than your shoulders and lower your chest towards the floor.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },
            {
                name: "Wide Push-ups",
                category: "CHEST",
                description: "Place your hands wider than shoulder width. Lower yourself slowly while keeping your core tight.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },
            {
                name: "Diamond Push-ups",
                category: "CHEST",
                description: "Bring your hands close together beneath your chest. Keep your elbows controlled as you lower yourself.",
                sets: "2",
                reps: "6–10",
                rest: "60 sec"
            },
            {
                name: "Archer Push-ups",
                category: "CHEST",
                description: "Shift your weight towards one arm while the opposite arm extends sideways. Alternate sides.",
                sets: "2",
                reps: "5–8 each",
                rest: "60 sec"
            },
            {
                name: "Pseudo Planche Push-ups",
                category: "CHEST",
                description: "Place your hands near your waist and lean your shoulders slightly forward. Bend your elbows and push back up. Use a small forward lean initially.",
                sets: "2",
                reps: "5–8",
                rest: "90 sec"
            },
            {
                name: "Pull-ups",
                category: "BACK",
                description: "Use an overhand grip. Pull your chest towards the bar, then lower yourself under control.",
                sets: "3",
                reps: "1–2",
                rest: "90 sec"
            },
            {
                name: "Chin-ups",
                category: "BACK",
                description: "Use an underhand grip. Pull yourself upwards while keeping your elbows close to your body.",
                sets: "2",
                reps: "1–2",
                rest: "90 sec"
            },
            {
                name: "Prone Y Raises",
                category: "BACK",
                description: "Lie face down with your arms extended in a Y position. Lift your arms off the floor, squeeze your upper back and lower slowly.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },
            {
                name: "Prone T Raises",
                category: "BACK",
                description: "Lie face down with arms extended sideways. Raise your arms while squeezing your shoulder blades together.",
                sets: "2",
                reps: "12–15",
                rest: "45 sec"
            },
            {
                name: "Superman Raises",
                category: "BACK",
                description: "Lie face down and gently lift your arms and legs. Hold briefly, then lower under control.",
                sets: "2",
                reps: "10–12",
                rest: "45 sec"
            }
        ]
    },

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
                description: "Grip the bar with hands close together, one in front of the other. Pull your head towards one side of the bar and alternate sides.",
                sets: "2",
                reps: "2–4 total",
                rest: "90 sec"
            },
            {
                name: "Towel Biceps Curls",
                category: "BICEPS",
                description: "Stand on the middle of a towel and hold both ends. Curl upwards while your feet provide resistance.",
                sets: "2",
                reps: "10–12",
                rest: "60 sec"
            },
            {
                name: "Self-Resisted Curls",
                category: "BICEPS",
                description: "Use one hand to resist the opposite arm as you perform a slow biceps curl. Switch arms.",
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
                description: "Start on your forearms with elbows beneath your shoulders. Push through your hands until your arms straighten.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },
            {
                name: "Bodyweight Triceps Extensions",
                category: "TRICEPS",
                description: "Kneel facing a wall. Place your hands against it and bend your elbows to bring your forearms towards the wall. Push away.",
                sets: "2",
                reps: "10–12",
                rest: "60 sec"
            },
            {
                name: "Close-Grip Push-ups",
                category: "TRICEPS",
                description: "Keep your hands approximately shoulder-width apart. Lower your chest while keeping your elbows close to your body.",
                sets: "2",
                reps: "8–12",
                rest: "60 sec"
            },
            {
                name: "Reverse Plank",
                category: "TRICEPS",
                description: "Sit with your hands behind you, fingers pointing towards your feet. Lift your hips and hold while keeping your body straight.",
                sets: "2",
                reps: "20–30 sec",
                rest: "60 sec"
            }
        ]
    },

    {
        title: "Shoulders & Legs",
        exercises: [
            {
                name: "Pike Push-ups",
                category: "SHOULDERS",
                description: "Start in an inverted V position. Bend your elbows and lower your head towards the floor, then push back up.",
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
                description: "Lie face down with arms extended in a Y shape. Raise your arms while keeping your shoulders controlled.",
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
                name: "Wall Handstand Hold",
                category: "SHOULDERS",
                description: "Only if comfortable and able: kick up against a clear wall and hold a controlled position. Otherwise perform a pike hold.",
                sets: "2",
                reps: "15–20 sec",
                rest: "90 sec"
            },
            {
                name: "Bodyweight Squats",
                category: "LEGS",
                description: "Stand shoulder-width apart. Lower your hips while keeping your heels on the floor, then stand up.",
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
                name: "Bulgarian Split Squat",
                category: "LEGS",
                description: "Place your rear foot on a stable, low surface. Lower into a split squat while maintaining balance. Use regular split squats if no suitable support is available.",
                sets: "2",
                reps: "8 each",
                rest: "60 sec"
            }
        ]
    }
];

const storageKey = "formWorkoutProgress";

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));

        if (
            saved &&
            Number.isInteger(saved.day) &&
            saved.day >= 0 &&
            Array.isArray(saved.completed)
        ) {
            return saved;
        }
    } catch (error) {
        console.warn("Could not load workout progress.");
    }

    return {
        day: 0,
        completed: []
    };
}

let progress = loadProgress();

const dayLabel = document.getElementById("dayLabel");
const dayCounter = document.getElementById("dayCounter");
const workoutTitle = document.getElementById("workoutTitle");

const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const exerciseCard = document.getElementById("exerciseCard");
const restCard = document.getElementById("restCard");
const finishedCard = document.getElementById("finishedCard");

const completeButton = document.getElementById("completeButton");
const restButton = document.getElementById("restButton");
const nextDayButton = document.getElementById("nextDayButton");

const exerciseName = document.getElementById("exerciseName");
const exerciseDescription = document.getElementById("exerciseDescription");
const exerciseCategory = document.getElementById("exerciseCategory");
const exerciseNumber = document.getElementById("exerciseNumber");

const exerciseSets = document.getElementById("exerciseSets");
const exerciseReps = document.getElementById("exerciseReps");

function saveProgress() {
    localStorage.setItem(storageKey, JSON.stringify(progress));
}

function getCurrentWorkout() {
    return workouts[progress.day % 4];
}

function getRemainingExercises() {
    return getCurrentWorkout().exercises
        .map((exercise, index) => ({
            ...exercise,
            index
        }))
        .filter(exercise => !progress.completed.includes(exercise.index));
}

function updateProgress() {
    const total = 10;
    const completed = progress.completed.length;
    const percentage = Math.round((completed / total) * 100);

    progressText.textContent = `${completed} of ${total} completed`;
    progressPercent.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;
}

function render() {
    const cycleDay = (progress.day % 4) + 1;

    dayLabel.textContent =
        `DAY ${String(progress.day + 1).padStart(2, "0")}`;

    dayCounter.textContent =
        `${String(cycleDay).padStart(2, "0")} / 04`;

    const isRestDay = cycleDay === 4;

    exerciseCard.classList.add("hidden");
    restCard.classList.add("hidden");
    finishedCard.classList.add("hidden");

    updateProgress();

    if (isRestDay) {
        workoutTitle.textContent = "Rest Day";
        restCard.classList.remove("hidden");
        return;
    }

    workoutTitle.textContent = getCurrentWorkout().title;

    const remaining = getRemainingExercises();

    if (remaining.length === 0) {
        finishedCard.classList.remove("hidden");
        return;
    }

    const current = remaining[0];

    exerciseName.textContent = current.name;
    exerciseDescription.textContent = current.description;
    exerciseCategory.textContent = current.category;

    exerciseNumber.textContent =
        `${String(current.index + 1).padStart(2, "0")} / 10`;

    exerciseSets.textContent = current.sets;
    exerciseReps.textContent = current.reps;

    exerciseCard.classList.remove("hidden");
}

completeButton.addEventListener("click", () => {
    const remaining = getRemainingExercises();

    if (remaining.length === 0) return;

    progress.completed.push(remaining[0].index);

    saveProgress();
    render();
});

function nextDay() {
    progress.day++;
    progress.completed = [];

    saveProgress();
    render();
}

restButton.addEventListener("click", nextDay);
nextDayButton.addEventListener("click", nextDay);

render();