// Check authentication
const currentUser = checkAuth('user');
if (currentUser) {
    document.getElementById('userName').textContent = currentUser.fullName;
    const initials = currentUser.firstName[0] + currentUser.lastName[0];
    document.getElementById('userAvatar').textContent = initials.toUpperCase();
}

// Sample Books Data
const booksData = [
    {
        id: 1,
        title: "O'tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
        description: "O'zbek adabiyotining eng yaxshi asarlaridan biri. XIX asr oxiri va XX asr boshidagi Toshkent hayotini tasvirlaydi.",
        audioAvailable: true,
        content: getBookContent("O'tkan kunlar").content
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qahhor",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        description: "Hayotiy voqealar asosida yozilgan hikoya. Oddiy odamlarning hayoti va ularning muammolari haqida.",
        audioAvailable: true,
        content: getBookContent("Mehrobdan chayon").content
    },
    {
        id: 3,
        title: "Ikki eshik orasi",
        author: "O'tkir Hoshimov",
        category: "fiction",
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
        description: "Zamonaviy o'zbek adabiyotining durdonasi. Oila munosabatlari va hayotiy qadriyatlar haqida.",
        audioAvailable: false,
        content: getBookContent("Ikki eshik orasi").content
    },
    {
        id: 4,
        title: "Python dasturlash",
        author: "John Smith",
        category: "tech",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
        description: "Python dasturlash tilini o'rganish uchun to'liq qo'llanma. Boshlanuvchilar uchun ideal.",
        audioAvailable: true,
        content: getBookContent("Python dasturlash").content
    },
    {
        id: 5,
        title: "O'zbekiston tarixi",
        author: "Hamid Ziyoyev",
        category: "history",
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400",
        description: "O'zbekiston tarixining qiziqarli sahifalari. Qadimgi davrlardan hozirgi kungacha.",
        audioAvailable: false,
        content: getBookContent("O'zbekiston tarixi").content
    },
    {
        id: 6,
        title: "Biznes asoslari",
        author: "Robert Kiyosaki",
        category: "business",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        description: "Muvaffaqiyatli biznes qurish yo'llari. Moliyaviy erkinlikka erishish sirlari.",
        audioAvailable: true,
        content: getBookContent("Biznes asoslari").content
    },
    {
        id: 7,
        title: "Fizika dunyosi",
        author: "Albert Einstein",
        category: "science",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400",
        description: "Fizika qonunlari va kashfiyotlar. Koinotning sirlari va tabiat qonunlari.",
        audioAvailable: false,
        content: getBookContent("Fizika dunyosi").content
    },
    {
        id: 8,
        title: "Bolalar uchun ertaklar",
        author: "Cho'lpon",
        category: "children",
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400",
        description: "Qiziqarli va ibratli ertaklar. Bolalar uchun foydali hikoyalar.",
        audioAvailable: true,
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

// Display books
function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;
    
    if (books.length === 0) {
        booksGrid.innerHTML = '<div class="col-12 text-center py-5"><h5>Kitob topilmadi</h5></div>';
        return;
    }
    
    booksGrid.innerHTML = books.map(book => `
        <div class="col-md-3 col-sm-6 mb-4">
            <div class="book-card" onclick="openBook(${book.id})">
                <img src="${book.image}" alt="${book.title}">
                <div class="book-card-body">
                    <h5 class="book-title">${book.title}</h5>
                    <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
                    <div class="book-actions">
                        <button class="btn-read" onclick="event.stopPropagation(); readBook(${book.id})">
                            <i class="fas fa-book-open"></i> O'qish
                        </button>
                        ${book.audioAvailable ? `
                            <button class="btn-listen" onclick="event.stopPropagation(); listenBook(${book.id})">
                                <i class="fas fa-headphones"></i> Tinglash
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `).join('');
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
            loadBooks('all');
            break;
        case 'library':
            loadBooks('all');
            break;
        case 'favorites':
            loadFavorites();
            break;
        case 'history':
            loadHistory();
            break;
        case 'audiobooks':
            loadAudioBooks();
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

function loadAudioBooks() {
    const books = JSON.parse(localStorage.getItem('books')) || booksData;
    const audioBooks = books.filter(book => book.audioAvailable);
    displayBooks(audioBooks);
}

// Initial load
loadBooks();
