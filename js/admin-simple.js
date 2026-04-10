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

// Add book form - SIMPLE VERSION (No AI)
document.getElementById('addBookForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const books = JSON.parse(localStorage.getItem('books')) || [];
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const category = document.getElementById('bookCategory').value;
    const image = document.getElementById('bookImage').value.trim();
    const description = document.getElementById('bookDescription').value.trim();
    const content = document.getElementById('bookContent').value.trim();
    
    // Validation
    if (!title || !author) {
        showNotification('⚠️ Iltimos, kitob nomi va muallifni kiriting!', 'warning');
        return;
    }
    
    // Default values
    const defaultImage = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80';
    const defaultDescription = `"${title}" - ${author}ning asari`;
    const defaultContent = `
        <h2>Kirish</h2>
        <p>Bu kitob "${title}" haqida. ${author} tomonidan yozilgan.</p>
        
        <h2>1-bob</h2>
        <p>Kitobning birinchi bobi. Bu yerda asosiy g'oyalar bilan tanishasiz.</p>
        
        <h2>2-bob</h2>
        <p>Ikkinchi bobda mavzu chuqurroq o'rganiladi.</p>
        
        <h2>Xulosa</h2>
        <p>Kitobning yakuniy qismi va asosiy xulosalar.</p>
    `;
    
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: title,
        author: author,
        category: category,
        image: image || defaultImage,
        description: description || defaultDescription,
        content: content || defaultContent,
        audioAvailable: false,
        createdBy: 'admin',
        createdAt: new Date().toISOString()
    };
    
    books.push(newBook);
    localStorage.setItem('books', JSON.stringify(books));
    
    console.log('Kitob saqlandi:', newBook);
    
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
        document.getElementById('bookContent').value = book.content || '';
        
        // Change form to edit mode
        const form = document.getElementById('addBookForm');
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-save"></i> Yangilash';
        
        form.onsubmit = function(e) {
            e.preventDefault();
            
            book.title = document.getElementById('bookTitle').value.trim();
            book.author = document.getElementById('bookAuthor').value.trim();
            book.category = document.getElementById('bookCategory').value;
            book.image = document.getElementById('bookImage').value.trim();
            book.description = document.getElementById('bookDescription').value.trim();
            book.content = document.getElementById('bookContent').value.trim();
            
            localStorage.setItem('books', JSON.stringify(books));
            showNotification('✅ Kitob muvaffaqiyatli yangilandi!', 'success');
            
            form.reset();
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Kitobni saqlash';
            loadBooksList();
            loadStats();
            
            // Reset form to add mode
            form.onsubmit = null;
            location.reload();
        };
        
        showSection('add-book');
        showNotification('ℹ️ Kitobni tahrirlash rejimi', 'info');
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
        showNotification('✅ Kitob o\'chirildi!', 'success');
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
    document.getElementById('addBookSection').style.display = 'none';
    document.getElementById('booksListSection').style.display = 'none';
    
    switch(section) {
        case 'dashboard':
        case 'add-book':
            document.getElementById('addBookSection').style.display = 'block';
            break;
        case 'books':
            document.getElementById('booksListSection').style.display = 'block';
            loadBooksList();
            break;
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; animation: slideInRight 0.3s;';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'danger' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Initial load
loadStats();
