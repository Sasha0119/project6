// Sample news data
let newsData = [
    {
        id: 1,
        title: "Matematika Olimpiadasida G'alaba",
        category: "achievements",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "10-sinf o'quvchisi Ali Aliyev viloyat darajasidagi matematika olimpiadasida 1-o'rin sohibiga aylandi. O'quvchi 3 bosqichdan iborat musobaqada barcha masalalarni mukammal yechdi.",
        date: "2024-01-19",
        views: 145,
        likes: 89
    },
    {
        id: 2,
        title: "Yangi O'quv Yili Boshlanishi",
        category: "general",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "Yangi o'quv yilining 3-choragi muvaffaqiyatli boshlanmoqda. Barcha o'quvchilar va o'qituvchilarni yangi chorak bilan tabriklaymiz!",
        date: "2024-01-15",
        views: 234,
        likes: 156
    },
    {
        id: 3,
        title: "Sport Kuni: Voleybol Turniri",
        category: "sports",
        image: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "Maktabimizda o'tkazilgan voleybol turnirida 11-sinf jamoasi g'alaba qozondi. Final o'yini juda qizg'in o'tdi va tomoshabinlar bayram qildi.",
        date: "2024-01-18",
        views: 189,
        likes: 123
    },
    {
        id: 4,
        title: "'Zamonaviy Ta'lim' Konferensiyasi",
        category: "events",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "Maktabimizda 'Zamonaviy ta'lim texnologiyalari' mavzusida respublika konferensiyasi bo'lib o'tdi. Konferensiyaga 20 dan ortiq maktab o'qituvchilari qatnashdi.",
        date: "2024-01-17",
        views: 178,
        likes: 98
    },
    {
        id: 5,
        title: "Kitob Haftaligi Boshlanmoqda",
        category: "announcements",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "Kelgusi hafta maktabimizda 'Kitob - bilim manbai' haftaligi o'tkaziladi. Barcha o'quvchilarni kitob ko'rgazmasi va adabiy kechalariga taklif qilamiz.",
        date: "2024-01-16",
        views: 156,
        likes: 87
    },
    {
        id: 6,
        title: "Maktab To'garaklarining Yangi Mavsumi",
        category: "general",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        content: "Maktab to'garaklarining yangi mavsumi boshlanmoqda. Robototexnika, dasturlash, rasm chizish va boshqa 15 dan ortiq to'garaklar faoliyat ko'rsatadi.",
        date: "2024-01-14",
        views: 198,
        likes: 134
    }
];

// Sample events data
let eventsData = [
    {
        id: 1,
        title: "4-chorak Imtixonlari",
        date: "2024-01-25",
        time: "09:00",
        location: "Maktab binosi",
        description: "Barcha sinflar uchun 4-chorak imtixonlari boshlanadi"
    },
    {
        id: 2,
        title: "'Yosh Ijodkorlar' Tanlovi",
        date: "2024-01-28",
        time: "14:00",
        location: "Madaniyat saroyi",
        description: "Respublika ijodiy tanlovining viloyat bosqichi"
    },
    {
        id: 3,
        title: "Ota-onalar Yig'ilishi",
        date: "2024-02-01",
        time: "16:00",
        location: "Maktab akt zal",
        description: "3-chorak natijalari haqida ota-onalar bilan muhokama"
    },
    {
        id: 4,
        title: "Fizika Olimpiadasi",
        date: "2024-02-05",
        time: "10:00",
        location: "1-sinf xonalari",
        description: "Maktab darajasidagi fizika fanidan olimpiada"
    }
];

// Initialize the application
function initApp() {
    updateDateTime();
    loadNews();
    loadEvents();
    loadAdminNewsList();
    
    // Update time every minute
    setInterval(updateDateTime, 60000);
}

// Update date and time
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    // Uzbek date format
    const uzbekMonths = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
    const uzbekDays = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    
    const day = uzbekDays[now.getDay()];
    const date = now.getDate();
    const month = uzbekMonths[now.getMonth()];
    const year = now.getFullYear();
    
    document.getElementById('currentDate').textContent = `${day}, ${date} ${month}, ${year}`;
    
    // Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    document.getElementById('currentTime').textContent = `${hours}:${minutes}`;
}

// Load news articles
function loadNews() {
    const newsGrid = document.getElementById('newsGrid');
    newsGrid.innerHTML = '';
    
    // Sort by date (newest first)
    newsData.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    newsData.forEach(news => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.onclick = () => openNewsModal(news);
        
        // Format date
        const date = new Date(news.date);
        const formattedDate = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
        
        // Category translations
        const categories = {
            'general': 'Umumiy',
            'events': 'Tadbirlar',
            'achievements': 'Yutuqlar',
            'announcements': 'E\'lonlar',
            'sports': 'Sport'
        };
        
        newsCard.innerHTML = `
            <div class="news-image" style="background-image: url('${news.image}')"></div>
            <div class="news-content">
                <span class="news-category">${categories[news.category] || news.category}</span>
                <h3>${news.title}</h3>
                <p>${news.content.substring(0, 120)}...</p>
                <div class="news-meta">
                    <span><i class="far fa-calendar"></i> ${formattedDate}</span>
                    <span><i class="far fa-eye"></i> ${news.views}</span>
                    <span><i class="far fa-heart"></i> ${news.likes}</span>
                </div>
            </div>
        `;
        
        newsGrid.appendChild(newsCard);
    });
}

// Load events
function loadEvents() {
    const eventsList = document.getElementById('eventsList');
    eventsList.innerHTML = '';
    
    // Sort by date (closest first)
    eventsData.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    eventsData.forEach(event => {
        const eventDate = new Date(event.date);
        const day = eventDate.getDate();
        const month = eventDate.toLocaleString('uz-UZ', { month: 'short' });
        
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        
        eventItem.innerHTML = `
            <div class="event-date">
                <span class="day">${day}</span>
                <span class="month">${month}</span>
            </div>
            <div class="event-details">
                <h4>${event.title}</h4>
                <p>${event.description}</p>
                <div class="event-time">
                    <i class="far fa-clock"></i>
                    <span>${event.time} | ${event.location}</span>
                </div>
            </div>
        `;
        
        eventsList.appendChild(eventItem);
    });
}

// Open news in modal
function openNewsModal(news) {
    // Format date
    const date = new Date(news.date);
    const formattedDate = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
    
    // Category translations
    const categories = {
        'general': 'Umumiy',
        'events': 'Tadbirlar',
        'achievements': 'Yutuqlar',
        'announcements': 'E\'lonlar',
        'sports': 'Sport'
    };
    
    const modalContent = `
        <div class="modal-content" style="max-width: 800px;">
            <div class="modal-header">
                <h2><i class="fas fa-newspaper"></i> ${news.title}</h2>
                <button class="close-modal" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="margin-bottom: 20px;">
                    <span class="news-category">${categories[news.category] || news.category}</span>
                    <span style="color: #64748b; margin-left: 15px;">
                        <i class="far fa-calendar"></i> ${formattedDate}
                    </span>
                </div>
                
                <img src="${news.image}" alt="${news.title}" 
                     style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 25px;">
                
                <div style="font-size: 18px; line-height: 1.8; color: #475569; margin-bottom: 30px;">
                    ${news.content}
                </div>
                
                <div class="news-meta" style="border-top: 2px solid #e2e8f0; padding-top: 20px;">
                    <span><i class="far fa-eye"></i> ${news.views} ko'rish</span>
                    <span><i class="far fa-heart"></i> ${news.likes} like</span>
                    <button onclick="likeNews(${news.id})" class="btn-primary" style="padding: 10px 20px;">
                        <i class="far fa-heart"></i> Like
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = modalContent;
    modal.onclick = function(e) {
        if (e.target === this) closeModal();
    };
    
    document.body.appendChild(modal);
    
    // Increase view count
    news.views++;
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

function likeNews(newsId) {
    const news = newsData.find(n => n.id === newsId);
    if (news) {
        news.likes++;
        loadNews();
        closeModal();
        
        // Show notification
        showNotification('Yangilikga like bosdingiz!');
    }
}

// Admin Panel Functions
function openAdminPanel() {
    document.getElementById('adminModal').style.display = 'flex';
    loadAdminNewsList();
}

function closeAdminPanel() {
    document.getElementById('adminModal').style.display = 'none';
}

function openAdminTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.admin-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked tab
    event.currentTarget.classList.add('active');
}

function addNews(e) {
    e.preventDefault();
    
    const title = document.getElementById('newsTitle').value;
    const category = document.getElementById('newsCategory').value;
    const image = document.getElementById('newsImage').value;
    const content = document.getElementById('newsContent').value;
    
    // Default image if not provided
    const defaultImage = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60';
    
    const newNews = {
        id: newsData.length + 1,
        title: title,
        category: category,
        image: image || defaultImage,
        content: content,
        date: new Date().toISOString().split('T')[0],
        views: 0,
        likes: 0
    };
    
    newsData.unshift(newNews); // Add to beginning
    loadNews();
    loadAdminNewsList();
    
    // Reset form
    document.getElementById('newsForm').reset();
    
    // Show success message
    showNotification('Yangilik muvaffaqiyatli qo\'shildi!');
}

function loadAdminNewsList() {
    const adminNewsList = document.getElementById('adminNewsList');
    adminNewsList.innerHTML = '';
    
    newsData.forEach(news => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item-admin';
        
        // Format date
        const date = new Date(news.date);
        const formattedDate = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
        
        // Category translations
        const categories = {
            'general': 'Umumiy',
            'events': 'Tadbirlar',
            'achievements': 'Yutuqlar',
            'announcements': 'E\'lonlar',
            'sports': 'Sport'
        };
        
        newsItem.innerHTML = `
            <div class="news-item-info">
                <h4>${news.title}</h4>
                <p>Kategoriya: ${categories[news.category] || news.category} | Sanasi: ${formattedDate}</p>
                <p style="color: #94a3b8; font-size: 13px;">Ko'rishlar: ${news.views} | Likes: ${news.likes}</p>
            </div>
            <div class="news-item-actions">
                <button class="btn-edit" onclick="editNews(${news.id})">
                    <i class="fas fa-edit"></i> Tahrirlash
                </button>
                <button class="btn-delete" onclick="deleteNews(${news.id})">
                    <i class="fas fa-trash"></i> O'chirish
                </button>
            </div>
        `;
        
        adminNewsList.appendChild(newsItem);
    });
}

function editNews(id) {
    const news = newsData.find(n => n.id === id);
    if (news) {
        document.getElementById('newsTitle').value = news.title;
        document.getElementById('newsCategory').value = news.category;
        document.getElementById('newsImage').value = news.image;
        document.getElementById('newsContent').value = news.content;
        
        // Switch to add news tab
        openAdminTab('addNews');
        
        // Change form submit to update
        document.getElementById('newsForm').onsubmit = function(e) {
            e.preventDefault();
            updateNews(id);
        };
        
        document.getElementById('newsForm').querySelector('button[type="submit"]').textContent = 'Yangiliklarni Yangilash';
    }
}

function updateNews(id) {
    const title = document.getElementById('newsTitle').value;
    const category = document.getElementById('newsCategory').value;
    const image = document.getElementById('newsImage').value;
    const content = document.getElementById('newsContent').value;
    
    const newsIndex = newsData.findIndex(n => n.id === id);
    if (newsIndex !== -1) {
        newsData[newsIndex] = {
            ...newsData[newsIndex],
            title,
            category,
            image: image || newsData[newsIndex].image,
            content
        };
        
        loadNews();
        loadAdminNewsList();
        
        // Reset form
        document.getElementById('newsForm').reset();
        document.getElementById('newsForm').onsubmit = addNews;
        document.getElementById('newsForm').querySelector('button[type="submit"]').textContent = 'Yangilikni Joylash';
        
        showNotification('Yangilik muvaffaqiyatli yangilandi!');
    }
}

function deleteNews(id) {
    if (confirm('Bu yangilikni o\'chirishni istaysizmi?')) {
        newsData = newsData.filter(news => news.id !== id);
        loadNews();
        loadAdminNewsList();
        showNotification('Yangilik muvaffaqiyatli o\'chirildi!');
    }
}

// Notification system
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
        z-index: 3000;
        animation: slideInRight 0.3s, fadeOut 0.3s 2.7s;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('adminModal');
    if (event.target === modal) {
        closeAdminPanel();
    }
};

// Initialize app when page loads
window.onload = initApp;