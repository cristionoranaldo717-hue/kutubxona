// Professional Features for Smart Library

class LibraryPro {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        this.initializeUserData();
    }
    
    initializeUserData() {
        if (!this.currentUser) return;
        
        const userId = this.currentUser.firstName + this.currentUser.lastName;
        
        // Initialize user reading data
        if (!localStorage.getItem(`userData_${userId}`)) {
            const userData = {
                readingProgress: {},
                bookmarks: {},
                notes: {},
                ratings: {},
                reviews: {},
                readingGoals: {
                    daily: 30, // minutes
                    monthly: 5  // books
                },
                achievements: [],
                readingLists: [],
                statistics: {
                    totalBooksRead: 0,
                    totalMinutesRead: 0,
                    currentStreak: 0,
                    longestStreak: 0
                }
            };
            localStorage.setItem(`userData_${userId}`, JSON.stringify(userData));
        }
    }
    
    getUserData() {
        const userId = this.currentUser.firstName + this.currentUser.lastName;
        return JSON.parse(localStorage.getItem(`userData_${userId}`)) || {};
    }
    
    saveUserData(data) {
        const userId = this.currentUser.firstName + this.currentUser.lastName;
        localStorage.setItem(`userData_${userId}`, JSON.stringify(data));
    }
    
    // Reading Progress
    updateReadingProgress(bookId, progress) {
        const userData = this.getUserData();
        userData.readingProgress[bookId] = {
            progress: progress,
            lastRead: new Date().toISOString(),
            timeSpent: (userData.readingProgress[bookId]?.timeSpent || 0) + 1
        };
        this.saveUserData(userData);
        this.checkAchievements();
    }
    
    getReadingProgress(bookId) {
        const userData = this.getUserData();
        return userData.readingProgress[bookId] || { progress: 0, timeSpent: 0 };
    }
    
    // Bookmarks
    addBookmark(bookId, position, text) {
        const userData = this.getUserData();
        if (!userData.bookmarks[bookId]) {
            userData.bookmarks[bookId] = [];
        }
        userData.bookmarks[bookId].push({
            id: Date.now(),
            position: position,
            text: text,
            createdAt: new Date().toISOString()
        });
        this.saveUserData(userData);
        return true;
    }
    
    getBookmarks(bookId) {
        const userData = this.getUserData();
        return userData.bookmarks[bookId] || [];
    }
    
    removeBookmark(bookId, bookmarkId) {
        const userData = this.getUserData();
        if (userData.bookmarks[bookId]) {
            userData.bookmarks[bookId] = userData.bookmarks[bookId].filter(b => b.id !== bookmarkId);
            this.saveUserData(userData);
        }
    }
    
    // Notes
    addNote(bookId, note, color = 'yellow') {
        const userData = this.getUserData();
        if (!userData.notes[bookId]) {
            userData.notes[bookId] = [];
        }
        userData.notes[bookId].push({
            id: Date.now(),
            text: note,
            color: color,
            createdAt: new Date().toISOString()
        });
        this.saveUserData(userData);
    }
    
    getNotes(bookId) {
        const userData = this.getUserData();
        return userData.notes[bookId] || [];
    }
    
    // Ratings
    rateBook(bookId, rating) {
        const userData = this.getUserData();
        userData.ratings[bookId] = {
            rating: rating,
            ratedAt: new Date().toISOString()
        };
        this.saveUserData(userData);
        
        // Update global ratings
        this.updateGlobalRating(bookId, rating);
    }
    
    updateGlobalRating(bookId, rating) {
        let globalRatings = JSON.parse(localStorage.getItem('globalRatings')) || {};
        if (!globalRatings[bookId]) {
            globalRatings[bookId] = { total: 0, count: 0, average: 0 };
        }
        globalRatings[bookId].total += rating;
        globalRatings[bookId].count += 1;
        globalRatings[bookId].average = (globalRatings[bookId].total / globalRatings[bookId].count).toFixed(1);
        localStorage.setItem('globalRatings', JSON.stringify(globalRatings));
    }
    
    getBookRating(bookId) {
        const globalRatings = JSON.parse(localStorage.getItem('globalRatings')) || {};
        return globalRatings[bookId] || { average: 0, count: 0 };
    }
    
    // Reviews
    addReview(bookId, review) {
        const userData = this.getUserData();
        userData.reviews[bookId] = {
            text: review,
            createdAt: new Date().toISOString()
        };
        this.saveUserData(userData);
        
        // Add to global reviews
        let globalReviews = JSON.parse(localStorage.getItem('globalReviews')) || {};
        if (!globalReviews[bookId]) {
            globalReviews[bookId] = [];
        }
        globalReviews[bookId].push({
            user: this.currentUser.fullName,
            text: review,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('globalReviews', JSON.stringify(globalReviews));
    }
    
    getReviews(bookId) {
        const globalReviews = JSON.parse(localStorage.getItem('globalReviews')) || {};
        return globalReviews[bookId] || [];
    }
    
    // Reading Lists
    createReadingList(name, description) {
        const userData = this.getUserData();
        userData.readingLists.push({
            id: Date.now(),
            name: name,
            description: description,
            books: [],
            createdAt: new Date().toISOString()
        });
        this.saveUserData(userData);
    }
    
    addToReadingList(listId, bookId) {
        const userData = this.getUserData();
        const list = userData.readingLists.find(l => l.id === listId);
        if (list && !list.books.includes(bookId)) {
            list.books.push(bookId);
            this.saveUserData(userData);
        }
    }
    
    // Statistics
    updateStatistics(minutesRead) {
        const userData = this.getUserData();
        userData.statistics.totalMinutesRead += minutesRead;
        
        // Update streak
        const today = new Date().toDateString();
        const lastRead = userData.statistics.lastReadDate;
        
        if (lastRead !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            if (lastRead === yesterday) {
                userData.statistics.currentStreak += 1;
            } else {
                userData.statistics.currentStreak = 1;
            }
            userData.statistics.lastReadDate = today;
            
            if (userData.statistics.currentStreak > userData.statistics.longestStreak) {
                userData.statistics.longestStreak = userData.statistics.currentStreak;
            }
        }
        
        this.saveUserData(userData);
    }
    
    getStatistics() {
        const userData = this.getUserData();
        return userData.statistics;
    }
    
    // Achievements
    checkAchievements() {
        const userData = this.getUserData();
        const achievements = [
            { id: 'first_book', name: 'Birinchi kitob', condition: () => Object.keys(userData.readingProgress).length >= 1 },
            { id: 'bookworm', name: 'Kitobxon', condition: () => userData.statistics.totalBooksRead >= 5 },
            { id: 'dedicated', name: 'Sodiq o\'quvchi', condition: () => userData.statistics.currentStreak >= 7 },
            { id: 'reviewer', name: 'Sharh yozuvchi', condition: () => Object.keys(userData.reviews).length >= 3 },
            { id: 'marathon', name: 'Marafon', condition: () => userData.statistics.totalMinutesRead >= 300 }
        ];
        
        achievements.forEach(achievement => {
            if (achievement.condition() && !userData.achievements.includes(achievement.id)) {
                userData.achievements.push(achievement.id);
                this.showAchievementNotification(achievement.name);
            }
        });
        
        this.saveUserData(userData);
    }
    
    showAchievementNotification(name) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <i class="fas fa-trophy"></i>
                <div>
                    <h5>Yangi yutuq!</h5>
                    <p>${name}</p>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => notification.remove(), 5000);
    }
}

// Initialize
window.libraryPro = new LibraryPro();
