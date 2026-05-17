// ==================== DATA STORAGE ====================
class DataStorage {
    static init() {
        if (!localStorage.getItem('announcements')) {
            const defaultAnnouncements = [
                {
                    id: 1,
                    title: 'Добро пожаловать в новом семестре!',
                    text: 'Начинается новый учебный семестр. Расписание занятий опубликовано.',
                    date: new Date().toISOString().split('T')[0],
                    author: 'Куратор',
                    authorRole: 'curator',
                    authorEmail: 'curator@edu.ru'
                },
                {
                    id: 2,
                    title: 'Собрание группы',
                    text: 'В пятницу в 13:00 состоится собрание группы в аудитории 405. Явка обязательна.',
                    date: new Date().toISOString().split('T')[0],
                    author: 'Староста',
                    authorRole: 'leader',
                    authorEmail: 'leader@edu.ru'
                }
            ];
            localStorage.setItem('announcements', JSON.stringify(defaultAnnouncements));
        }

        if (!localStorage.getItem('users')) {
            const defaultUsers = [
                {
                    email: 'curator@edu.ru',
                    password: 'curator123',
                    name: 'Татьяна Сергеевна',
                    role: 'curator'
                },
                {
                    email: 'leader@edu.ru',
                    password: 'leader123',
                    name: 'Артем Авязов',
                    role: 'leader'
                },
                {
                    email: 'assistant@edu.ru',
                    password: 'assistant123',
                    name: 'Дмитрий Лозовский',
                    role: 'assistant'
                }
            ];
            localStorage.setItem('users', JSON.stringify(defaultUsers));
        }

        if (!localStorage.getItem('schedule')) {
            const defaultSchedule = [
                { day: 'Понедельник', lessons: [
                        { time: '09:00 - 10:30', subject: 'Математика', teacher: 'Иванова М.И.', room: '405' },
                        { time: '10:40 - 12:10', subject: 'Физика', teacher: 'Петров С.А.', room: '312' },
                        { time: '12:30 - 14:00', subject: 'Программирование', teacher: 'Сидоров В.В.', room: '218' }
                    ]},
                { day: 'Вторник', lessons: [
                        { time: '09:00 - 10:30', subject: 'Базы данных', teacher: 'Кузнецова Е.А.', room: '405' },
                        { time: '10:40 - 12:10', subject: 'Web-технологии', teacher: 'Михайлов Д.С.', room: '312' }
                    ]},
                { day: 'Среда', lessons: [
                        { time: '09:00 - 10:30', subject: 'Английский язык', teacher: 'Волкова О.Н.', room: '210' },
                        { time: '10:40 - 12:10', subject: 'ООП', teacher: 'Сидоров В.В.', room: '218' },
                        { time: '12:30 - 14:00', subject: 'Физкультура', teacher: 'Смирнов А.А.', room: 'Спортзал' }
                    ]}
            ];
            localStorage.setItem('schedule', JSON.stringify(defaultSchedule));
        }

        if (!localStorage.getItem('materials')) {
            const defaultMaterials = [
                { id: 1, title: 'Лекции по программированию', description: 'Полный курс лекций по основам программирования', type: 'pdf', url: '#', icon: 'fa-file-pdf' },
                { id: 2, title: 'Лабораторные работы', description: 'Сборник лабораторных работ по Web-технологиям', type: 'doc', url: '#', icon: 'fa-file-word' },
                { id: 3, title: 'Видеоуроки', description: 'Плейлист с видеоуроками по основным темам', type: 'video', url: '#', icon: 'fa-video' }
            ];
            localStorage.setItem('materials', JSON.stringify(defaultMaterials));
        }

        if (!localStorage.getItem('gallery')) {
            const defaultGallery = [
                { id: 1, title: 'Начало семестра', description: 'Первое сентября 2024', imageUrl: null },
                { id: 2, title: 'Студенческая жизнь', description: 'Активный отдых нашей группы', imageUrl: null },
                { id: 3, title: 'Учебный процесс', description: 'На парах и лабораторных работах', imageUrl: null },
                { id: 4, title: 'Мероприятия', description: 'Участие в конкурсах и конференциях', imageUrl: null }
            ];
            localStorage.setItem('gallery', JSON.stringify(defaultGallery));
        }
    }

    static getAnnouncements() {
        return JSON.parse(localStorage.getItem('announcements') || '[]');
    }

    static saveAnnouncements(announcements) {
        localStorage.setItem('announcements', JSON.stringify(announcements));
    }

    static getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    }

    static saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    static getSchedule() {
        return JSON.parse(localStorage.getItem('schedule') || '[]');
    }

    static saveSchedule(schedule) {
        localStorage.setItem('schedule', JSON.stringify(schedule));
    }

    static getMaterials() {
        return JSON.parse(localStorage.getItem('materials') || '[]');
    }

    static getGallery() {
        return JSON.parse(localStorage.getItem('gallery') || '[]');
    }
}

// ==================== AUTHENTICATION SYSTEM ====================
class AuthSystem {
    static preDefinedAccounts = {
        'curator@edu.ru': 'curator123',
        'leader@edu.ru': 'leader123',
        'assistant@edu.ru': 'assistant123'
    };

    static login(email, password, role) {
        const users = DataStorage.getUsers();

        if (this.preDefinedAccounts[email] && this.preDefinedAccounts[email] === password) {
            const user = users.find(u => u.email === email) ||
                { email, name: this.getDefaultName(role), role };
            return user;
        }

        const user = users.find(u => u.email === email && u.password === password && u.role === role);
        return user || null;
    }

    static register(email, password, name, role) {
        const users = DataStorage.getUsers();

        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Пользователь с таким email уже существует' };
        }

        const newUser = { email, password, name, role };
        users.push(newUser);
        DataStorage.saveUsers(users);

        return { success: true, user: newUser };
    }

    static getDefaultName(role) {
        const names = {
            'curator': 'Татьяна Сергеевна',
            'leader': 'Артем Авязов',
            'assistant': 'Дмитрий Лозовский',
            'student': 'Студент'
        };
        return names[role] || 'Студент';
    }
}

// ==================== PERMISSIONS SYSTEM ====================
class Permissions {
    static canManageAnnouncements(role) {
        return ['curator', 'leader', 'assistant'].includes(role);
    }

    static canManageSchedule(role) {
        return ['curator'].includes(role);
    }

    static canManageGallery(role) {
        return ['curator', 'leader', 'assistant'].includes(role);
    }

    static canDeleteContent(role, authorRole, authorEmail, currentUserEmail) {
        if (role === 'curator') return true;
        if (role === 'leader' && ['leader', 'assistant', 'student'].includes(authorRole)) return true;
        if (role === 'assistant' && ['assistant', 'student'].includes(authorRole)) return true;
        return authorEmail === currentUserEmail;
    }
}

// ==================== GLOBAL STATE ====================
let currentUser = null;
let isLoginMode = true;

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i> ${message}`;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getRoleDisplayName(role) {
    const roles = {
        'student': 'Студент',
        'assistant': 'Зам. старосты',
        'leader': 'Староста',
        'curator': 'Куратор'
    };
    return roles[role] || role;
}

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('ru-RU', options);
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('header')?.offsetHeight || 0;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: elementPosition - headerHeight - 20, behavior: 'smooth' });
    }
}

// ==================== ANNOUNCEMENTS FUNCTIONS ====================
function loadAnnouncements() {
    const announcementsList = document.getElementById('announcementsList');
    if (!announcementsList) return;

    const announcements = DataStorage.getAnnouncements();
    announcementsList.innerHTML = '';

    if (announcements.length === 0) {
        announcementsList.innerHTML = '<p style="text-align:center;color:var(--text-gray);">Нет объявлений</p>';
        return;
    }

    announcements.forEach(announcement => {
        const announcementElement = document.createElement('div');
        announcementElement.className = 'announcement';
        announcementElement.innerHTML = `
            <div class="announcement-date">
                <i class="far fa-calendar-alt"></i> ${announcement.date}
            </div>
            <div class="announcement-title">${escapeHtml(announcement.title)}</div>
            <p>${escapeHtml(announcement.text)}</p>
            <div class="announcement-author">
                <i class="fas fa-user"></i> Автор: ${escapeHtml(announcement.author)}
            </div>
            ${currentUser && Permissions.canDeleteContent(currentUser.role, announcement.authorRole, announcement.authorEmail, currentUser.email) ?
            `<button class="delete-announcement" onclick="deleteAnnouncement(${announcement.id})">
                    <i class="fas fa-trash"></i> Удалить
                </button>` : ''
        }
        `;
        announcementsList.appendChild(announcementElement);
    });
}

function addAnnouncement() {
    const title = document.getElementById('newAnnouncementTitle')?.value;
    const text = document.getElementById('newAnnouncementText')?.value;

    if (!title || !text) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }

    const announcements = DataStorage.getAnnouncements();
    const newAnnouncement = {
        id: Date.now(),
        title: title,
        text: text,
        date: new Date().toISOString().split('T')[0],
        author: currentUser.name,
        authorRole: currentUser.role,
        authorEmail: currentUser.email
    };

    announcements.unshift(newAnnouncement);
    DataStorage.saveAnnouncements(announcements);

    if (document.getElementById('newAnnouncementTitle')) {
        document.getElementById('newAnnouncementTitle').value = '';
        document.getElementById('newAnnouncementText').value = '';
    }

    loadAnnouncements();
    showNotification('Объявление успешно добавлено');
}

function deleteAnnouncement(id) {
    if (!confirm('Вы уверены, что хотите удалить это объявление?')) return;

    const announcements = DataStorage.getAnnouncements();
    const filteredAnnouncements = announcements.filter(a => a.id !== id);
    DataStorage.saveAnnouncements(filteredAnnouncements);

    loadAnnouncements();
    showNotification('Объявление удалено');
}

// ==================== SCHEDULE FUNCTIONS ====================
function loadSchedule() {
    const scheduleBody = document.getElementById('scheduleBody');
    if (!scheduleBody) return;

    const schedule = DataStorage.getSchedule();
    const today = new Date().toLocaleDateString('ru-RU', { weekday: 'long' });
    const todaySchedule = schedule.find(s => s.day.toLowerCase() === today.toLowerCase());

    if (todaySchedule && todaySchedule.lessons.length > 0) {
        scheduleBody.innerHTML = todaySchedule.lessons.map(lesson => `
            <tr>
                <td>${escapeHtml(lesson.time)}</td>
                <td>${escapeHtml(lesson.subject)}</td>
                <td>${escapeHtml(lesson.room)}</td>
                <td>${escapeHtml(lesson.teacher)}</td>
            </tr>
        `).join('');
    } else {
        scheduleBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Нет пар на сегодня</td></tr>';
    }
}

function loadFullSchedule() {
    const fullScheduleBody = document.getElementById('fullScheduleBody');
    if (!fullScheduleBody) return;

    const schedule = DataStorage.getSchedule();
    fullScheduleBody.innerHTML = schedule.map(day => `
        <div class="card" style="margin-bottom: 1rem;">
            <h3><i class="fas fa-calendar-day"></i> ${escapeHtml(day.day)}</h3>
            <table class="schedule-table">
                <thead>
                    <tr>
                        <th>Время</th>
                        <th>Предмет</th>
                        <th>Аудитория</th>
                        <th>Преподаватель</th>
                    </tr>
                </thead>
                <tbody>
                    ${day.lessons.map(lesson => `
                        <tr>
                            <td>${escapeHtml(lesson.time)}</td>
                            <td>${escapeHtml(lesson.subject)}</td>
                            <td>${escapeHtml(lesson.room)}</td>
                            <td>${escapeHtml(lesson.teacher)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `).join('');
}

// ==================== MATERIALS FUNCTIONS ====================
function loadMaterials() {
    const materialsList = document.getElementById('materialsList');
    if (!materialsList) return;

    const materials = DataStorage.getMaterials();
    materialsList.innerHTML = materials.map(material => `
        <a href="${material.url}" class="material-item" target="_blank">
            <i class="fas ${material.icon}"></i>
            <div class="material-info">
                <div class="material-title">${escapeHtml(material.title)}</div>
                <div class="material-description">${escapeHtml(material.description)}</div>
            </div>
            <i class="fas fa-arrow-right"></i>
        </a>
    `).join('');
}

// ==================== GALLERY FUNCTIONS ====================
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    const gallery = DataStorage.getGallery();
    galleryGrid.innerHTML = gallery.map(item => `
        <div class="gallery-item" onclick="openGalleryItem(${item.id})">
            ${item.imageUrl ?
        `<img src="${item.imageUrl}" alt="${escapeHtml(item.title)}">` :
        `<div class="gallery-placeholder">
                    <i class="fas fa-image"></i>
                </div>`
    }
            <div class="gallery-caption">
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.description)}</p>
            </div>
        </div>
    `).join('');
}

function openGalleryItem(id) {
    showNotification('Функция просмотра фото будет доступна в следующем обновлении');
}

// ==================== AUTHENTICATION UI ====================
function initAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const userRole = document.getElementById('userRole');
    const announcementControls = document.getElementById('announcementControls');
    const scheduleControls = document.getElementById('scheduleControls');

    if (currentUser) {
        if (authBtn) authBtn.style.display = 'none';
        if (userInfo) userInfo.style.display = 'flex';
        if (userName) userName.textContent = currentUser.name;
        if (userAvatar) userAvatar.textContent = currentUser.name.charAt(0);
        if (userRole) userRole.textContent = getRoleDisplayName(currentUser.role);

        if (announcementControls) {
            announcementControls.classList.toggle('active',
                Permissions.canManageAnnouncements(currentUser.role));
        }
        if (scheduleControls) {
            scheduleControls.classList.toggle('active',
                Permissions.canManageSchedule(currentUser.role));
        }
    } else {
        if (authBtn) authBtn.style.display = 'inline-flex';
        if (userInfo) userInfo.style.display = 'none';
        if (announcementControls) announcementControls.classList.remove('active');
        if (scheduleControls) scheduleControls.classList.remove('active');
    }

    // Reload content that depends on auth state
    if (document.getElementById('announcementsList')) loadAnnouncements();
}

function loginUser(email, password, role) {
    const user = AuthSystem.login(email, password, role);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeModal();
        showNotification(`Добро пожаловать, ${currentUser.name}!`);
        return true;
    }
    return false;
}

function registerUser(email, password, name, role) {
    const result = AuthSystem.register(email, password, name, role);

    if (result.success) {
        currentUser = result.user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeModal();
        showNotification(`Регистрация прошла успешно! Добро пожаловать, ${currentUser.name}!`);
        return true;
    }
    showNotification(result.message, 'error');
    return false;
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showNotification('Вы успешно вышли из системы');

    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        window.location.href = 'index.html';
    }
}

// ==================== MODAL FUNCTIONS ====================
function openModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.remove('active');
    resetForm();
}

function resetForm() {
    const form = document.getElementById('authForm');
    if (form) form.reset();

    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.classList.remove('show'));

    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => input.classList.remove('error'));
}

function toggleFormMode() {
    isLoginMode = !isLoginMode;
    const modalTitle = document.getElementById('modalTitle');
    const submitButtonText = document.getElementById('submitButtonText');
    const toggleFormLink = document.getElementById('toggleForm');
    const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
    const fullNameGroup = document.getElementById('fullNameGroup');

    if (isLoginMode) {
        if (modalTitle) modalTitle.textContent = 'Вход в систему';
        if (submitButtonText) submitButtonText.textContent = 'Войти';
        if (toggleFormLink) toggleFormLink.textContent = 'Зарегистрироваться';
        if (confirmPasswordGroup) confirmPasswordGroup.style.display = 'none';
        if (fullNameGroup) fullNameGroup.style.display = 'none';
    } else {
        if (modalTitle) modalTitle.textContent = 'Регистрация';
        if (submitButtonText) submitButtonText.textContent = 'Зарегистрироваться';
        if (toggleFormLink) toggleFormLink.textContent = 'Уже есть аккаунт? Войти';
        if (confirmPasswordGroup) confirmPasswordGroup.style.display = 'block';
        if (fullNameGroup) fullNameGroup.style.display = 'block';
    }

    resetForm();
}

function handleAuthSubmit(e) {
    e.preventDefault();

    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const role = document.querySelector('input[name="role"]:checked')?.value;

    if (!email || !password || !role) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Пароль должен содержать не менее 6 символов', 'error');
        return;
    }

    if (isLoginMode) {
        if (!loginUser(email, password, role)) {
            showNotification('Неверный email или пароль', 'error');
        }
    } else {
        const fullName = document.getElementById('fullName')?.value;
        if (!fullName) {
            showNotification('Пожалуйста, введите ваше ФИО', 'error');
            return;
        }

        if (role !== 'student') {
            showNotification('Только студенты могут регистрироваться самостоятельно', 'error');
            return;
        }

        const confirmPassword = document.getElementById('confirmPassword')?.value;
        if (password !== confirmPassword) {
            showNotification('Пароли не совпадают', 'error');
            return;
        }

        registerUser(email, password, fullName, role);
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ==================== HELPER FUNCTIONS ====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== PAGE SPECIFIC INITIALIZATION ====================
function initPage() {
    DataStorage.init();
    initAuth();

    // Load page-specific content
    if (document.getElementById('announcementsList')) loadAnnouncements();
    if (document.getElementById('scheduleBody')) loadSchedule();
    if (document.getElementById('fullScheduleBody')) loadFullSchedule();
    if (document.getElementById('materialsList')) loadMaterials();
    if (document.getElementById('galleryGrid')) loadGallery();

    // Update current date
    const currentDateElement = document.getElementById('currentDate');
    if (currentDateElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        currentDateElement.textContent = now.toLocaleDateString('ru-RU', options);
    }

    // Set active nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        }
    });
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
    initPage();

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // Auth modal
    const authBtn = document.getElementById('authBtn');
    const closeModalBtn = document.getElementById('closeModal');
    const authModal = document.getElementById('authModal');

    if (authBtn) authBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (authModal) {
        window.addEventListener('click', (e) => {
            if (e.target === authModal) closeModal();
        });
    }

    // Auth form
    const authForm = document.getElementById('authForm');
    if (authForm) authForm.addEventListener('submit', handleAuthSubmit);

    const toggleFormLink = document.getElementById('toggleForm');
    if (toggleFormLink) {
        toggleFormLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleFormMode();
        });
    }

    // Role selector
    const roleOptions = document.querySelectorAll('.role-option');
    roleOptions.forEach(option => {
        option.addEventListener('click', function() {
            roleOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            const radio = this.querySelector('input');
            if (radio) radio.checked = true;
        });
    });

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logoutUser);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPosition - headerHeight - 20, behavior: 'smooth' });

                // Close mobile menu if open
                if (window.innerWidth <= 768 && mainNav) {
                    mainNav.classList.remove('active');
                }
            }
        });
    });
});

// Make functions available globally for onclick handlers
window.deleteAnnouncement = deleteAnnouncement;
window.addAnnouncement = addAnnouncement;
window.scrollToSection = scrollToSection;
window.openGalleryItem = openGalleryItem;
window.logoutUser = logoutUser;