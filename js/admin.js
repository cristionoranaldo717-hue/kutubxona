// Check admin authentication
checkAuth('admin');

// Load statistics
function loadStats() {
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    document.getElementById('totalBooks').textContent = books.length;
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalAudio').textContent = books.filter(b => b.audioAvailable).length;
    document.getElementById('totalViews').textContent = Math.floor(Math.random() * 1000) + 500;
}

// Add book form
document.getElementById('addBookForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const title = document.getElementById('bookTitle').value;
    
    // Get content from database
    const bookContentData = getBookContent(title);
    
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: title,
        author: document.getElementById('bookAuthor').value,
        category: document.getElementById('bookCategory').value,
        image: document.getElementById('bookImage').value || 'https://via.placeholder.com/400x600?text=No+Image',
        description: document.getElementById('bookDescription').value,
        audioAvailable: document.getElementById('audioAvailable').checked,
        content: bookContentData.content // Save content
    };
    
    books.push(newBook);
    localStorage.setItem('books', JSON.stringify(books));
    
    // Show success message
    showNotification('✅ Kitob muvaffaqiyatli qo\'shildi!', 'success');
    
    // Reset form
    this.reset();
    
    // Update stats
    loadStats();
    
    // If books list is visible, reload it
    if (document.getElementById('booksListSection').style.display !== 'none') {
        loadBooksList();
    }
});

// Load books list
function loadBooksList() {
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const tbody = document.getElementById('booksTableBody');
    
    tbody.innerHTML = books.map(book => `
        <tr>
            <td>${book.id}</td>
            <td><img src="${book.image}" alt="${book.title}" style="width: 50px; height: 70px; object-fit: cover; border-radius: 5px;"></td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td><span class="badge bg-primary">${getCategoryName(book.category)}</span></td>
            <td>${book.audioAvailable ? '<i class="fas fa-check text-success"></i>' : '<i class="fas fa-times text-danger"></i>'}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editBook(${book.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        'fiction': 'Badiiy',
        'science': 'Ilmiy',
        'history': 'Tarix',
        'tech': 'Texnologiya',
        'business': 'Biznes',
        'children': 'Bolalar'
    };
    return categories[category] || category;
}

// Edit book
function editBook(bookId) {
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const book = books.find(b => b.id === bookId);
    
    if (book) {
        document.getElementById('bookTitle').value = book.title;
        document.getElementById('bookAuthor').value = book.author;
        document.getElementById('bookCategory').value = book.category;
        document.getElementById('bookImage').value = book.image;
        document.getElementById('bookDescription').value = book.description;
        document.getElementById('audioAvailable').checked = book.audioAvailable;
        
        // Change form to edit mode
        const form = document.getElementById('addBookForm');
        form.onsubmit = function(e) {
            e.preventDefault();
            
            book.title = document.getElementById('bookTitle').value;
            book.author = document.getElementById('bookAuthor').value;
            book.category = document.getElementById('bookCategory').value;
            book.image = document.getElementById('bookImage').value;
            book.description = document.getElementById('bookDescription').value;
            book.audioAvailable = document.getElementById('audioAvailable').checked;
            
            localStorage.setItem('books', JSON.stringify(books));
            alert('Kitob muvaffaqiyatli yangilandi!');
            
            form.reset();
            loadBooksList();
            loadStats();
            
            // Reset form to add mode
            form.onsubmit = null;
            location.reload();
        };
        
        // Show add book section
        showSection('add-book');
    }
}

// Delete book
function deleteBook(bookId) {
    if (confirm('Rostdan ham bu kitobni o\'chirmoqchimisiz?')) {
        let books = JSON.parse(localStorage.getItem('books')) || [];
        books = books.filter(b => b.id !== bookId);
        localStorage.setItem('books', JSON.stringify(books));
        
        loadBooksList();
        loadStats();
        alert('Kitob o\'chirildi!');
    }
}

// Sidebar navigation
document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        const section = this.getAttribute('data-section');
        showSection(section);
    });
});

function showSection(section) {
    // Hide all sections
    document.getElementById('addBookSection').style.display = 'none';
    document.getElementById('booksListSection').style.display = 'none';
    
    switch(section) {
        case 'dashboard':
            document.getElementById('addBookSection').style.display = 'block';
            break;
        case 'books':
            document.getElementById('booksListSection').style.display = 'block';
            loadBooksList();
            break;
        case 'add-book':
            document.getElementById('addBookSection').style.display = 'block';
            break;
    }
}

// Initial load
loadStats();


// Auto-fill book data based on title
function autoFillBookData() {
    const title = document.getElementById('bookTitle').value.trim();
    
    if (title.length < 3) return;
    
    // Check if book exists in content database
    const bookData = getBookContent(title);
    
    if (bookData && bookData.author !== "Noma'lum") {
        // Auto-fill author
        const authorInput = document.getElementById('bookAuthor');
        if (!authorInput.value || authorInput.value === '') {
            authorInput.value = bookData.author;
            authorInput.style.background = '#d1fae5'; // Light green
            setTimeout(() => {
                authorInput.style.background = '';
            }, 1000);
        }
        
        // Auto-fill category
        const categorySelect = document.getElementById('bookCategory');
        if (categorySelect.value === 'fiction' || !categorySelect.value) {
            categorySelect.value = bookData.category;
            categorySelect.style.background = '#d1fae5';
            setTimeout(() => {
                categorySelect.style.background = '';
            }, 1000);
        }
        
        // Auto-fill description
        const descriptionInput = document.getElementById('bookDescription');
        if (!descriptionInput.value || descriptionInput.value === '') {
            descriptionInput.value = bookData.description;
            descriptionInput.style.background = '#d1fae5';
            setTimeout(() => {
                descriptionInput.style.background = '';
            }, 1000);
        }
        
        // Show success message
        showNotification('✅ Ma\'lumotlar avtomatik to\'ldirildi!', 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}


// AI Content Generation
async function generateAIContent() {
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const category = document.getElementById('bookCategory').value;
    
    if (!title || !author) {
        alert('⚠️ Iltimos, kitob nomi va muallifni kiriting!');
        return;
    }
    
    // Show loading
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI ishlayapti...';
    btn.disabled = true;
    
    try {
        // Generate content using AI
        const result = await bookAI.generateContentDemo(title, author, category);
        
        // Fill description
        document.getElementById('bookDescription').value = result.description;
        document.getElementById('bookDescription').style.background = '#d1fae5';
        
        // Store content temporarily
        window.tempBookContent = result.content;
        
        // Show success
        showNotification('✅ AI muvaffaqiyatli kontent yaratdi!', 'success');
        
        setTimeout(() => {
            document.getElementById('bookDescription').style.background = '';
        }, 2000);
        
    } catch (error) {
        console.error('AI xatosi:', error);
        showNotification('❌ AI xatosi yuz berdi. Qaytadan urinib ko\'ring.', 'danger');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// Update add book form to include AI content
const originalFormSubmit = document.getElementById('addBookForm').onsubmit;
document.getElementById('addBookForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const title = document.getElementById('bookTitle').value;
    
    // Get content - either from AI or from database
    let bookContent = window.tempBookContent || getBookContent(title).content;
    
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: title,
        author: document.getElementById('bookAuthor').value,
        category: document.getElementById('bookCategory').value,
        image: document.getElementById('bookImage').value || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        description: document.getElementById('bookDescription').value,
        audioAvailable: document.getElementById('audioAvailable').checked,
        content: bookContent,
        createdBy: 'admin',
        createdAt: new Date().toISOString()
    };
    
    books.push(newBook);
    localStorage.setItem('books', JSON.stringify(books));
    
    // Clear temp content
    window.tempBookContent = null;
    
    // Show success message
    showNotification('✅ Kitob muvaffaqiyatli qo\'shildi!', 'success');
    
    // Reset form
    this.reset();
    document.getElementById('bookDescription').style.background = '';
    
    // Update stats
    loadStats();
    
    // If books list is visible, reload it
    if (document.getElementById('booksListSection').style.display !== 'none') {
        loadBooksList();
    }
});

// AI Settings Modal
function showAISettings() {
    document.getElementById('aiSettingsModal').style.display = 'block';
    
    // Load saved settings
    const provider = localStorage.getItem('aiProvider') || 'demo';
    const apiKey = localStorage.getItem('aiApiKey') || '';
    
    document.getElementById('aiProvider').value = provider;
    document.getElementById('aiApiKey').value = apiKey;
    
    // Show/hide API key field
    toggleApiKeyField();
}

function closeAISettings() {
    document.getElementById('aiSettingsModal').style.display = 'none';
}

function saveAISettings() {
    const provider = document.getElementById('aiProvider').value;
    const apiKey = document.getElementById('aiApiKey').value;
    
    localStorage.setItem('aiProvider', provider);
    localStorage.setItem('aiApiKey', apiKey);
    
    // Update AI instance
    bookAI.currentProvider = provider;
    bookAI.apiKey = apiKey;
    
    showNotification('✅ AI sozlamalari saqlandi!', 'success');
    closeAISettings();
}

// Toggle API key field based on provider
document.getElementById('aiProvider')?.addEventListener('change', toggleApiKeyField);

function toggleApiKeyField() {
    const provider = document.getElementById('aiProvider').value;
    const apiKeySection = document.getElementById('apiKeySection');
    
    if (provider === 'demo') {
        apiKeySection.style.display = 'none';
    } else {
        apiKeySection.style.display = 'block';
    }
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    const modal = document.getElementById('aiSettingsModal');
    if (e.target === modal) {
        closeAISettings();
    }
});
