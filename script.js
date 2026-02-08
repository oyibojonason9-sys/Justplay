
// Monetag SDK loaded in index.html
let eggHealth = 100;
let cooldown = false;

function disableGame() {
  document.getElementById("tapBtn").disabled = true;
}

function enableGame() {
  document.getElementById("tapBtn").disabled = false;
}

window.addEventListener("load", () => {
  disableGame();
  show_10570231().finally(() => {
    enableGame();
    updateHealthUI();
  });
});

function tapEgg() {
  if (cooldown || eggHealth <= 0) return;
  disableGame();
  show_10570231().finally(() => {
    const damage = Math.floor(Math.random() * 8) + 5;
    eggHealth = Math.max(0, eggHealth - damage);
    updateHealthUI();
    startCooldown();
    enableGame();
  });
}

function updateHealthUI() {
  document.getElementById("eggHealthText").innerText = eggHealth + "%";
  document.getElementById("healthFill").style.width = eggHealth + "%";
}

function startCooldown() {
  cooldown = true;
  const time = Math.floor(Math.random() * 45) + 15;
  setTimeout(() => cooldown = false, time * 1000);
}
