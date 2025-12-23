// 主应用文件 - 整合所有模块

// 应用主类
class SudokuApp {
    constructor() {
        this.isInitialized = false;
        this.currentScreen = 'auth';
        this.modules = {};
    }
    
    // 初始化应用
    async init() {
        try {
            // 显示加载屏幕
            this.showLoadingScreen();
            
            // 初始化存储
            initializeStorage();
            
            // 初始化国际化
            I18n.init();
            
            // 初始化各个模块
            await this.initModules();
            
            // 绑定全局事件
            this.bindGlobalEvents();
            
            // 设置初始界面
            this.setInitialScreen();
            
            // 隐藏加载屏幕
            this.hideLoadingScreen();
            
            this.isInitialized = true;
            console.log('数独应用初始化完成');
            
        } catch (error) {
            console.error('应用初始化失败:', error);
            this.showErrorScreen(error);
        }
    }
    
    // 显示加载屏幕
    showLoadingScreen() {
        const loadingScreen = document.createElement('div');
        loadingScreen.id = 'loading-screen';
        loadingScreen.className = 'loading-screen show';
        loadingScreen.innerHTML = `
            <div class="loading-spinner"></div>
            <div class="loading-text">${I18n.t('loading')}</div>
        `;
        document.body.appendChild(loadingScreen);
    }
    
    // 隐藏加载屏幕
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(loadingScreen);
            }, 300);
        }
    }
    
    // 显示错误屏幕
    showErrorScreen(error) {
        this.hideLoadingScreen();
        
        const errorScreen = document.createElement('div');
        errorScreen.className = 'error-screen';
        errorScreen.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h2>${I18n.t('error')}</h2>
                <p>${error.message || I18n.t('message.initError')}</p>
                <button class="btn-primary" id="retry-btn">
                    <i class="fas fa-redo"></i>
                    ${I18n.t('retry')}
                </button>
            </div>
        `;
        
        document.body.appendChild(errorScreen);
        
        // 重试按钮
        document.getElementById('retry-btn').addEventListener('click', () => {
            document.body.removeChild(errorScreen);
            this.init();
        });
    }
    
    // 初始化模块
    async initModules() {
        // 初始化认证模块
        this.modules.auth = Auth;
        this.modules.auth.init();
        
        // 初始化游戏模块
        this.modules.game = Game;
        this.modules.game.init();
        
        // 初始化自定义数独模块
        this.modules.custom = CustomSudoku;
        this.modules.custom.init();
        
        // 初始化排行榜模块
        this.modules.leaderboard = Leaderboard;
        this.modules.leaderboard.init();
        
        // 初始化成就模块
        this.modules.achievements = Achievements;
        this.modules.achievements.init();
        
        // 初始化其他功能
        this.initOtherFeatures();
    }
    
    // 初始化其他功能
    initOtherFeatures() {
        // 帮助按钮
        document.getElementById('help-btn')?.addEventListener('click', () => {
            this.showHelpScreen();
        });
        
        // 语言设置按钮
        document.getElementById('language-btn')?.addEventListener('click', () => {
            this.showLanguageModal();
        });
        
        // 特殊数独按钮
        document.getElementById('special-sudoku-btn')?.addEventListener('click', () => {
            this.modules.specialSudoku.showSpecialSudokuSelection();
        });
        
        // 关闭模态框按钮
        document.getElementById('close-help-btn')?.addEventListener('click', () => {
            this.closeModal('help-container');
        });
        
        document.getElementById('close-language-modal')?.addEventListener('click', () => {
            this.closeModal('language-modal');
        });
        
        // 语言选择
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const lang = e.currentTarget.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
    }
    
    // 绑定全局事件
    bindGlobalEvents() {
        // 窗口大小变化
        window.addEventListener('resize', Utils.debounce(() => {
            this.handleResize();
        }, 250));
        
        // 页面可见性变化
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
        
        // 在线/离线状态
        window.addEventListener('online', () => {
            Utils.showToast(I18n.t('message.online'));
        });
        
        window.addEventListener('offline', () => {
            Utils.showToast(I18n.t('message.offline'));
        });
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeyPress(e);
        });
        
        // 阻止默认的拖放行为
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        document.addEventListener('drop', (e) => {
            e.preventDefault();
        });
    }
    
    // 设置初始界面
    setInitialScreen() {
        // 检查用户是否已登录
        if (Auth.isUserLoggedIn()) {
            this.showScreen('menu');
            this.currentScreen = 'menu';
        } else {
            this.showScreen('auth');
            this.currentScreen = 'auth';
        }
    }
    
    // 显示屏幕
    showScreen(screenId) {
        // 隐藏所有屏幕
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // 显示目标屏幕
        const targetScreen = document.getElementById(`${screenId}-container`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }
    
    // 显示帮助界面
    showHelpScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('help-container').classList.add('active');
    }
    
    // 显示语言设置模态框
    showLanguageModal() {
        const modal = document.getElementById('language-modal');
        if (modal) {
            modal.classList.add('active');
            
            // 更新当前语言选项
            document.querySelectorAll('.language-option').forEach(option => {
                option.classList.remove('active');
                if (option.getAttribute('data-lang') === I18n.getCurrentLanguage()) {
                    option.classList.add('active');
                }
            });
        }
    }
    
    // 显示特殊数独选项
    showSpecialSudokuOptions() {
        Utils.showConfirm(
            I18n.t('special.comingSoon'),
            () => {
                // 这里可以实现特殊数独的选择界面
                Utils.showToast(I18n.t('special.developmentInProgress'));
            }
        );
    }
    
    // 关闭模态框
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }
    
    // 切换语言
    changeLanguage(lang) {
        if (I18n.setLanguage(lang)) {
            // 更新所有文本
            I18n.updateTexts();
            
            // 更新认证模块的UI
            this.modules.auth.updateUI();
            
            // 更新游戏模块的UI
            if (this.modules.game) {
                this.modules.game.updateUI();
            }
            
            // 关闭语言模态框
            this.closeModal('language-modal');
            
            Utils.showToast(I18n.t('message.languageChanged'));
        }
    }
    
    // 处理窗口大小变化
    handleResize() {
        // 这里可以添加响应式布局的调整逻辑
        if (window.innerWidth < 768) {
            document.body.classList.add('mobile');
        } else {
            document.body.classList.remove('mobile');
        }
    }
    
    // 处理页面可见性变化
    handleVisibilityChange() {
        if (document.hidden) {
            // 页面隐藏时的处理
            if (this.currentScreen === 'game' && this.modules.game) {
                this.modules.game.pauseGame();
            }
        } else {
            // 页面显示时的处理
            // 可以在这里实现恢复逻辑
        }
    }
    
    // 处理全局键盘快捷键
    handleGlobalKeyPress(e) {
        // Ctrl/Cmd + K: 快速搜索（如果有的话）
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // 这里可以实现快速搜索功能
        }
        
        // Esc: 关闭模态框
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }
        
        // F1: 显示帮助
        if (e.key === 'F1') {
            e.preventDefault();
            this.showHelpScreen();
        }
        
        // Ctrl/Cmd + L: 语言设置
        if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
            e.preventDefault();
            this.showLanguageModal();
        }
    }
    
    // 获取应用信息
    getAppInfo() {
        return {
            name: '数独游戏',
            version: '1.0.0',
            description: '一个功能完整的数独游戏',
            author: 'Sudoku Game Team',
            buildDate: new Date().toISOString(),
            modules: Object.keys(this.modules),
            currentScreen: this.currentScreen,
            isInitialized: this.isInitialized
        };
    }
    
    // 导出应用数据
    exportAppData() {
        const data = {
            appInfo: this.getAppInfo(),
            userData: Auth.getCurrentUser(),
            settings: Storage.getSettings(),
            statistics: Storage.getStatistics(),
            achievements: Storage.getAchievements(),
            leaderboard: Storage.getLeaderboard(),
            customPuzzles: Storage.getCustomPuzzles(),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `sudoku_backup_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
        
        Utils.showToast(I18n.t('message.dataExported'));
    }
    
    // 导入应用数据
    importAppData(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                // 验证数据格式
                if (!data.userData || !data.settings) {
                    throw new Error('Invalid data format');
                }
                
                // 导入数据
                Storage.setUser(data.userData);
                Storage.setSettings(data.settings);
                
                if (data.statistics) {
                    Storage.setStatistics(data.statistics);
                }
                
                if (data.achievements) {
                    Storage.setAchievements(data.achievements);
                }
                
                if (data.leaderboard) {
                    Storage.setLeaderboard(data.leaderboard);
                }
                
                if (data.customPuzzles) {
                    Storage.setCustomPuzzles(data.customPuzzles);
                }
                
                // 重新初始化应用
                this.init();
                
                Utils.showToast(I18n.t('message.dataImported'));
                
            } catch (error) {
                console.error('导入数据失败:', error);
                Utils.showToast(I18n.t('message.importError'));
            }
        };
        
        reader.readAsText(file);
    }
    
    // 重置应用数据
    resetAppData() {
        Utils.showConfirm(
            I18n.t('message.resetConfirm'),
            () => {
                Storage.resetAllData();
                
                // 重新初始化应用
                this.init();
                
                Utils.showToast(I18n.t('message.dataReset'));
            }
        );
    }
    
    // 检查应用更新
    checkForUpdates() {
        // 这里可以实现检查更新的逻辑
        Utils.showToast(I18n.t('message.checkingUpdates'));
        
        // 模拟检查更新
        setTimeout(() => {
            Utils.showToast(I18n.t('message.noUpdates'));
        }, 2000);
    }
}

// 创建应用实例
const app = new SudokuApp();

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// 导出应用实例
window.App = app;

// 添加一些全局调试功能（仅在开发环境）
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.debugApp = {
        app,
        exportData: () => app.exportAppData(),
        importData: (file) => app.importAppData(file),
        resetData: () => app.resetAppData(),
        checkUpdates: () => app.checkForUpdates(),
        getAppInfo: () => app.getAppInfo(),
        
        // 添加积分
        addPoints: (points) => {
            if (Auth.isUserLoggedIn()) {
                Auth.addPoints(points);
            }
        },
        
        // 解锁所有成就
        unlockAllAchievements: () => {
            const allAchievements = Achievements.getAllAchievements();
            allAchievements.forEach(achievement => {
                Storage.addAchievement(achievement);
                Achievements.showAchievementUnlocked(achievement);
            });
        },
        
        // 生成测试数据
        generateTestData: () => {
            Leaderboard.generateMockData();
        },
        
        // 完成当前游戏
        completeCurrentGame: () => {
            if (Game.sudoku && !Game.sudoku.isComplete) {
                // 填入所有正确答案
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (Game.sudoku.board[row][col] === 0) {
                            Game.sudoku.board[row][col] = Game.sudoku.solution[row][col];
                        }
                    }
                }
                Game.sudoku.isComplete = true;
                Game.gameComplete();
            }
        }
    };
    
    console.log('调试功能已启用，使用 window.debugApp 访问');
}