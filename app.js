// Movie data
const MOVIES = {
    'silver-linings': 'Silver Linings Playbook',
    'pride-prejudice': 'Pride & Prejudice',
    'qarib-qarib': 'Qarib Qarib Singlle'
};

// Create floating hearts
function createHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['💕', '💖', '💗', '❤️', '💘', '💝', '🌹', '✨'];
    const count = 20;

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = 8 + Math.random() * 12 + 's';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        container.appendChild(heart);
    }
}

// Navigate to movie page
function selectMovie(movieId) {
    const movieName = MOVIES[movieId];

    // Update the selected movie name in the dinner page
    document.getElementById('selectedMovieName').textContent = '🎥 ' + movieName;
    document.getElementById('movieNameInStep').textContent = movieName;

    // Transition pages
    const homePage = document.getElementById('page-home');
    const dinnerPage = document.getElementById('page-dinner');

    homePage.style.animation = 'fadeOut 0.4s ease-out forwards';

    setTimeout(() => {
        homePage.classList.remove('active');
        dinnerPage.classList.add('active');
        dinnerPage.style.animation = 'fadeIn 0.8s ease-out';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Re-trigger step animations
        const steps = document.querySelectorAll('.step');
        steps.forEach(step => {
            step.style.animation = 'none';
            step.offsetHeight; // trigger reflow
            step.style.animation = '';
        });
    }, 400);
}

// Go back to movie selection
function goBack() {
    const homePage = document.getElementById('page-home');
    const dinnerPage = document.getElementById('page-dinner');

    dinnerPage.style.animation = 'fadeOut 0.4s ease-out forwards';

    setTimeout(() => {
        dinnerPage.classList.remove('active');
        homePage.classList.add('active');
        homePage.style.animation = 'fadeIn 0.8s ease-out';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', createHearts);
