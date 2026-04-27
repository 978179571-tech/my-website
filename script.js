// ==================== 主题切换 ====================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 从本地存储读取主题偏好
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.remove('dark', 'light');
    body.classList.add(savedTheme);
}

// 切换主题
themeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark');
    body.classList.remove('dark', 'light');
    body.classList.add(isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// ==================== 滚动时导航栏样式变化 ====================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ==================== 平滑滚动 ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
