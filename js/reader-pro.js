// Professional Reader JavaScript

// Check authentication
checkAuth('user');

// Get current book
const bookId = parseInt(localStorage.getItem('currentBookId'));
const books = JSON.parse(localStorage.getItem('books')) || [];
const currentBook = books.find(b => b.id === bookId);

if (!currentBook) {
    window.location.href = 'user-dashboard.html';
}

// Initialize
let currentFontSize = 18;
let readingStartTime = Date.now();
let selectedRating = 0;

// Display book info
document.getElementById('bookTitle').textContent = currentBook.title;
document.getElementById('navBookTitle').textContent = currentBook.title;
document.getElementById('bookAuthor').textContent = currentBook.author;
document.getElementById('navBookAuthor').textContent = currentBook.author;

// Load book content
const bookContentData = getBookContent(currentBook.title);
let bookContent = currentBook.content || bookContentData.content;
document.getElementById('bookText').innerHTML = bookContent;

// Load and display rating
loadBookRating();

// Load reading progress
loadReadingProgress();

// Track reading time
setInterval(() => {
    libraryPro.updateStatistics(1);
}, 60000); // Every minute

// Scroll tracking for progress
window.addEventListener('scroll', updateReadingProgress);

function updateReadingProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    const progress = Math.min(100, Math.round((scrollTop / (documentHeight - windowHeight)) * 100));
    
    document.getElementById('topProgressBar').style.width = progress + '%';
    document.getElementById('progressText').textContent = progress + '%';
    
    // Save progress
    libraryPro.updateReadingProgress(bookId, progress);
}

function loadReadingProgress() {
    const progress = libraryPro.getReadingProgress(bookId);
    if (progress.progress > 0) {
        // Scroll to saved position
        const documentHeight = document.documentElement.scrollHeight;
        const windowHeight = window.innerHeight;
        const scrollPosition = (progress.progress / 100) * (documentHeight - windowHeight);
        window.scrollTo(0, scrollPosition);
    }
}

// Font size control
function changeFontSize(change) {
    currentFontSize += change;
    if (currentFontSize < 14) currentFontSize = 14;
    if (currentFontSize > 28) currentFontSize = 28;
    
    document.getElementById('bookText').style.fontSize = currentFontSize + 'px';
    document.getElementById('fontSizeDisplay').textContent = currentFontSize + 'px';
}

// Font family
function changeFontFamily() {
    const fontFamily = document.getElementById('fontFamily').value;
    document.getElementById('bookText').style.fontFamily = fontFamily;
}

// Line height
function changeLineHeight() {
    const lineHeight = document.getElementById('lineHeight').value;
    document.getElementById('bookText').style.lineHeight = lineHeight;
}

// Dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    document.getElementById('darkMode').checked = true;
}

// Bookmarks
function toggleBookmark() {
    const panel = document.getElementById('sidePanel');
    const panelContent = document.getElementById('panelContent');
    
    document.getElementById('panelTitle').textContent = 'Xatcho\'plar';
    
    const bookmarks = libraryPro.getBookmarks(bookId);
    
    if (bookmarks.length === 0) {
        panelContent.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="fas fa-bookmark fa-3x mb-3"></i>
                <p>Hali xatcho'p qo'shilmagan</p>
                <button class="btn btn-primary btn-sm" onclick="addBookmark()">
                    <i class="fas fa-plus"></i> Xatcho'p qo'shish
                </button>
            </div>
        `;
    } else {
        panelContent.innerHTML = `
            <button class="btn btn-primary btn-sm w-100 mb-3" onclick="addBookmark()">
                <i class="fas fa-plus"></i> Yangi xatcho'p
            </button>
            ${bookmarks.map(bookmark => `
                <div class="bookmark-item" onclick="scrollToBookmark(${bookmark.position})">
                    <div class="bookmark-text">${bookmark.text.substring(0, 100)}...</div>
                    <div class="bookmark-date">
                        <i class="fas fa-clock"></i> ${new Date(bookmark.createdAt).toLocaleDateString('uz-UZ')}
                    </div>
                </div>
            `).join('')}
        `;
    }
    
    panel.classList.toggle('active');
}

function addBookmark() {
    const scrollPosition = window.pageYOffset;
    const selection = window.getSelection().toString();
    const text = selection || 'Xatcho\'p ' + new Date().toLocaleTimeString('uz-UZ');
    
    libraryPro.addBookmark(bookId, scrollPosition, text);
    toggleBookmark(); // Refresh
}

function scrollToBookmark(position) {
    window.scrollTo({ top: position, behavior: 'smooth' });
    closeSidePanel();
}

// Notes
function toggleNotes() {
    const panel = document.getElementById('sidePanel');
    const panelContent = document.getElementById('panelContent');
    
    document.getElementById('panelTitle').textContent = 'Izohlar';
    
    const notes = libraryPro.getNotes(bookId);
    
    if (notes.length === 0) {
        panelContent.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="fas fa-sticky-note fa-3x mb-3"></i>
                <p>Hali izoh qo'shilmagan</p>
                <button class="btn btn-primary btn-sm" onclick="addNote()">
                    <i class="fas fa-plus"></i> Izoh qo'shish
                </button>
            </div>
        `;
    } else {
        panelContent.innerHTML = `
            <button class="btn btn-primary btn-sm w-100 mb-3" onclick="addNote()">
                <i class="fas fa-plus"></i> Yangi izoh
            </button>
            ${notes.map(note => `
                <div class="note-item ${note.color}">
                    <div class="note-text">${note.text}</div>
                    <small class="text-muted">
                        <i class="fas fa-clock"></i> ${new Date(note.createdAt).toLocaleDateString('uz-UZ')}
                    </small>
                </div>
            `).join('')}
        `;
    }
    
    panel.classList.toggle('active');
}

function addNote() {
    const noteText = prompt('Izoh yozing:');
    if (noteText) {
        libraryPro.addNote(bookId, noteText, 'yellow');
        toggleNotes(); // Refresh
    }
}

// Settings
function toggleSettings() {
    document.getElementById('settingsPanel').classList.toggle('active');
}

function closeSidePanel() {
    document.getElementById('sidePanel').classList.remove('active');
    document.getElementById('settingsPanel').classList.remove('active');
}

// Rating
function loadBookRating() {
    const rating = libraryPro.getBookRating(bookId);
    const starsHtml = generateStars(rating.average);
    
    document.getElementById('bookStars').innerHTML = starsHtml;
    document.getElementById('ratingText').textContent = rating.average || '0.0';
    document.getElementById('ratingCount').textContent = `(${rating.count} baho)`;
}

function generateStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            html += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            html += '<i class="fas fa-star-half-alt"></i>';
        } else {
            html += '<i class="far fa-star"></i>';
        }
    }
    return html;
}

function showRatingModal() {
    const modal = new bootstrap.Modal(document.getElementById('ratingModal'));
    modal.show();
    
    // Setup rating stars
    const stars = document.querySelectorAll('#ratingStarsInput i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            updateRatingStars(selectedRating);
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            updateRatingStars(rating);
        });
    });
    
    document.getElementById('ratingStarsInput').addEventListener('mouseleave', function() {
        updateRatingStars(selectedRating);
    });
}

function updateRatingStars(rating) {
    const stars = document.querySelectorAll('#ratingStarsInput i');
    const labels = ['Juda yomon', 'Yomon', 'O\'rtacha', 'Yaxshi', 'A\'lo'];
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });
    
    document.getElementById('ratingLabel').textContent = rating > 0 ? labels[rating - 1] : 'Yulduzni tanlang';
}

function submitRating() {
    if (selectedRating === 0) {
        alert('Iltimos, baholang!');
        return;
    }
    
    libraryPro.rateBook(bookId, selectedRating);
    
    const reviewText = document.getElementById('reviewText').value;
    if (reviewText) {
        libraryPro.addReview(bookId, reviewText);
    }
    
    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('ratingModal')).hide();
    
    // Reload rating
    loadBookRating();
    
    // Show success
    showNotification('✅ Rahmat! Bahoyingiz qabul qilindi', 'success');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 100px; right: 30px; z-index: 10000; min-width: 300px;';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// Save reading session on page unload
window.addEventListener('beforeunload', () => {
    const timeSpent = Math.floor((Date.now() - readingStartTime) / 60000);
    if (timeSpent > 0) {
        libraryPro.updateStatistics(timeSpent);
    }
});

// Add to reading history
let history = JSON.parse(localStorage.getItem('readHistory')) || [];
if (!history.includes(bookId)) {
    history.push(bookId);
    localStorage.setItem('readHistory', JSON.stringify(history));
}
