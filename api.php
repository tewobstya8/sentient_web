<?php
header('Content-Type: application/json');
date_default_timezone_set('UTC');

$quotes = [
    "Design is intelligence made visible.",
    "Simplicity is the ultimate sophistication.",
    "The universe renders itself in patterns.",
    "You are interfacing with the void."
];

$statuses = [
    "System Nominal ⚡",
    "Quantum Sync Active",
    "All Systems Stable"
];

$response = [
    "status" => $statuses[array_rand($statuses)],
    "wisdom" => $quotes[array_rand($quotes)],
    "server_time" => date("H:i"),
    "vibe" => (date("H") > 18 || date("H") < 6) ? "Night Mode 🌙" : "Day Mode ☀️"
];

echo json_encode($response);
?>