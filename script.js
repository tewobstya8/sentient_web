// 🌌 CLOCK
function updateClock() {
    document.getElementById('clock').innerText =
        new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// 🌠 PARALLAX EFFECT
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) * 0.01;
    const y = (e.clientY - window.innerHeight / 2) * 0.01;

    document.getElementById('main-ui').style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;
});

// ✨ TYPE EFFECT FOR WISDOM
function typeText(element, text) {
    element.innerText = "";
    let i = 0;
    let interval = setInterval(() => {
        element.innerText += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, 30);
}

// 🌐 FETCH BACKEND DATA
async function fetchSystemData() {
    try {
        const res = await fetch('api.php');
        const data = await res.json();

        document.getElementById('sys-status').innerText = data.status;
        document.getElementById('vibe-status').innerText = data.vibe;

        typeText(document.getElementById('wisdom'), `"${data.wisdom}"`);

        // greeting
        const hour = new Date().getHours();
        let greeting = "Good Night 🌙";
        if (hour < 12) greeting = "Good Morning ☀️";
        else if (hour < 18) greeting = "Good Afternoon 🌤️";
        else greeting = "Good Evening 🌙";

        document.getElementById('greeting').innerText =
            `${greeting}, Commander ⚡`;

    } catch (err) {
        document.getElementById('sys-status').innerText = "Offline";
        console.error("Nebula Core disconnected");
    }
}

// 🔋 BATTERY SAFE MODE
if (navigator.getBattery) {
    navigator.getBattery().then(battery => {
        function update() {
            document.getElementById('battery-status').innerText =
                `${Math.round(battery.level * 100)}%`;
        }
        update();
        battery.addEventListener('levelchange', update);
    });
} else {
    document.getElementById('battery-status').innerText = "N/A";
}

// 🧠 COMMAND INPUT (small interaction upgrade)
document.getElementById('commandInput').addEventListener('keypress', (e) => {
    if (e.key === "Enter") {
        const cmd = e.target.value.toLowerCase();

        if (cmd === "status") alert("Nebula System: ONLINE ⚡");
        else if (cmd === "help") alert("Commands: status, help");
        else alert("Unknown command in void...");

        e.target.value = "";
    }
});

fetchSystemData();