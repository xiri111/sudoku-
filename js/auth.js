// 用户认证系统

// 用户管理类
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isLoggedIn = false;
    }
    
    // 初始化认证系统
    init() {
        // 检查是否已登录
        const user = Storage.getUser();
        if (user.id) {
            this.currentUser = user;
            this.isLoggedIn = true;
            
            // 检查登录连续性
            const streak = checkLoginStreak();
            if (streak > 1) {
                // 有连续登录奖励
                const reward = calculateLoginReward(streak);
                this.addPoints(reward, I18n.t('message.loginStreakReward', { days: streak, points: reward }));
            }
        }
        
        // 绑定事件
        this.bindEvents();
        
        // 更新UI
        this.updateUI();
    }
    
    // 绑定事件
    bindEvents() {
        // 登录表单提交
        document.getElementById('login-btn')?.addEventListener('click', () => {
            this.login();
        });
        
        // 注册表单提交
        document.getElementById('register-btn')?.addEventListener('click', () => {
            this.register();
        });
        
        // 切换到注册表单
        document.getElementById('show-register')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });
        
        // 切换到登录表单
        document.getElementById('show-login')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });
        
        // 退出登录
        document.getElementById('logout-btn')?.addEventListener('click', () => {
            this.logout();
        });
        
        // 回车键提交
        document.getElementById('login-password')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.login();
            }
        });
        
        document.getElementById('register-confirm-password')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.register();
            }
        });
    }
    
    // 显示登录表单
    showLoginForm() {
        document.getElementById('login-form').classList.add('active');
        document.getElementById('register-form').classList.remove('active');
    }
    
    // 显示注册表单
    showRegisterForm() {
        document.getElementById('login-form').classList.remove('active');
        document.getElementById('register-form').classList.add('active');
    }
    
    // 登录
    login() {
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;
        
        // 验证输入
        if (!username) {
            Utils.showToast(I18n.t('auth.usernameRequired'));
            return;
        }
        
        if (!password) {
            Utils.showToast(I18n.t('auth.passwordRequired'));
            return;
        }
        
        // 从存储中获取用户
        const users = Storage.get('sudoku_users', {});
        
        // 检查用户是否存在
        if (!users[username]) {
            Utils.showToast(I18n.t('auth.loginFailed'));
            return;
        }
        
        // 验证密码
        if (users[username].password !== this.hashPassword(password)) {
            Utils.showToast(I18n.t('auth.loginFailed'));
            return;
        }
        
        // 登录成功
        this.currentUser = {
            ...users[username],
            lastLoginDate: new Date().toISOString()
        };
        this.isLoggedIn = true;
        
        // 保存到存储
        Storage.setUser(this.currentUser);
        
        // 检查登录连续性
        const streak = checkLoginStreak();
        if (streak > 1) {
            // 有连续登录奖励
            const reward = calculateLoginReward(streak);
            this.addPoints(reward, I18n.t('message.loginStreakReward', { days: streak, points: reward }));
        }
        
        // 显示成功消息
        Utils.showToast(I18n.t('auth.loginSuccess'));
        
        // 切换到主菜单
        this.showMenuScreen();
        
        // 更新UI
        this.updateUI();
    }
    
    // 注册
    register() {
        const username = document.getElementById('register-username').value.trim();
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        
        // 验证输入
        if (!username) {
            Utils.showToast(I18n.t('auth.usernameRequired'));
            return;
        }
        
        if (!password) {
            Utils.showToast(I18n.t('auth.passwordRequired'));
            return;
        }
        
        if (password !== confirmPassword) {
            Utils.showToast(I18n.t('auth.passwordMismatch'));
            return;
        }
        
        // 从存储中获取用户
        const users = Storage.get('sudoku_users', {});
        
        // 检查用户名是否已存在
        if (users[username]) {
            Utils.showToast(I18n.t('auth.usernameExists'));
            return;
        }
        
        // 创建新用户
        const newUser = {
            id: Utils.generateId(),
            username,
            password: this.hashPassword(password),
            points: 0,
            totalGames: 0,
            completedGames: 0,
            bestTime: null,
            achievements: [],
            loginStreak: 1,
            lastLoginDate: new Date().toISOString(),
            registrationDate: new Date().toISOString()
        };
        
        // 保存用户
        users[username] = newUser;
        Storage.set('sudoku_users', users);
        
        // 设置为当前用户
        this.currentUser = newUser;
        this.isLoggedIn = true;
        
        // 保存到存储
        Storage.setUser(this.currentUser);
        
        // 显示成功消息
        Utils.showToast(I18n.t('auth.registerSuccess'));
        
        // 切换到主菜单
        this.showMenuScreen();
        
        // 更新UI
        this.updateUI();
    }
    
    // 退出登录
    logout() {
        Utils.showConfirm(
            I18n.t('auth.logoutConfirm'),
            () => {
                // 清除当前用户
                this.currentUser = null;
                this.isLoggedIn = false;
                
                // 清除存储中的用户信息
                Storage.logoutUser();
                
                // 显示成功消息
                Utils.showToast(I18n.t('auth.logoutSuccess'));
                
                // 切换到登录界面
                this.showAuthScreen();
            }
        );
    }
    
    // 添加积分
    addPoints(points, message = null) {
        if (!this.isLoggedIn) return;
        
        this.currentUser.points += points;
        
        // 保存到存储
        Storage.updateUser({ points: this.currentUser.points });
        
        // 显示消息
        if (message) {
            Utils.showToast(message);
        } else if (points > 0) {
            Utils.showToast(I18n.t('message.pointsAdded', { points }));
        } else {
            Utils.showToast(I18n.t('message.pointsDeducted', { points: Math.abs(points) }));
        }
        
        // 更新UI
        this.updateUI();
        
        // 检查成就
        this.checkAchievements();
    }
    
    // 使用积分
    usePoints(points) {
        if (!this.isLoggedIn) return false;
        
        if (this.currentUser.points < points) {
            Utils.showToast(I18n.t('game.noHints'));
            return false;
        }
        
        this.addPoints(-points);
        return true;
    }
    
    // 更新游戏统计
    updateGameStats(gameStats) {
        if (!this.isLoggedIn) return;
        
        const updates = {
            totalGames: this.currentUser.totalGames + 1,
            lastGameDate: new Date().toISOString()
        };
        
        if (gameStats.isComplete) {
            updates.completedGames = this.currentUser.completedGames + 1;
            
            // 更新最佳时间
            if (!this.currentUser.bestTime || gameStats.time < this.currentUser.bestTime) {
                updates.bestTime = gameStats.time;
            }
        }
        
        // 保存更新
        this.currentUser = { ...this.currentUser, ...updates };
        Storage.setUser(this.currentUser);
        
        // 更新UI
        this.updateUI();
        
        // 检查成就
        this.checkAchievements();
    }
    
    // 检查成就
    checkAchievements() {
        if (!this.isLoggedIn) return;
        
        const achievements = Storage.getAchievements();
        const allAchievements = AchievementsManager.getAllAchievements();
        
        allAchievements.forEach(achievement => {
            // 检查是否已经获得该成就
            if (achievements.some(a => a.id === achievement.id)) {
                return;
            }
            
            // 检查是否满足条件
            if (achievement.check(this.currentUser)) {
                // 解锁成就
                Storage.addAchievement(achievement);
                this.currentUser.achievements.push(achievement.id);
                
                // 显示成就解锁通知
                this.showAchievementUnlocked(achievement);
            }
        });
    }
    
    // 显示成就解锁通知
    showAchievementUnlocked(achievement) {
        // 创建成就解锁元素
        const achievementElement = document.createElement('div');
        achievementElement.className = 'achievement-unlock';
        achievementElement.innerHTML = `
            <div class="achievement-icon">
                <i class="fas fa-trophy"></i>
            </div>
            <div class="achievement-details">
                <h3>${I18n.t('achievement.unlocked')}</h3>
                <p>${I18n.t(`achievement.${achievement.id}`)}</p>
            </div>
        `;
        
        document.body.appendChild(achievementElement);
        
        // 显示动画
        setTimeout(() => {
            achievementElement.classList.add('show');
        }, 100);
        
        // 自动隐藏
        setTimeout(() => {
            achievementElement.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(achievementElement);
            }, 500);
        }, 3000);
    }
    
    // 密码哈希
    hashPassword(password) {
        // 简单的哈希函数（实际应用中应使用更安全的方法）
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // 转换为32位整数
        }
        return hash.toString();
    }
    
    // 显示认证界面
    showAuthScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('auth-container').classList.add('active');
    }
    
    // 显示主菜单界面
    showMenuScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('menu-container').classList.add('active');
    }
    
    // 更新UI
    updateUI() {
        if (!this.isLoggedIn) {
            // 更新登录界面
            document.getElementById('login-username').value = '';
            document.getElementById('login-password').value = '';
            document.getElementById('register-username').value = '';
            document.getElementById('register-password').value = '';
            document.getElementById('register-confirm-password').value = '';
            return;
        }
        
        // 更新主菜单界面
        const usernameElement = document.getElementById('menu-username');
        const pointsElement = document.getElementById('user-points');
        const totalGamesElement = document.getElementById('total-games');
        const achievementsElement = document.getElementById('achievements');
        const bestTimeElement = document.getElementById('best-time');
        const winRateElement = document.getElementById('win-rate');
        
        if (usernameElement) {
            usernameElement.textContent = this.currentUser.username;
        }
        
        if (pointsElement) {
            pointsElement.textContent = this.currentUser.points;
        }
        
        if (totalGamesElement) {
            totalGamesElement.textContent = this.currentUser.totalGames;
        }
        
        if (achievementsElement) {
            achievementsElement.textContent = this.currentUser.achievements.length;
        }
        
        if (bestTimeElement) {
            bestTimeElement.textContent = this.currentUser.bestTime 
                ? Utils.formatTime(this.currentUser.bestTime) 
                : '--:--';
        }
        
        if (winRateElement) {
            const winRate = this.currentUser.totalGames > 0 
                ? Math.round((this.currentUser.completedGames / this.currentUser.totalGames) * 100) 
                : 0;
            winRateElement.textContent = `${winRate}%`;
        }
    }
    
    // 获取当前用户
    getCurrentUser() {
        return this.currentUser;
    }
    
    // 检查是否已登录
    isUserLoggedIn() {
        return this.isLoggedIn;
    }
    
    // 检查是否有足够的积分
    hasEnoughPoints(points) {
        return this.isLoggedIn && this.currentUser.points >= points;
    }
}

// 创建全局实例
const authManager = new AuthManager();

// 导出
window.Auth = authManager;