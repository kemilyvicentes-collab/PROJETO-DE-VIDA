const timers = document.querySelectorAll(".timer");

function updateTimers(){

  timers.forEach(timer => {

    const targetDate = new Date(timer.dataset.date);
    const now = new Date();

    const diff = targetDate - now;

    let days = 0;
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if(diff > 0){

      seconds = Math.floor(diff / 1000);
      minutes = Math.floor(seconds / 60);
      hours = Math.floor(minutes / 60);
      days = Math.floor(hours / 24);

      seconds = seconds % 60;
      minutes = minutes % 60;
      hours = hours % 24;
    }

    timer.innerHTML = `
      <div class="time-box">
        <span class="number">${days}</span>
        <span class="label">Dias</span>
      </div>

      <div class="time-box">
        <span class="number">${hours}</span>
        <span class="label">Horas</span>
      </div>

      <div class="time-box">
        <span class="number">${minutes}</span>
        <span class="label">Min</span>
      </div>

      <div class="time-box">
        <span class="number">${seconds}</span>
        <span class="label">Seg</span>
      </div>
    `;
  });
}

setInterval(updateTimers,1000);

updateTimers();