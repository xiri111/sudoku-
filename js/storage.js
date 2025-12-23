// 本地存储管理

// 存储键名
const STORAGE_KEYS = {
    USER: 'sudoku_user',
    GAME_STATE: 'sudoku_game_state',
    SETTINGS: 'sudoku_settings',
    STATISTICS: 'sudoku_statistics',
    ACHIEVEMENTS: 'sudoku_achievements',
    LEADERBOARD: 'sudoku_leaderboard',
    CUSTOM_PUZZLES: 'sudoku_custom_puzzles'
};

// 默认数据
const DEFAULT_DATA = {
    user: {
        id: null,
        username: '',
        points: 0,
        totalGames: 0,
        completedGames: 0,
        bestTime: null,
        achievements: [],
        loginStreak: 0,
        lastLoginDate: null,
        registrationDate: null
    },
    settings: {
        language: 'zh-CN',
        soundEnabled: true,
        animationEnabled: true,
        notesMode: false,
        autoCheckErrors: true,
        highlightDuplicates: true,
        theme: 'light'
    },
    statistics: {
        gamesByDifficulty: {
            easy: { played: 0, completed: 0, bestTime: null },
            normal: { played: 0, completed: 0, bestTime: null },
            hard: { played: 0, completed: 0, bestTime: null },
            expert: { played: 0, completed: 0, bestTime: null }
        },
        hintsUsed: 0,
        totalHintsUsed: 0,
        averageTime: null,
        totalTime: 0,
        currentStreak: 0,
        bestStreak: 0
    },
    achievements: [],
    leaderboard: {
        points: [],
        games: [],
        time: []
    },
    customPuzzles: []
};

// 存储管理类
class StorageManager {
    // 获取存储的数据
    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error(`获取存储数据失败: ${key}`, error);
            return defaultValue;
        }
    }
    
    // 设置存储的数据
    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`设置存储数据失败: ${key}`, error);
            return false;
        }
    }
    
    // 删除存储的数据
    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`删除存储数据失败: ${key}`, error);
            return false;
        }
    }
    
    // 清空所有存储数据
    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('清空存储数据失败', error);
            return false;
        }
    }
    
    // 用户数据管理
    static getUser() {
        return this.get(STORAGE_KEYS.USER, DEFAULT_DATA.user);
    }
    
    static setUser(user) {
        return this.set(STORAGE_KEYS.USER, user);
    }
    
    static updateUser(updates) {
        const user = this.getUser();
        const updatedUser = { ...user, ...updates };
        return this.setUser(updatedUser);
    }
    
    static isUserLoggedIn() {
        const user = this.getUser();
        return !!user.id;
    }
    
    static logoutUser() {
        this.remove(STORAGE_KEYS.USER);
        this.remove(STORAGE_KEYS.GAME_STATE);
    }
    
    // 游戏状态管理
    static getGameState() {
        return this.get(STORAGE_KEYS.GAME_STATE, null);
    }
    
    static setGameState(gameState) {
        return this.set(STORAGE_KEYS.GAME_STATE, gameState);
    }
    
    static clearGameState() {
        return this.remove(STORAGE_KEYS.GAME_STATE);
    }
    
    // 设置管理
    static getSettings() {
        const settings = this.get(STORAGE_KEYS.SETTINGS, DEFAULT_DATA.settings);
        return { ...DEFAULT_DATA.settings, ...settings };
    }
    
    static setSettings(settings) {
        return this.set(STORAGE_KEYS.SETTINGS, settings);
    }
    
    static updateSettings(updates) {
        const settings = this.getSettings();
        const updatedSettings = { ...settings, ...updates };
        return this.setSettings(updatedSettings);
    }
    
    // 统计数据管理
    static getStatistics() {
        return this.get(STORAGE_KEYS.STATISTICS, DEFAULT_DATA.statistics);
    }
    
    static setStatistics(statistics) {
        return this.set(STORAGE_KEYS.STATISTICS, statistics);
    }
    
    static updateStatistics(updates) {
        const statistics = this.getStatistics();
        const updatedStatistics = { ...statistics, ...updates };
        return this.setStatistics(updatedStatistics);
    }
    
    // 成就管理
    static getAchievements() {
        return this.get(STORAGE_KEYS.ACHIEVEMENTS, DEFAULT_DATA.achievements);
    }
    
    static setAchievements(achievements) {
        return this.set(STORAGE_KEYS.ACHIEVEMENTS, achievements);
    }
    
    static addAchievement(achievement) {
        const achievements = this.getAchievements();
        
        // 检查是否已经获得该成就
        if (achievements.some(a => a.id === achievement.id)) {
            return false;
        }
        
        achievements.push({
            ...achievement,
            unlockedAt: new Date().toISOString()
        });
        
        return this.setAchievements(achievements);
    }
    
    // 排行榜管理
    static getLeaderboard() {
        return this.get(STORAGE_KEYS.LEADERBOARD, DEFAULT_DATA.leaderboard);
    }
    
    static setLeaderboard(leaderboard) {
        return this.set(STORAGE_KEYS.LEADERBOARD, leaderboard);
    }
    
    static updateLeaderboard(type, entry) {
        const leaderboard = this.getLeaderboard();
        
        if (!leaderboard[type]) {
            leaderboard[type] = [];
        }
        
        // 检查是否已存在该用户的记录
        const existingIndex = leaderboard[type].findIndex(item => item.userId === entry.userId);
        
        if (existingIndex !== -1) {
            // 更新现有记录
            leaderboard[type][existingIndex] = { ...leaderboard[type][existingIndex], ...entry };
        } else {
            // 添加新记录
            leaderboard[type].push(entry);
        }
        
        // 按值排序
        leaderboard[type].sort((a, b) => {
            if (type === 'time') {
                return a.value - b.value; // 时间越小越好
            } else {
                return b.value - a.value; // 其他值越大越好
            }
        });
        
        // 只保留前100名
        leaderboard[type] = leaderboard[type].slice(0, 100);
        
        return this.setLeaderboard(leaderboard);
    }
    
    // 自定义谜题管理
    static getCustomPuzzles() {
        return this.get(STORAGE_KEYS.CUSTOM_PUZZLES, DEFAULT_DATA.customPuzzles);
    }
    
    static setCustomPuzzles(puzzles) {
        return this.set(STORAGE_KEYS.CUSTOM_PUZZLES, puzzles);
    }
    
    static addCustomPuzzle(puzzle) {
        const puzzles = this.getCustomPuzzles();
        puzzles.push({
            ...puzzle,
            id: Utils.generateId(),
            createdAt: new Date().toISOString()
        });
        return this.setCustomPuzzles(puzzles);
    }
    
    static deleteCustomPuzzle(id) {
        const puzzles = this.getCustomPuzzles();
        const filteredPuzzles = puzzles.filter(puzzle => puzzle.id !== id);
        return this.setCustomPuzzles(filteredPuzzles);
    }
    
    // 数据导出
    static exportData() {
        const data = {};
        
        // 获取所有存储键
        Object.values(STORAGE_KEYS).forEach(key => {
            data[key] = this.get(key);
        });
        
        return data;
    }
    
    // 数据导入
    static importData(data) {
        try {
            Object.entries(data).forEach(([key, value]) => {
                this.set(key, value);
            });
            return true;
        } catch (error) {
            console.error('导入数据失败', error);
            return false;
        }
    }
    
    // 重置所有数据
    static resetAllData() {
        Object.values(STORAGE_KEYS).forEach(key => {
            this.remove(key);
        });
        return true;
    }
    
    // 获取存储使用情况
    static getStorageUsage() {
        let totalSize = 0;
        
        Object.values(STORAGE_KEYS).forEach(key => {
            const item = localStorage.getItem(key);
            if (item) {
                totalSize += item.length;
            }
        });
        
        return {
            used: totalSize,
            total: 5 * 1024 * 1024, // 假设总容量为5MB
            percentage: (totalSize / (5 * 1024 * 1024)) * 100
        };
    }
}

// 初始化存储
function initializeStorage() {
    // 确保所有默认数据都存在
    Object.entries(DEFAULT_DATA).forEach(([key, defaultValue]) => {
        const storageKey = STORAGE_KEYS[key.toUpperCase()];
        if (storageKey && !StorageManager.get(storageKey)) {
            StorageManager.set(storageKey, defaultValue);
        }
    });
}

// 检查登录连续性
function checkLoginStreak() {
    const user = StorageManager.getUser();
    const today = new Date();
    
    if (!user.lastLoginDate) {
        // 首次登录
        StorageManager.updateUser({
            loginStreak: 1,
            lastLoginDate: today.toISOString()
        });
        return 1;
    }
    
    const lastLogin = new Date(user.lastLoginDate);
    const daysDiff = Utils.daysBetween(lastLogin, today);
    
    if (daysDiff === 0) {
        // 今天已经登录过
        return user.loginStreak;
    } else if (daysDiff === 1) {
        // 连续登录
        const newStreak = user.loginStreak + 1;
        StorageManager.updateUser({
            loginStreak: newStreak,
            lastLoginDate: today.toISOString()
        });
        return newStreak;
    } else {
        // 中断了连续登录
        StorageManager.updateUser({
            loginStreak: 1,
            lastLoginDate: today.toISOString()
        });
        return 1;
    }
}

// 计算连续登录奖励
function calculateLoginReward(streak) {
    if (streak === 1) return 2;
    if (streak <= 7) return 2;
    if (streak <= 30) return 5;
    return 10;
}

// 导出存储管理器
window.Storage = StorageManager;
window.initializeStorage = initializeStorage;
window.checkLoginStreak = checkLoginStreak;
window.calculateLoginReward = calculateLoginReward;