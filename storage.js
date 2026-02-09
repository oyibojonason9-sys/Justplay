function loadState(){
  return JSON.parse(localStorage.getItem("egg_state")) || {
    health: 100,
    sessions: 0,
    startTime: null,
    cooldownUntil: 0,
    balance: 0
  };
}
function saveState(state){
  localStorage.setItem("egg_state", JSON.stringify(state));
}
