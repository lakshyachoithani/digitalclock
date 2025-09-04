function clock() {
    const date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    const display = document.getElementById("clock");

    display.textContent =`${hours}:${minutes}:${seconds}`
}
setInterval(clock, 1000);

clock();
