// Check authentication
const currentUser = checkAuth('user');
if (currentUser) {
    document.getElementById('userName').textContent = currentUser.fullName;
    const initials = currentUser.firstName[0] + currentUser.lastName[0];
    document.getElementById('userAvatar').textContent = initials.toUpperCase();
}

// Sample Books Data with content
const booksData = [
    {
        id: 1,
        title: "O'tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
        description: "O'zbek adabiyotining eng yaxshi asarlaridan biri. XIX asr oxiri va XX asr boshidagi Toshkent hayotini tasvirlaydi.",
        content: getBookContent("O'tkan kunlar").content
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qahhor",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        description: "Hayotiy voqealar asosida yozilgan hikoya. Oddiy odamlarning hayoti va ularning muammolari haqida.",
        content: getBookContent("Mehrobdan chayon").content
    },
    {
        id: 3,
        title: "Ikki eshik orasi",
        author: "O'tkir Hoshimov",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
        description: "Zamonaviy o'zbek adabiyotining durdonasi. Oila munosabatlari va hayotiy qadriyatlar haqida.",
        content: getBookContent("Ikki eshik orasi").content
    },
    {
        id: 4,
        title: "Python dasturlash",
        author: "John Smith",
        category: "tech",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
        description: "Python dasturlash tilini o'rganish uchun to'liq qo'llanma. Boshlanuvchilar uchun ideal.",
        content: getBookContent("Python dasturlash").content
    },
    {
        id: 5,
        title: "O'zbekiston tarixi",
        author: "Hamid Ziyoyev",
        category: "history",
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400",
        description: "O'zbekiston tarixining qiziqarli sahifalari. Qadimgi davrlardan hozirgi kungacha.",
        content: getBookContent("O'zbekiston tarixi").content
    },
    {
        id: 6,
        title: "Biznes asoslari",
        author: "Robert Kiyosaki",
        category: "business",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        description: "Muvaffaqiyatli biznes qurish yo'llari. Moliyaviy erkinlikka erishish sirlari.",
        content: getBookContent("Biznes asoslari").content
    },
    {
        id: 7,
        title: "Fizika dunyosi",
        author: "Albert Einstein",
        category: "science",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400",
        description: "Fizika qonunlari va kashfiyotlar. Koinotning sirlari va tabiat qonunlari.",
        content: getBookContent("Fizika dunyosi").content
    },
    {
        id: 8,
        title: "Bolalar uchun ertaklar",
        author: "Cho'lpon",
        category: "children",
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400",
        description: "Qiziqarli va ibratli ertaklar. Bolalar uchun foydali hikoyalar.",
        content: getBookContent("Bolalar uchun ertaklar").content
    }
];

// Save books to localStorage
if (!localStorage.getItem('books')) {
    localStorage.setItem('books', JSON.stringify(booksData));
}

// Load books from localStorage
function loadBooks(category = 'all', searchTerm = '') {
    let books = JSON.parse(localStorage.getItem('books')) || booksData;
    
    // Filter by category
    if (category !== 'all') {
        books = books.filter(book => book.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        books = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    displayBooks(books);
}

// Display books with ratings
function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;
    
    if (books.length === 0) {
        booksGrid.innerHTML = '<div class="col-12 text-center py-5"><h5>Kitob topilmadi</h5></div>';
        return;
    }
    
    booksGrid.innerHTML = books.map((book, index) => `
        <div class="col-md-3 col-sm-6 mb-4 animate-fade-in-up stagger-${(index % 8) + 1}">
            <div class="card h-100 book-card shadow-sm hover-lift" onclick="openBook(${book.id})">
                <img src="${book.image}" alt="${book.title}" class="card-img-top">
                <div class="card-body text-center">
                    <h5 class="card-title fw-bold text-truncate">${book.title}</h5>
                    <p class="card-text text-muted small">
                        <i class="fas fa-user"></i> ${book.author}
                    </p>
                    <div class="book-rating mb-2">
                        ${generateStarsForCard(book.id)}
                    </div>
                    <button class="btn btn-primary btn-sm w-100 btn-ripple" onclick="event.stopPropagation(); readBook(${book.id})">
                        <i class="fas fa-book-open"></i> O'qishni boshlash
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStarsForCard(bookId) {
    const globalRatings = JSON.parse(localStorage.getItem('globalRatings')) || {};
    const rating = globalRatings[bookId] || { average: 0, count: 0 };
    
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating.average)) {
            stars += '<i class="fas fa-star text-warning"></i>';
        } else {
            stars += '<i class="far fa-star text-warning"></i>';
        }
    }
    
    return `<small>${stars} (${rating.count})</small>`;
}

// Category filter
document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', function() {
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        
        const category = this.getAttribute('data-category');
        loadBooks(category);
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const category = document.querySelector('.category-pill.active').getAttribute('data-category');
        loadBooks(category, this.value);
    });
}

// Open book details
function openBook(bookId) {
    localStorage.setItem('currentBookId', bookId);
    window.location.href = 'book-reader-pro.html';
}

// Read book
function readBook(bookId) {
    localStorage.setItem('currentBookId', bookId);
    window.location.href = 'book-reader-pro.html';
}

// Sidebar navigation
document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        const section = this.getAttribute('data-section');
        handleSectionChange(section);
    });
});

function handleSectionChange(section) {
    switch(section) {
        case 'home':
        case 'library':
            loadBooks('all');
            break;
        case 'favorites':
            loadFavorites();
            break;
        case 'history':
            loadHistory();
            break;
        case 'statistics':
            showStatistics();
            break;
    }
}

function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const books = JSON.parse(localStorage.getItem('books')) || booksData;
    const favoriteBooks = books.filter(book => favorites.includes(book.id));
    displayBooks(favoriteBooks);
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('readHistory')) || [];
    const books = JSON.parse(localStorage.getItem('books')) || booksData;
    const historyBooks = books.filter(book => history.includes(book.id));
    displayBooks(historyBooks);
}

function showStatistics() {
    if (window.libraryPro) {
        const stats = libraryPro.getStatistics();
        const booksGrid = document.getElementById('booksGrid');
        
        booksGrid.innerHTML = `
            <div class="col-12">
                <div class="card">
                    <div class="card-body">
                        <h4 class="mb-4"><i class="fas fa-chart-line"></i> Statistika</h4>
                        <div class="row">
                            <div class="col-md-3 mb-3">
                                <div class="stat-box">
                                    <i class="fas fa-book fa-2x text-primary mb-2"></i>
                                    <h3>${stats.totalBooksRead || 0}</h3>
                                    <p>O'qilgan kitoblar</p>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="stat-box">
                                    <i class="fas fa-clock fa-2x text-success mb-2"></i>
                                    <h3>${stats.totalMinutesRead || 0}</h3>
                                    <p>O'qish vaqti (daqiqa)</p>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="stat-box">
                                    <i class="fas fa-fire fa-2x text-danger mb-2"></i>
                                    <h3>${stats.currentStreak || 0}</h3>
                                    <p>Joriy seriya (kun)</p>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="stat-box">
                                    <i class="fas fa-trophy fa-2x text-warning mb-2"></i>
                                    <h3>${stats.longestStreak || 0}</h3>
                                    <p>Eng uzun seriya</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Initial load
loadBooks();
