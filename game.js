let state = loadState();

const tapBtn = document.getElementById("tapBtn");
const watchAdBtn = document.getElementById("watchAdBtn");
const healthEl = document.getElementById("health");
const sessionsEl = document.getElementById("sessions");
const cooldownEl = document.getElementById("cooldown");

function resetIfNeeded(){
  if(!state.startTime) return;
  if(Date.now() - state.startTime >= CONFIG.RESET_HOURS * 3600000){
    state.health = 100;
    state.sessions = 0;
    state.startTime = null;
    state.cooldownUntil = 0;
    saveState(state);
  }
}

function updateUI(){
  healthEl.innerText = `Egg Health: ${state.health}%`;
  sessionsEl.innerText = `Sessions left today: ${CONFIG.MAX_SESSIONS - state.sessions}`;

  if(Date.now() < state.cooldownUntil){
    let s = Math.ceil((state.cooldownUntil - Date.now())/1000);
    cooldownEl.innerText = `Next session in ${s}s`;
    tapBtn.disabled = true;
    watchAdBtn.classList.remove("hidden");
  }else{
    cooldownEl.innerText = "";
    tapBtn.disabled = false;
    watchAdBtn.classList.add("hidden");
  }

  if(state.sessions >= CONFIG.MAX_SESSIONS){
    tapBtn.disabled = true;
    cooldownEl.innerText = "Daily limit reached";
  }
}

tapBtn.onclick = () => {
  resetIfNeeded();
  if(state.sessions >= CONFIG.MAX_SESSIONS) return;
  if(Date.now() < state.cooldownUntil) return;

  if(!state.startTime) state.startTime = Date.now();

  state.sessions++;
  let dmg = Math.floor(Math.random() * (CONFIG.DAMAGE_MAX - CONFIG.DAMAGE_MIN + 1)) + CONFIG.DAMAGE_MIN;
  state.health = Math.max(0, state.health - dmg);

  let cd = Math.floor(Math.random() * (CONFIG.COOLDOWN_MAX - CONFIG.COOLDOWN_MIN + 1)) + CONFIG.COOLDOWN_MIN;
  state.cooldownUntil = Date.now() + cd * 1000;

  saveState(state);
  updateUI();
};

watchAdBtn.onclick = () => {
  showRewardedInterstitial();
  let reward = Math.floor(Math.random() * (CONFIG.REWARD_MAX - CONFIG.REWARD_MIN + 1)) + CONFIG.REWARD_MIN;
  state.balance += reward;
  alert(`You earned ${reward} MB`);
  saveState(state);
};

document.addEventListener("DOMContentLoaded", () => {
  showRewardedInterstitial(); // ad FIRST on bot open
  setTimeout(() => tapBtn.disabled = false, 3000);
  resetIfNeeded();
  updateUI();
});
