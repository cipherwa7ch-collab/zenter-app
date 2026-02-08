// =============================================
// STOIC QUOTES DATABASE
// =============================================
const stoicQuotes = [
    {
        text: "The obstacle is the way",
        author: "Marcus Aurelius"
    },
    {
        text: "He who fears death will never do anything worth of a man who is alive",
        author: "Seneca"
    },
    {
        text: "Wealth consists not in having great possessions, but in having few wants",
        author: "Epictetus"
    },
    {
        text: "The best revenge is not to be like your enemy",
        author: "Marcus Aurelius"
    },
    {
        text: "No person has the power to have everything they want, but it is in their power not to want what they don't have",
        author: "Seneca"
    },
    {
        text: "It's not what happens to you, but how you react to it that matters",
        author: "Epictetus"
    },
    {
        text: "You have power over your mind - not outside events. Realize this, and you will find strength",
        author: "Marcus Aurelius"
    },
    {
        text: "We suffer more often in imagination than in reality",
        author: "Seneca"
    },
    {
        text: "First say to yourself what you would be; and then do what you have to do",
        author: "Epictetus"
    },
    {
        text: "If it is not right, do not do it, if it is not true, do not say it",
        author: "Marcus Aurelius"
    },
    {
        text: "Luck is what happens when preparation meets opportunity",
        author: "Seneca"
    },
    {
        text: "Don't explain your philosophy. Embody it",
        author: "Epictetus"
    },
    {
        text: "Waste no more time arguing what a good man should be. Be one",
        author: "Marcus Aurelius"
    },
    {
        text: "True happiness is to enjoy the present, without anxious dependence upon the future",
        author: "Seneca"
    },
    {
        text: "Freedom is the only worthy goal in life. It is won by disregarding things that lie beyond our control",
        author: "Epictetus"
    }
];

// =============================================
// BOOK RECOMMENDATIONS DATABASE
// =============================================
const bookRecommendations = [
    {
        title: "Meditations",
        author: "Marcus Aurelius",
        description: "Una colección de pensamientos personales del emperador romano sobre filosofía estoica."
    },
    {
        title: "Letters from a Stoic",
        author: "Seneca",
        description: "124 cartas que ofrecen sabiduría práctica sobre cómo vivir una vida virtuosa."
    },
    {
        title: "Discourses",
        author: "Epictetus",
        description: "Enseñanzas sobre cómo alcanzar la libertad a través de la autodisciplina."
    },
    {
        title: "The Daily Stoic",
        author: "Ryan Holiday",
        description: "366 meditaciones sobre sabiduría, perseverancia y el arte de vivir."
    },
    {
        title: "Ego Is the Enemy",
        author: "Ryan Holiday",
        description: "Cómo dominar nuestro mayor oponente: nuestro propio ego."
    },
    {
        title: "The Obstacle Is the Way",
        author: "Ryan Holiday",
        description: "El arte atemporal de convertir las pruebas en triunfo."
    },
    {
        title: "A Guide to the Good Life",
        author: "William B. Irvine",
        description: "La antigua filosofía estoica aplicada a la vida moderna."
    }
];

// =============================================
// PWA - SERVICE WORKER REGISTRATION
// =============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then(registration => {
                console.log('✅ Service Worker registrado:', registration);
            })
            .catch(error => {
                console.log('❌ Error al registrar Service Worker:', error);
            });
    });
}

// =============================================
// PWA - INSTALL PROMPT
// =============================================
let deferredPrompt;
const installPrompt = document.getElementById('installPrompt');
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installPrompt.classList.add('show');
});

installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) {
        return;
    }
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    console.log(`User response: ${outcome}`);
    deferredPrompt = null;
    installPrompt.classList.remove('show');
});

function closeInstallPrompt() {
    installPrompt.classList.remove('show');
}

// =============================================
// PUSH NOTIFICATIONS
// =============================================
async function requestNotificationPermission() {
    if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        
        if (permission === 'granted') {
            console.log('✅ Notificaciones permitidas');
            showNotification('¡Bienvenido a ZENTER!', 'Las notificaciones están activadas');
            scheduleReminders();
        }
    }
}

function showNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(registration => {
                registration.showNotification(title, {
                    body: body,
                    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="0.9em" font-size="90">⚡</text></svg>',
                    badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="0.9em" font-size="90">⚡</text></svg>',
                    vibrate: [200, 100, 200],
                    tag: 'zenter-notification'
                });
            });
        }
    }
}

function scheduleReminders() {
    // Notificación de buenos días a las 7:00 AM
    const now = new Date();
    const morningReminder = new Date();
    morningReminder.setHours(7, 0, 0, 0);
    
    if (morningReminder > now) {
        const timeUntilMorning = morningReminder - now;
        setTimeout(() => {
            showNotification('Buenos días 🌅', '¡Es hora de comenzar tu día con propósito!');
        }, timeUntilMorning);
    }
}

// Solicitar permisos de notificación después de 5 segundos
setTimeout(() => {
    requestNotificationPermission();
}, 5000);

// =============================================
// PARTICLES ANIMATION
// =============================================
function createParticles() {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${5 + Math.random() * 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        document.body.appendChild(particle);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 0.3; }
        90% { opacity: 0.3; }
        100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
    }
`;
document.head.appendChild(style);
createParticles();

// =============================================
// QUOTES ROTATION (Every 30 seconds)
// =============================================
let currentQuoteIndex = 0;

function updateQuote() {
    const quoteSection = document.getElementById('quoteSection');
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    // Add updating animation
    quoteSection.classList.add('updating');
    
    setTimeout(() => {
        // Get random quote
        currentQuoteIndex = Math.floor(Math.random() * stoicQuotes.length);
        const quote = stoicQuotes[currentQuoteIndex];
        
        // Update content
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = `— ${quote.author}`;
        
        // Remove updating animation
        quoteSection.classList.remove('updating');
    }, 300);
}

// Update quote every 30 seconds
setInterval(updateQuote, 30000);

// =============================================
// DAILY BOOK RECOMMENDATION
// =============================================
function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
}

function updateDailyBook() {
    const dayOfYear = getDayOfYear();
    const bookIndex = dayOfYear % bookRecommendations.length;
    const book = bookRecommendations[bookIndex];
    
    document.getElementById('bookTitle').textContent = book.title;
    document.getElementById('bookAuthor').textContent = book.author;
    document.getElementById('bookDescription').textContent = book.description;
}

// Update book on load
updateDailyBook();

// =============================================
// DATE UPDATE
// =============================================
function updateDate() {
    const dateElement = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('es-ES', options);
}

updateDate();

// =============================================
// MODAL FUNCTIONS
// =============================================
function openModal() {
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('timeInput').value = '09:00';
    document.getElementById('activityInput').value = '';
}

function closeModalOnBackdrop(event) {
    if (event.target === event.currentTarget) {
        closeModal();
    }
}

// =============================================
// ADD ACTIVITY
// =============================================
function addActivity() {
    const time = document.getElementById('timeInput').value;
    const activity = document.getElementById('activityInput').value.trim();

    if (activity === '') {
        alert('Por favor ingresa una actividad');
        return;
    }

    const timeline = document.getElementById('timeline');
    const newItem = document.createElement('div');
    newItem.className = 'timeline-item';
    
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    const shortTime = `${displayHour}:${minutes}`;
    const fullTime = `${shortTime} ${ampm}`;
    
    newItem.innerHTML = `
        <div class="time-dot">${hours}:${minutes}</div>
        <div class="activity-card">
            <div class="activity-title">${activity}</div>
            <div class="activity-time">${fullTime}</div>
        </div>
    `;

    timeline.appendChild(newItem);
    
    // Save to localStorage
    saveActivities();
    
    // Update stats
    updateStats();
    
    closeModal();

    // Smooth scroll to new item
    setTimeout(() => {
        newItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    
    // Show notification
    if (Notification.permission === 'granted') {
        showNotification('Nueva actividad agregada', `${activity} a las ${fullTime}`);
    }
}

function updateStats() {
    const taskCount = document.querySelectorAll('.timeline-item').length;
    document.getElementById('taskCount').textContent = taskCount;
}

// =============================================
// LOCAL STORAGE
// =============================================
function saveActivities() {
    const timeline = document.getElementById('timeline');
    const activities = [];
    
    timeline.querySelectorAll('.timeline-item').forEach(item => {
        const time = item.querySelector('.time-dot').textContent;
        const title = item.querySelector('.activity-title').textContent;
        const timeRange = item.querySelector('.activity-time').textContent;
        
        activities.push({ time, title, timeRange });
    });
    
    localStorage.setItem('zenterActivities', JSON.stringify(activities));
}

function loadActivities() {
    const saved = localStorage.getItem('zenterActivities');
    
    if (saved) {
        const activities = JSON.parse(saved);
        const timeline = document.getElementById('timeline');
        timeline.innerHTML = '';
        
        activities.forEach(activity => {
            const newItem = document.createElement('div');
            newItem.className = 'timeline-item';
            newItem.innerHTML = `
                <div class="time-dot">${activity.time}</div>
                <div class="activity-card">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${activity.timeRange}</div>
                </div>
            `;
            timeline.appendChild(newItem);
        });
        
        updateStats();
    }
}

// Load activities on page load
loadActivities();

// =============================================
// KEYBOARD SHORTCUTS
// =============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
    if (e.key === 'Enter' && document.getElementById('modal').classList.contains('active')) {
        addActivity();
    }
});

// =============================================
// TOUCH GESTURES (Pull to refresh disabled)
// =============================================
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY;
    const touchDiff = touchY - touchStartY;
    
    // Prevent pull-to-refresh when scrolled to top
    if (touchDiff > 0 && window.scrollY === 0) {
        e.preventDefault();
    }
}, { passive: false });

console.log('✅ ZENTER App loaded successfully!');