const terminal = document.getElementById("terminal");
const input = document.getElementById("command");

function log(message, color = "") {
    const line = document.createElement("div");
    line.className = "terminal-line";
    line.textContent = "> " + message;

    if (color) line.style.color = color;

    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
}

const commands = {
    help: () => {
        log("AVAILABLE COMMANDS:");
        log("help    - Show commands");
        log("status  - System status");
        log("scan    - Run local visual simulation");
        log("network - Show simulated network");
        log("clear   - Clear terminal");
        log("about   - About EDEN");
    },

    status: () => {
        log("SYSTEM: ONLINE", "#00ff9c");
        log("INTERFACE: ACTIVE");
        log("SECURITY MODULE: READY");
        log("MODE: LOCAL SIMULATION");
    },

    scan: () => {
        log("Initializing visual scan...");

        let progress = 0;

        const interval = setInterval(() => {
            progress += 20;
            log("Simulation progress: " + progress + "%");

            if (progress >= 100) {
                clearInterval(interval);
                log("SIMULATION COMPLETE", "#00ff9c");
            }
        }, 400);
    },

    network: () => {
        log("LOCAL NETWORK VISUALIZATION");
        log("NODE A: ACTIVE");
        log("NODE B: ACTIVE");
        log("NODE C: STANDBY");
    },

    about: () => {
        log("EDEN — THE DARK SYSTEM");
        log("An interactive fictional system interface.");
    },

    clear: () => {
        terminal.innerHTML = "";
    }
};

input.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;

    const command = input.value.trim().toLowerCase();

    if (!command) return;

    log("eden@system:~$ " + command, "#00ff9c");

    if (commands[command]) {
        commands[command]();
    } else {
        log("Unknown command. Type help.");
    }

    input.value = "";
});


// DIGITAL RAIN

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

let columns = [];
let fontSize = 14;

function resizeMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = Math.floor(canvas.width / fontSize);

    columns = Array(count).fill(1);
}

resizeMatrix();

window.addEventListener("resize", resizeMatrix);

function drawMatrix() {
    ctx.fillStyle = "rgba(5,8,12,0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff9c";
    ctx.font = fontSize + "px monospace";

    columns.forEach((y, index) => {
        const character = Math.random() > .5 ? "1" : "0";

        ctx.fillText(
            character,
            index * fontSize,
            y * fontSize
        );

        if (y * fontSize > canvas.height && Math.random() > .975) {
            columns[index] = 0;
        }

        columns[index]++;
    });

    requestAnimationFrame(drawMatrix);
}

drawMatrix();


// LIVE METRICS

function updateMetrics() {
    const cpu = Math.floor(20 + Math.random() * 70);
    const memory = Math.floor(30 + Math.random() * 60);
    const network = Math.floor(50 + Math.random() * 450);

    document.getElementById("cpu").textContent = cpu + "%";
    document.getElementById("memory").textContent = memory + "%";
    document.getElementById("network").textContent = network + " MB";

    document.getElementById("cpuBar").style.width = cpu + "%";
    document.getElementById("memoryBar").style.width = memory + "%";
    document.getElementById("networkBar").style.width =
        Math.min(network / 5, 100) + "%";
}

setInterval(updateMetrics, 1800);


// CLOCK

function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();


// PERFORMANCE CHART

const chart = document.getElementById("chartBars");

for (let i = 0; i < 20; i++) {
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    chart.appendChild(bar);
}

function updateChart() {
    document.querySelectorAll(".chart-bar").forEach(bar => {
        bar.style.height = (15 + Math.random() * 85) + "%";
    });
}

setInterval(updateChart, 900);
updateChart();


// MISSION SEQUENCE

const missions = [
    {
        title: "SYSTEM INITIALIZATION",
        description: "All interface modules are being initialized.",
        progress: 25
    },
    {
        title: "CORE ANALYSIS",
        description: "The fictional core analysis sequence is now active.",
        progress: 50
    },
    {
        title: "SECURITY PROTOCOL",
        description: "Visual security protocol simulation activated.",
        progress: 75
    },
    {
        title: "EDEN ACTIVATED",
        description: "The experience is complete. Welcome to EDEN.",
        progress: 100
    }
];

let stage = 0;

document.getElementById("nextButton").addEventListener("click", () => {
    if (stage >= missions.length) {
        stage = 0;
    }

    const mission = missions[stage];

    document.getElementById("missionTitle").textContent =
        mission.title;

    document.getElementById("missionDescription").textContent =
        mission.description;

    document.getElementById("progressBar").style.width =
        mission.progress + "%";

    document.querySelector(".mission .green").textContent =
        "STAGE 0" + (stage + 1);

    log("MISSION UPDATED: " + mission.title, "#00ff9c");

    stage++;
});


// INITIALIZATION

document.getElementById("startButton").addEventListener("click", () => {
    document.querySelector(".dashboard").scrollIntoView({
        behavior: "smooth"
    });

    log("EDEN INTERFACE INITIALIZED", "#00ff9c");
});
