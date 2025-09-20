function updateClock() {
    const now = new Date();

    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Raqamli soat
    const digitalClock = document.getElementById('digital-clock');
    digitalClock.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    // Soat miliga burchak hisoblash
    const hourDegrees = ((hours * 30) + (minutes * 0.5)) + 90; // 90 — boshlang'ich holat
    const minDegrees = ((minutes * 6) + (seconds * 0.1)) + 90;
    const secDegrees = (seconds * 6) + 90;

    // Milni aylantirish
    document.querySelector('.hour-hand').style.transform = `translateX(-50%) rotate(${hourDegrees}deg)`;
    document.querySelector('.min-hand').style.transform = `translateX(-50%) rotate(${minDegrees}deg)`;
    document.querySelector('.second-hand').style.transform = `translateX(-50%) rotate(${secDegrees}deg)`;
}

// Har soniyada yangilash
setInterval(updateClock, 1000);

// Dastur ishga tushganda darrov soatni yangilash
updateClock();