// Particles Animation
function createParticles() {
    const particles = document.getElementById('particles');
    if (!particles) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
        particles.appendChild(particle);
    }
}

createParticles();

// User Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        
        if (firstName && lastName) {
            const user = {
                firstName: firstName,
                lastName: lastName,
                fullName: `${firstName} ${lastName}`,
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Animation before redirect
            document.querySelector('.login-box').style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => {
                window.location.href = 'user-dashboard.html';
            }, 500);
        }
    });
}

// Admin Modal
const adminToggle = document.getElementById('adminToggle');
const adminModal = document.getElementById('adminModal');
const closeModal = document.querySelector('.close-modal');

if (adminToggle) {
    adminToggle.addEventListener('click', function(e) {
        e.preventDefault();
        adminModal.style.display = 'block';
    });
}

if (closeModal) {
    closeModal.addEventListener('click', function() {
        adminModal.style.display = 'none';
    });
}

window.addEventListener('click', function(e) {
    if (e.target === adminModal) {
        adminModal.style.display = 'none';
    }
});

// Admin Login
const adminLoginForm = document.getElementById('adminLoginForm');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        
        // Simple admin check (in real app, use backend)
        if (username === 'admin' && password === 'admin123') {
            const admin = {
                username: username,
                role: 'admin',
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem('currentAdmin', JSON.stringify(admin));
            window.location.href = 'admin-dashboard.html';
        } else {
            alert('Login yoki parol xato!');
        }
    });
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAdmin');
    window.location.href = 'index.html';
}

// Check if user is logged in
function checkAuth(requiredRole = 'user') {
    const user = localStorage.getItem('currentUser');
    const admin = localStorage.getItem('currentAdmin');
    
    if (requiredRole === 'admin' && !admin) {
        window.location.href = 'index.html';
        return null;
    }
    
    if (requiredRole === 'user' && !user) {
        window.location.href = 'index.html';
        return null;
    }
    
    return requiredRole === 'admin' ? JSON.parse(admin) : JSON.parse(user);
}
