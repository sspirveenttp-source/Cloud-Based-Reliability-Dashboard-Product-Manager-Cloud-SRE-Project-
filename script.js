// --- Advanced Features Logic ---

const INCIDENTS = [
    { title: "K8s Node Pressure", region: "US-WEST-2", service: "Search API", severity: "MAJOR" },
    { title: "Kafka Consumer Lag", region: "EU-CENTRAL-1", service: "Analytics", severity: "CRITICAL" },
    { title: "Auth Token Expiry Bug", region: "GLOBAL", service: "IAM", severity: "MAJOR" }
];

const REGIONS = ['reg-use1', 'reg-usw2', 'reg-euc1', 'reg-aps1', 'reg-sae1'];

function addLog(msg, type = 'success') {
    const log = document.getElementById('remediation-log');
    const entry = document.createElement('div');
    entry.className = `log-entry ${type === 'error' ? 'error' : ''}`;
    const ts = new Date().toLocaleTimeString();
    entry.innerHTML = `<span class="timestamp">[${ts}]</span> ${msg}`;
    log.prepend(entry);
}

function updateSparkline() {
    const container = document.getElementById('latency-spark');
    container.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        const bar = document.createElement('div');
        bar.className = 'spark-bar';
        const height = Math.floor(Math.random() * 30) + 5;
        bar.style.height = `${height}px`;
        container.appendChild(bar);
    }
    document.getElementById('latency-val').innerText = `${Math.floor(Math.random() * 20) + 35}ms`;
}

function triggerChaos() {
    const randomIncident = INCIDENTS[Math.floor(Math.random() * INCIDENTS.length)];
    const randomRegion = REGIONS[Math.floor(Math.random() * REGIONS.length)];

    addLog(`Chaos Triggered: ${randomIncident.title} injected into cluster.`, 'error');

    // Visually degrade a region
    const regEl = document.getElementById(randomRegion);
    regEl.querySelector('.dot').className = 'dot dot-degraded';

    setTimeout(() => {
        addLog(`Self-healing system detected anomaly in ${randomIncident.region}. Restarting pods...`);
        setTimeout(() => {
            addLog(`Recovery complete. ${randomIncident.service} health restored.`, 'success');
            regEl.querySelector('.dot').className = 'dot dot-online';
        }, 3000);
    }, 2000);
}

// Initial sparkline and periodic updates
setInterval(updateSparkline, 2000);
updateSparkline();

// Existing Auth Logic
const VALID_USERNAME = "PIRVEEN S S";
const VALID_PASSWORD = "SsP@2007";

function handleLogin() {
    const userField = document.getElementById('username');
    const passField = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');

    if (userField.value === VALID_USERNAME && passField.value === VALID_PASSWORD) {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('dashboard-page').style.display = 'flex';
        errorMsg.style.display = 'none';

        // Save state to local storage to persist login (optional)
        localStorage.setItem('isLoggedIn', 'true');
    } else {
        errorMsg.style.display = 'block';
        userField.style.borderColor = 'var(--danger)';
        passField.style.borderColor = 'var(--danger)';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    document.getElementById('login-page').style.display = 'flex';
    document.getElementById('dashboard-page').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('error-msg').style.display = 'none';
}

// Check if user is already logged in
window.onload = () => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('dashboard-page').style.display = 'flex';
    }
};

// Add Enter key listener for login
document.getElementById('password').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        handleLogin();
    }
});
