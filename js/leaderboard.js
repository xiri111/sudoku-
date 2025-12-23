// 排行榜系统

// 排行榜管理类
class LeaderboardManager {
    constructor() {
        this.currentTab = 'points';
        this.leaderboardData = {
            points: [],
            games: [],
            time: []
        };
    }
    
    // 初始化排行榜
    init() {
        // 绑定事件
        this.bindEvents();
        
        // 加载排行榜数据
        this.loadLeaderboardData();
    }
    
    // 绑定事件
    bindEvents() {
        // 排行榜按钮
        document.getElementById('leaderboard-btn')?.addEventListener('click', () => {
            this.showLeaderboardScreen();
        });
        
        // 关闭排行榜
        document.getElementById('close-leaderboard-btn')?.addEventListener('click', () => {
            this.closeLeaderboard();
        });
        
        // 标签页切换
        document.querySelectorAll('.tab-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const tab = e.currentTarget.getAttribute('data-tab');
                this.switchTab(tab);
            });
        });
    }
    
    // 显示排行榜界面
    showLeaderboardScreen() {
        // 切换到排行榜界面
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('leaderboard-container').classList.add('active');
        
        // 加载并显示排行榜数据
        this.loadLeaderboardData();
        this.renderLeaderboard();
    }
    
    // 关闭排行榜
    closeLeaderboard() {
        // 切换到主菜单界面
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('menu-container').classList.add('active');
    }
    
    // 切换标签页
    switchTab(tab) {
        this.currentTab = tab;
        
        // 更新标签页按钮状态
        document.querySelectorAll('.tab-btn').forEach(button => {
            button.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
        
        // 更新标签页内容
        document.querySelectorAll('.leaderboard-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tab}-tab`).classList.add('active');
        
        // 渲染排行榜数据
        this.renderLeaderboardTab(tab);
    }
    
    // 加载排行榜数据
    loadLeaderboardData() {
        this.leaderboardData = Storage.getLeaderboard();
    }
    
    // 渲染排行榜
    renderLeaderboard() {
        // 渲染当前标签页
        this.renderLeaderboardTab(this.currentTab);
    }
    
    // 渲染标签页
    renderLeaderboardTab(tab) {
        const tabElement = document.getElementById(`${tab}-tab`);
        if (!tabElement) return;
        
        // 清空内容
        tabElement.innerHTML = '';
        
        // 获取数据
        const data = this.leaderboardData[tab] || [];
        
        if (data.length === 0) {
            // 显示空状态
            const emptyElement = document.createElement('div');
            emptyElement.className = 'leaderboard-empty';
            emptyElement.innerHTML = `
                <i class="fas fa-trophy"></i>
                <p>${I18n.t('leaderboard.empty')}</p>
            `;
            tabElement.appendChild(emptyElement);
            return;
        }
        
        // 创建排行榜项
        data.forEach((entry, index) => {
            const item = this.createLeaderboardItem(entry, index + 1, tab);
            tabElement.appendChild(item);
        });
    }
    
    // 创建排行榜项
    createLeaderboardItem(entry, rank, type) {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        
        // 排名徽章
        let rankClass = '';
        let rankIcon = '';
        
        if (rank === 1) {
            rankClass = 'gold';
            rankIcon = '<i class="fas fa-crown"></i>';
        } else if (rank === 2) {
            rankClass = 'silver';
            rankIcon = '<i class="fas fa-medal"></i>';
        } else if (rank === 3) {
            rankClass = 'bronze';
            rankIcon = '<i class="fas fa-award"></i>';
        } else {
            rankIcon = rank;
        }
        
        // 格式化值
        let formattedValue = '';
        switch (type) {
            case 'points':
                formattedValue = `${entry.value} ${I18n.t('menu.points')}`;
                break;
            case 'games':
                formattedValue = `${entry.value} ${I18n.t('leaderboard.gamesPlayed')}`;
                break;
            case 'time':
                formattedValue = Utils.formatTime(entry.value);
                break;
        }
        
        // 格式化日期
        const date = new Date(entry.date);
        const formattedDate = Utils.formatDate(date);
        
        // 检查是否为当前用户
        const isCurrentUser = Auth.isUserLoggedIn() && 
                           entry.userId === Auth.getCurrentUser().id;
        
        item.innerHTML = `
            <div class="leaderboard-rank ${rankClass}">
                ${rankIcon}
            </div>
            <div class="leaderboard-user ${isCurrentUser ? 'current-user' : ''}">
                <div class="leaderboard-username">
                    ${entry.username}
                    ${isCurrentUser ? '<span class="current-user-badge">你</span>' : ''}
                </div>
                <div class="leaderboard-date">${formattedDate}</div>
            </div>
            <div class="leaderboard-value">${formattedValue}</div>
        `;
        
        return item;
    }
    
    // 更新排行榜
    updateLeaderboard(type, entry) {
        Storage.updateLeaderboard(type, entry);
        this.loadLeaderboardData();
        
        // 如果当前在排行榜界面，更新显示
        if (document.getElementById('leaderboard-container').classList.contains('active')) {
            this.renderLeaderboard();
        }
    }
    
    // 获取用户排名
    getUserRank(type, userId) {
        const data = this.leaderboardData[type] || [];
        const index = data.findIndex(entry => entry.userId === userId);
        return index !== -1 ? index + 1 : null;
    }
    
    // 获取用户周围的数据（用于显示用户在排行榜中的位置）
    getUserSurroundingData(type, userId, range = 2) {
        const data = this.leaderboardData[type] || [];
        const userIndex = data.findIndex(entry => entry.userId === userId);
        
        if (userIndex === -1) return [];
        
        const startIndex = Math.max(0, userIndex - range);
        const endIndex = Math.min(data.length - 1, userIndex + range);
        
        return data.slice(startIndex, endIndex + 1).map((entry, index) => ({
            ...entry,
            rank: startIndex + index + 1,
            isCurrentUser: entry.userId === userId
        }));
    }
    
    // 刷新排行榜
    refreshLeaderboard() {
        this.loadLeaderboardData();
        this.renderLeaderboard();
        Utils.showToast(I18n.t('leaderboard.refreshed'));
    }
    
    // 导出排行榜数据
    exportLeaderboard() {
        const data = {
            exportDate: new Date().toISOString(),
            leaderboard: this.leaderboardData
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `leaderboard_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
        
        Utils.showToast(I18n.t('leaderboard.exported'));
    }
    
    // 重置排行榜
    resetLeaderboard() {
        Utils.showConfirm(
            I18n.t('leaderboard.resetConfirm'),
            () => {
                Storage.setLeaderboard({
                    points: [],
                    games: [],
                    time: []
                });
                
                this.leaderboardData = {
                    points: [],
                    games: [],
                    time: []
                };
                
                this.renderLeaderboard();
                Utils.showToast(I18n.t('leaderboard.reset'));
            }
        );
    }
    
    // 模拟排行榜数据（用于测试）
    generateMockData() {
        const mockUsers = [
            'Alice', 'Bob', 'Charlie', 'David', 'Eve', 
            'Frank', 'Grace', 'Henry', 'Ivy', 'Jack'
        ];
        
        const pointsData = [];
        const gamesData = [];
        const timeData = [];
        
        // 生成积分排行榜
        mockUsers.forEach((username, index) => {
            pointsData.push({
                userId: `mock_${index}`,
                username,
                value: Math.floor(Math.random() * 500) + 100 - index * 20,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
            });
        });
        
        // 生成游戏数排行榜
        mockUsers.forEach((username, index) => {
            gamesData.push({
                userId: `mock_${index}`,
                username,
                value: Math.floor(Math.random() * 100) + 20 - index * 5,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
            });
        });
        
        // 生成最佳时间排行榜
        mockUsers.forEach((username, index) => {
            timeData.push({
                userId: `mock_${index}`,
                username,
                value: Math.floor(Math.random() * 600) + 120 + index * 30,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
            });
        });
        
        // 排序数据
        pointsData.sort((a, b) => b.value - a.value);
        gamesData.sort((a, b) => b.value - a.value);
        timeData.sort((a, b) => a.value - b.value);
        
        // 保存到存储
        Storage.setLeaderboard({
            points: pointsData,
            games: gamesData,
            time: timeData
        });
        
        this.loadLeaderboardData();
        this.renderLeaderboard();
        
        Utils.showToast(I18n.t('leaderboard.mockDataGenerated'));
    }
}

// 创建全局实例
const leaderboardManager = new LeaderboardManager();

// 导出
window.Leaderboard = leaderboardManager;