const       duration = 1 * 60;
const       timeDisplay = document.querySelector("#time");
const       answer = document.querySelector("#answer");
const       endTime = Date.now() + duration * 1000;

function updateCountdown() {
    const secondsRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;

    timeDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    timeDisplay.setAttribute("aria-label", `${minutes} minutes and ${seconds} seconds remaining`);



    if (secondsRemaining === 0) {
        window.clearInterval(intervalId);
        answer.hidden = false;
        answer.classList.add("reveal");
    }
}


updateCountdown();
const       intervalId = window.setInterval(updateCountdown, 1000
);
