// 工具函数集合

// 格式化时间
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// 解析时间字符串为秒数
function parseTime(timeString) {
    const [mins, secs] = timeString.split(':').map(Number);
    return mins * 60 + secs;
}

// 深拷贝对象
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    
    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }
    
    if (obj instanceof Array) {
        return obj.map(item => deepClone(item));
    }
    
    const cloned = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]);
        }
    }
    
    return cloned;
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 生成随机ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 洗牌算法
function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

// 获取数组中的随机元素
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 检查是否为移动设备
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// 显示提示消息
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// 显示确认对话框
function showConfirm(message, onConfirm, onCancel) {
    // 创建确认对话框
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>确认</h2>
                <button class="btn-icon close-modal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>${message}</p>
                <div class="modal-actions">
                    <button class="btn-secondary cancel-btn">取消</button>
                    <button class="btn-primary confirm-btn">确认</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 添加事件监听
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const confirmBtn = modal.querySelector('.confirm-btn');
    
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
        
        if (onCancel) onCancel();
    };
    
    const handleConfirm = () => {
        closeModal();
        if (onConfirm) onConfirm();
    };
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    confirmBtn.addEventListener('click', handleConfirm);
    
    // 点击背景关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// 创建粒子效果
function createParticle(x, y, color) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.width = '8px';
    particle.style.height = '8px';
    particle.style.borderRadius = '50%';
    particle.style.backgroundColor = color || '#6366f1';
    
    // 设置随机方向
    const angle = Math.random() * Math.PI * 2;
    const velocity = 50 + Math.random() * 50;
    particle.style.setProperty('--x', `${Math.cos(angle) * velocity}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * velocity}px`);
    
    document.body.appendChild(particle);
    
    // 触发动画
    setTimeout(() => {
        particle.classList.add('active');
    }, 10);
    
    // 移除粒子
    setTimeout(() => {
        document.body.removeChild(particle);
    }, 1000);
}

// 创建多个粒子效果
function createParticles(x, y, count = 10, color) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            createParticle(x, y, color);
        }, i * 30);
    }
}

// 显示积分动画
function showPointsAnimation(x, y, points, isPositive = true) {
    const pointsElement = document.createElement('div');
    pointsElement.className = 'points-animation';
    pointsElement.textContent = `${isPositive ? '+' : ''}${points}`;
    pointsElement.style.left = `${x}px`;
    pointsElement.style.top = `${y}px`;
    pointsElement.style.color = isPositive ? 'var(--success-color)' : 'var(--danger-color)';
    
    document.body.appendChild(pointsElement);
    
    // 移除元素
    setTimeout(() => {
        document.body.removeChild(pointsElement);
    }, 1000);
}

// 检查元素是否在视口中
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// 滚动到元素
function scrollToElement(element, behavior = 'smooth') {
    if (!element) return;
    
    if (isElementInViewport(element)) return;
    
    element.scrollIntoView({
        behavior: behavior,
        block: 'center'
    });
}

// 获取元素的相对位置
function getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
    };
}

// 创建烟花效果
function createFirework(x, y, color) {
    const particleCount = 30;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.backgroundColor = color || getRandomElement(['#ff5252', '#ff9800', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0']);
        
        // 设置随机方向
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100 + Math.random() * 100;
        particle.style.setProperty('--x', `${Math.cos(angle) * velocity}px`);
        particle.style.setProperty('--y', `${Math.sin(angle) * velocity}px`);
        
        document.body.appendChild(particle);
        particles.push(particle);
    }
    
    // 移除粒子
    setTimeout(() => {
        particles.forEach(particle => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        });
    }, 1000);
}

// 创建多个烟花效果
function createFireworks(count = 5) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.5;
            createFirework(x, y);
        }, i * 300);
    }
}

// 数字转中文
function numberToChinese(num) {
    const chinese = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    const units = ['', '十', '百', '千', '万'];
    
    if (num === 0) return chinese[0];
    
    let str = '';
    let unitIndex = 0;
    
    while (num > 0) {
        const digit = num % 10;
        if (digit !== 0) {
            str = chinese[digit] + units[unitIndex] + str;
        } else if (str && str[0] !== chinese[0]) {
            str = chinese[0] + str;
        }
        num = Math.floor(num / 10);
        unitIndex++;
    }
    
    return str;
}

// 检查日期是否为今天
function isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

// 检查日期是否为昨天
function isYesterday(date) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date.getDate() === yesterday.getDate() &&
           date.getMonth() === yesterday.getMonth() &&
           date.getFullYear() === yesterday.getFullYear();
}

// 格式化日期
function formatDate(date) {
    if (isToday(date)) {
        return '今天';
    } else if (isYesterday(date)) {
        return '昨天';
    } else {
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
}

// 计算两个日期之间的天数差
function daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(Math.abs((date1 - date2) / oneDay));
}

// 获取当前日期的开始时间
function getStartOfDay(date = new Date()) {
    const newDate = new Date(date);
    newDate.setHours(0, 0, 0, 0);
    return newDate;
}

// 获取当前日期的结束时间
function getEndOfDay(date = new Date()) {
    const newDate = new Date(date);
    newDate.setHours(23, 59, 59, 999);
    return newDate;
}

// 导出工具函数
window.Utils = {
    formatTime,
    parseTime,
    deepClone,
    debounce,
    throttle,
    generateId,
    shuffle,
    getRandomElement,
    isMobile,
    showToast,
    showConfirm,
    createParticle,
    createParticles,
    showPointsAnimation,
    isElementInViewport,
    scrollToElement,
    getElementPosition,
    createFirework,
    createFireworks,
    numberToChinese,
    isToday,
    isYesterday,
    formatDate,
    daysBetween,
    getStartOfDay,
    getEndOfDay
};