// 成就系统

// 成就管理类
class AchievementsManager {
    constructor() {
        this.achievements = [];
        this.unlockedAchievements = [];
    }
    
    // 初始化成就系统
    init() {
        // 定义所有成就
        this.defineAchievements();
        
        // 加载已解锁的成就
        this.loadUnlockedAchievements();
    }
    
    // 定义所有成就
    defineAchievements() {
        this.achievements = [
            {
                id: 'firstGame',
                name: '初次尝试',
                description: '完成第一局数独游戏',
                icon: 'fas fa-play',
                points: 5,
                check: (user) => user.completedGames >= 1
            },
            {
                id: 'speedDemon',
                name: '极速达人',
                description: '在5分钟内完成一局游戏',
                icon: 'fas fa-bolt',
                points: 15,
                check: (user) => user.bestTime && user.bestTime <= 300
            },
            {
                id: 'perfectGame',
                name: '完美通关',
                description: '不使用提示完成专家难度',
                icon: 'fas fa-star',
                points: 30,
                check: (user) => {
                    // 这里需要更复杂的逻辑来检查是否完成过专家难度且未使用提示
                    // 简化版本：假设有专门的标记
                    return user.perfectExpertGames > 0;
                }
            },
            {
                id: 'streakMaster',
                name: '连胜大师',
                description: '连续完成10局游戏',
                icon: 'fas fa-fire',
                points: 20,
                check: (user) => user.currentStreak >= 10
            },
            {
                id: 'collector',
                name: '积分收藏家',
                description: '累计获得100积分',
                icon: 'fas fa-coins',
                points: 10,
                check: (user) => user.totalPointsEarned >= 100
            },
            {
                id: 'hintAvoider',
                name: '独立思考',
                description: '连续完成5局游戏不使用提示',
                icon: 'fas fa-brain',
                points: 15,
                check: (user) => user.noHintStreak >= 5
            },
            {
                id: 'dailyPlayer',
                name: '日常玩家',
                description: '连续7天登录游戏',
                icon: 'fas fa-calendar-check',
                points: 10,
                check: (user) => user.loginStreak >= 7
            },
            {
                id: 'explorer',
                name: '探索者',
                description: '尝试所有难度等级',
                icon: 'fas fa-compass',
                points: 15,
                check: (user) => {
                    return user.difficultiesPlayed && 
                           user.difficultiesPlayed.includes('easy') &&
                           user.difficultiesPlayed.includes('normal') &&
                           user.difficultiesPlayed.includes('hard') &&
                           user.difficultiesPlayed.includes('expert');
                }
            },
            {
                id: 'customCreator',
                name: '创作者',
                description: '创建并完成一个自定义数独',
                icon: 'fas fa-paint-brush',
                points: 20,
                check: (user) => user.customGamesCompleted > 0
            },
            {
                id: 'puzzleMaster',
                name: '数独大师',
                description: '完成100局游戏',
                icon: 'fas fa-crown',
                points: 50,
                check: (user) => user.completedGames >= 100
            },
            {
                id: 'timeAttack',
                name: '时间挑战者',
                description: '在3分钟内完成一局游戏',
                icon: 'fas fa-stopwatch',
                points: 25,
                check: (user) => user.bestTime && user.bestTime <= 180
            },
            {
                id: 'marathon',
                name: '马拉松玩家',
                description: '游戏总时长超过10小时',
                icon: 'fas fa-hourglass-half',
                points: 20,
                check: (user) => user.totalPlayTime && user.totalPlayTime >= 36000
            },
            {
                id: 'perfectionist',
                name: '完美主义者',
                description: '连续完成5局游戏且每局无错误',
                icon: 'fas fa-gem',
                points: 25,
                check: (user) => user.perfectGamesStreak >= 5
            },
            {
                id: 'varietyPlayer',
                name: '多样性玩家',
                description: '完成10局不同类型的数独',
                icon: 'fas fa-th',
                points: 15,
                check: (user) => {
                    return user.gameTypesPlayed && 
                           Object.keys(user.gameTypesPlayed).length >= 10;
                }
            },
            {
                id: 'pointSaver',
                name: '节俭玩家',
                description: '累计获得500积分且未使用任何提示',
                icon: 'fas fa-piggy-bank',
                points: 30,
                check: (user) => user.points >= 500 && user.totalHintsUsed === 0
            }
        ];
    }
    
    // 加载已解锁的成就
    loadUnlockedAchievements() {
        this.unlockedAchievements = Storage.getAchievements();
    }
    
    // 获取所有成就
    getAllAchievements() {
        return this.achievements;
    }
    
    // 获取已解锁的成就
    getUnlockedAchievements() {
        return this.unlockedAchievements;
    }
    
    // 获取未解锁的成就
    getLockedAchievements() {
        const unlockedIds = this.unlockedAchievements.map(a => a.id);
        return this.achievements.filter(a => !unlockedIds.includes(a.id));
    }
    
    // 检查并解锁成就
    checkAchievements(user, gameStats = null) {
        const newUnlocks = [];
        
        this.achievements.forEach(achievement => {
            // 检查是否已经解锁
            if (this.unlockedAchievements.some(a => a.id === achievement.id)) {
                return;
            }
            
            // 检查是否满足条件
            if (achievement.check(user, gameStats)) {
                // 解锁成就
                this.unlockAchievement(achievement);
                newUnlocks.push(achievement);
            }
        });
        
        return newUnlocks;
    }
    
    // 解锁成就
    unlockAchievement(achievement) {
        // 添加到已解锁列表
        const unlockedAchievement = {
            ...achievement,
            unlockedAt: new Date().toISOString()
        };
        
        this.unlockedAchievements.push(unlockedAchievement);
        Storage.addAchievement(unlockedAchievement);
        
        // 显示解锁通知
        this.showAchievementUnlocked(unlockedAchievement);
        
        // 添加成就积分
        if (Auth.isUserLoggedIn()) {
            Auth.addPoints(achievement.points, I18n.t('message.achievementPoints', { 
                points: achievement.points,
                achievement: I18n.t(`achievement.${achievement.id}`)
            }));
        }
    }
    
    // 显示成就解锁通知
    showAchievementUnlocked(achievement) {
        // 创建成就解锁元素
        const achievementElement = document.createElement('div');
        achievementElement.className = 'achievement-unlock';
        achievementElement.innerHTML = `
            <div class="achievement-icon">
                <i class="${achievement.icon}"></i>
            </div>
            <div class="achievement-details">
                <h3>${I18n.t('achievement.unlocked')}</h3>
                <p>${I18n.t(`achievement.${achievement.id}`)}</p>
                <div class="achievement-points">+${achievement.points} ${I18n.t('menu.points')}</div>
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
                if (document.body.contains(achievementElement)) {
                    document.body.removeChild(achievementElement);
                }
            }, 500);
        }, 4000);
        
        // 创建粒子效果
        Utils.createParticles(window.innerWidth / 2, 100, 20, '#ffd700');
    }
    
    // 获取成就进度
    getAchievementProgress(achievement, user) {
        // 这里需要根据每个成就的具体条件计算进度
        // 简化版本，实际应用中需要更详细的实现
        
        switch (achievement.id) {
            case 'firstGame':
                return {
                    current: Math.min(user.completedGames, 1),
                    target: 1,
                    percentage: Math.min(user.completedGames * 100, 100)
                };
                
            case 'speedDemon':
                const bestTime = user.bestTime || Infinity;
                const targetTime = 300; // 5分钟
                return {
                    current: bestTime <= targetTime ? targetTime : Math.max(targetTime - (bestTime - targetTime), 0),
                    target: targetTime,
                    percentage: bestTime <= targetTime ? 100 : Math.max(0, (targetTime - (bestTime - targetTime)) / targetTime * 100)
                };
                
            case 'streakMaster':
                return {
                    current: Math.min(user.currentStreak, 10),
                    target: 10,
                    percentage: Math.min(user.currentStreak * 10, 100)
                };
                
            case 'collector':
                return {
                    current: Math.min(user.totalPointsEarned, 100),
                    target: 100,
                    percentage: Math.min(user.totalPointsEarned, 100)
                };
                
            case 'dailyPlayer':
                return {
                    current: Math.min(user.loginStreak, 7),
                    target: 7,
                    percentage: Math.min(user.loginStreak / 7 * 100, 100)
                };
                
            case 'puzzleMaster':
                return {
                    current: Math.min(user.completedGames, 100),
                    target: 100,
                    percentage: Math.min(user.completedGames, 100)
                };
                
            default:
                return {
                    current: 0,
                    target: 1,
                    percentage: 0
                };
        }
    }
    
    // 获取成就统计
    getAchievementStats() {
        const total = this.achievements.length;
        const unlocked = this.unlockedAchievements.length;
        const locked = total - unlocked;
        const totalPoints = this.unlockedAchievements.reduce((sum, a) => sum + (a.points || 0), 0);
        
        return {
            total,
            unlocked,
            locked,
            completionRate: Math.round((unlocked / total) * 100),
            totalPoints
        };
    }
    
    // 获取最近解锁的成就
    getRecentAchievements(count = 5) {
        return [...this.unlockedAchievements]
            .sort((a, b) => new Date(b.unlockedAt) - new Date(a.unlockedAt))
            .slice(0, count);
    }
    
    // 获取成就分类
    getAchievementCategories() {
        const categories = {
            gameplay: {
                name: '游戏玩法',
                icon: 'fas fa-gamepad',
                achievements: []
            },
            skill: {
                name: '技能挑战',
                icon: 'fas fa-trophy',
                achievements: []
            },
            dedication: {
                name: '坚持不懈',
                icon: 'fas fa-calendar-alt',
                achievements: []
            },
            special: {
                name: '特殊成就',
                icon: 'fas fa-star',
                achievements: []
            }
        };
        
        // 将成就分类
        this.achievements.forEach(achievement => {
            let category;
            
            switch (achievement.id) {
                case 'firstGame':
                case 'explorer':
                case 'customCreator':
                case 'varietyPlayer':
                    category = categories.gameplay;
                    break;
                    
                case 'speedDemon':
                case 'perfectGame':
                case 'timeAttack':
                case 'perfectionist':
                case 'hintAvoider':
                    category = categories.skill;
                    break;
                    
                case 'streakMaster':
                case 'dailyPlayer':
                case 'puzzleMaster':
                case 'marathon':
                    category = categories.dedication;
                    break;
                    
                default:
                    category = categories.special;
            }
            
            category.achievements.push(achievement);
        });
        
        return categories;
    }
    
    // 显示成就界面
    showAchievementsScreen() {
        // 这里可以实现一个专门的成就界面
        // 由于HTML中没有这个界面，这里只是一个示例
        
        const stats = this.getAchievementStats();
        const categories = this.getAchievementCategories();
        
        console.log('成就统计:', stats);
        console.log('成就分类:', categories);
        
        // 可以创建一个模态框来显示成就
        this.showAchievementsModal(stats, categories);
    }
    
    // 显示成就模态框
    showAchievementsModal(stats, categories) {
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content achievements-modal">
                <div class="modal-header">
                    <h2>${I18n.t('menu.achievements')}</h2>
                    <button class="btn-icon close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="achievements-stats">
                        <div class="stat-card">
                            <i class="fas fa-trophy"></i>
                            <div class="stat-value">${stats.unlocked}/${stats.total}</div>
                            <div class="stat-label">${I18n.t('achievements.unlocked')}</div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-percentage"></i>
                            <div class="stat-value">${stats.completionRate}%</div>
                            <div class="stat-label">${I18n.t('achievements.completion')}</div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-coins"></i>
                            <div class="stat-value">${stats.totalPoints}</div>
                            <div class="stat-label">${I18n.t('achievements.points')}</div>
                        </div>
                    </div>
                    
                    <div class="achievements-categories">
                        ${Object.values(categories).map(category => `
                            <div class="achievement-category">
                                <h3><i class="${category.icon}"></i> ${category.name}</h3>
                                <div class="achievement-list">
                                    ${category.achievements.map(achievement => {
                                        const isUnlocked = this.unlockedAchievements.some(a => a.id === achievement.id);
                                        return `
                                            <div class="achievement-item ${isUnlocked ? 'unlocked' : 'locked'}">
                                                <div class="achievement-icon">
                                                    <i class="${achievement.icon}"></i>
                                                </div>
                                                <div class="achievement-info">
                                                    <h4>${achievement.name}</h4>
                                                    <p>${achievement.description}</p>
                                                    <div class="achievement-points">+${achievement.points} ${I18n.t('menu.points')}</div>
                                                </div>
                                                ${isUnlocked ? '<div class="achievement-status"><i class="fas fa-check"></i></div>' : ''}
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 添加关闭事件
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        });
        
        // 点击背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            }
        });
    }
    
    // 重置成就
    resetAchievements() {
        Utils.showConfirm(
            I18n.t('achievements.resetConfirm'),
            () => {
                Storage.setAchievements([]);
                this.unlockedAchievements = [];
                Utils.showToast(I18n.t('achievements.reset'));
            }
        );
    }
}

// 创建全局实例
const achievementsManager = new AchievementsManager();

// 导出
window.Achievements = achievementsManager;