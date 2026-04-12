// app.js - EduLearn Core Javascript

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initThemeToggle();
});

function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem('edulearn-theme') || 'dark';
    document.documentElement.className = savedTheme;
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.contains('dark');
        const newTheme = isDark ? 'light' : 'dark';

        document.documentElement.className = newTheme;
        localStorage.setItem('edulearn-theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (!icon) return;
    if (theme === 'light') {
        icon.className = 'ph-fill ph-moon';
    } else {
        icon.className = 'ph-fill ph-sun';
    }
}

function initCountdown() {
    // Target date for Bac National (approximated for June 10, next appropriate year)
    // For demonstration, let's use a date in the future
    const currentYear = new Date().getFullYear();
    const targetDate = new Date(`June 10, ${currentYear} 08:00:00`).getTime();

    // If target date has passed for this year, use next year
    const finalTargetDate = (new Date().getTime() > targetDate)
        ? new Date(`June 10, ${currentYear + 1} 08:00:00`).getTime()
        : targetDate;

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');

    if (!daysEl || !hoursEl) return;

    function update() {
        const now = new Date().getTime();
        const distance = finalTargetDate - now;

        if (distance < 0) {
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
    }

    update();
    setInterval(update, 1000 * 60 * 60); // Update every hour
}
