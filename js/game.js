// 游戏控制逻辑

// 游戏管理类
class GameManager {
    constructor() {
        this.sudoku = null;
        this.currentDifficulty = 'normal';
        this.timerInterval = null;
        this.isNotesMode = false;
        this.selectedCell = null;
        this.isPaused = false;
    }
    
    // 初始化游戏
    init() {
        // 绑定事件
        this.bindEvents();
        
        // 检查是否有保存的游戏状态
        const savedGameState = Storage.getGameState();
        if (savedGameState) {
            this.loadGameState(savedGameState);
        }
    }
    
    // 绑定事件
    bindEvents() {
        // 难度选择
        document.querySelectorAll('[data-difficulty]').forEach(button => {
            button.addEventListener('click', (e) => {
                const difficulty = e.currentTarget.getAttribute('data-difficulty');
                this.startNewGame(difficulty);
            });
        });
        
        // 返回菜单
        document.getElementById('back-to-menu-btn')?.addEventListener('click', () => {
            this.backToMenu();
        });
        
        // 暂停/继续游戏
        document.getElementById('pause-btn')?.addEventListener('click', () => {
            this.togglePause();
        });
        
        // 提示功能
        document.getElementById('hint-btn')?.addEventListener('click', () => {
            this.useHint();
        });
        
        // 笔记模式
        document.getElementById('notes-btn')?.addEventListener('click', () => {
            this.toggleNotesMode();
        });
        
        // 数字按钮
        document.querySelectorAll('.number-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const number = parseInt(e.currentTarget.getAttribute('data-number'));
                this.inputNumber(number);
            });
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('game-container').classList.contains('active')) {
                this.handleKeyPress(e);
            }
        });
        
        // 模态框事件
        document.getElementById('resume-btn')?.addEventListener('click', () => {
            this.resumeGame();
        });
        
        document.getElementById('restart-btn')?.addEventListener('click', () => {
            this.restartGame();
        });
        
        document.getElementById('quit-btn')?.addEventListener('click', () => {
            this.backToMenu();
        });
        
        document.getElementById('play-again-btn')?.addEventListener('click', () => {
            this.startNewGame(this.currentDifficulty);
        });
        
        document.getElementById('back-to-menu-from-complete')?.addEventListener('click', () => {
            this.backToMenu();
        });
        
        // 关闭模态框
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }
    
    // 开始新游戏
    startNewGame(difficulty) {
        // 检查用户是否登录
        if (!Auth.isUserLoggedIn()) {
            Utils.showToast(I18n.t('message.loginRequired'));
            return;
        }
        
        this.currentDifficulty = difficulty;
        
        // 创建新的数独实例
        this.sudoku = new Sudoku();
        this.sudoku.createPuzzle(difficulty);
        
        // 重置游戏状态
        this.isPaused = false;
        this.isNotesMode = false;
        this.selectedCell = null;
        
        // 切换到游戏界面
        this.showGameScreen();
        
        // 渲染游戏板
        this.renderBoard();
        
        // 开始计时
        this.startTimer();
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 加载游戏状态
    loadGameState(gameState) {
        this.sudoku = new Sudoku();
        this.sudoku.board = gameState.board;
        this.sudoku.solution = gameState.solution;
        this.sudoku.initialBoard = gameState.initialBoard;
        this.sudoku.notes = gameState.notes.map(row => row.map(cell => new Set(cell)));
        this.sudoku.difficulty = gameState.difficulty;
        this.sudoku.selectedCell = gameState.selectedCell;
        this.sudoku.history = gameState.history;
        this.sudoku.hintsUsed = gameState.hintsUsed;
        this.sudoku.elapsedTime = gameState.elapsedTime;
        this.sudoku.isComplete = gameState.isComplete;
        
        this.currentDifficulty = gameState.difficulty;
        this.isPaused = gameState.isPaused;
        this.isNotesMode = gameState.isNotesMode;
        this.selectedCell = gameState.selectedCell;
        
        // 切换到游戏界面
        this.showGameScreen();
        
        // 渲染游戏板
        this.renderBoard();
        
        // 更新UI
        this.updateUI();
        
        // 如果游戏未完成且未暂停，恢复计时
        if (!this.sudoku.isComplete && !this.isPaused) {
            this.startTimer();
        }
    }
    
    // 保存游戏状态
    saveGameState() {
        if (!this.sudoku) return;
        
        const gameState = {
            board: this.sudoku.board,
            solution: this.sudoku.solution,
            initialBoard: this.sudoku.initialBoard,
            notes: this.sudoku.notes.map(row => row.map(cell => Array.from(cell))),
            difficulty: this.sudoku.difficulty,
            selectedCell: this.sudoku.selectedCell,
            history: this.sudoku.history,
            hintsUsed: this.sudoku.hintsUsed,
            elapsedTime: this.sudoku.elapsedTime,
            isComplete: this.sudoku.isComplete,
            isPaused: this.isPaused,
            isNotesMode: this.isNotesMode
        };
        
        Storage.setGameState(gameState);
    }
    
    // 渲染游戏板
    renderBoard() {
        const boardElement = document.getElementById('sudoku-board');
        if (!boardElement) return;
        
        // 清空棋盘
        boardElement.innerHTML = '';
        
        // 创建单元格
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = document.createElement('div');
                cell.className = 'sudoku-cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                // 设置值
                const value = this.sudoku.board[row][col];
                if (value !== 0) {
                    cell.textContent = value;
                    
                    // 检查是否为初始值
                    if (this.sudoku.initialBoard[row][col] !== 0) {
                        cell.classList.add('fixed');
                    } else {
                        // 用户填入的数字
                        cell.classList.add('user-filled');
                        
                        // 检查是否有冲突
                        if (this.sudoku.hasConflict(row, col, value)) {
                            cell.classList.add('error');
                        }
                    }
                }
                
                // 添加笔记
                if (value === 0 && this.sudoku.notes[row][col].size > 0) {
                    const notesContainer = document.createElement('div');
                    notesContainer.className = 'notes';
                    
                    for (let num = 1; num <= 9; num++) {
                        if (this.sudoku.notes[row][col].has(num)) {
                            const note = document.createElement('div');
                            note.className = 'note';
                            note.textContent = num;
                            notesContainer.appendChild(note);
                        }
                    }
                    
                    cell.appendChild(notesContainer);
                }
                
                // 添加选中状态
                if (this.sudoku.selectedCell && 
                    this.sudoku.selectedCell[0] === row && 
                    this.sudoku.selectedCell[1] === col) {
                    cell.classList.add('selected');
                }
                
                // 添加高亮相关单元格
                if (this.sudoku.selectedCell) {
                    const [selectedRow, selectedCol] = this.sudoku.selectedCell;
                    const selectedValue = this.sudoku.board[selectedRow][selectedCol];
                    
                    if (selectedValue !== 0) {
                        if (value === selectedValue) {
                            cell.classList.add('highlighted');
                        }
                    }
                    
                    // 高亮同行、同列和同方格
                    if (row === selectedRow || col === selectedCol || 
                        (Math.floor(row / 3) === Math.floor(selectedRow / 3) && 
                         Math.floor(col / 3) === Math.floor(selectedCol / 3))) {
                        cell.classList.add('highlighted');
                    }
                }
                
                // 添加点击事件
                cell.addEventListener('click', () => {
                    this.selectCell(row, col);
                });
                
                boardElement.appendChild(cell);
            }
        }
    }
    
    // 选择单元格
    selectCell(row, col) {
        if (this.isPaused) return;
        
        // 不能选择固定的单元格
        if (this.sudoku.initialBoard[row][col] !== 0) return;
        
        this.sudoku.selectedCell = [row, col];
        this.selectedCell = [row, col];
        
        // 重新渲染棋盘
        this.renderBoard();
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 输入数字
    inputNumber(number) {
        if (!this.sudoku || this.isPaused || this.sudoku.isComplete) return;
        
        if (!this.selectedCell) {
            Utils.showToast(I18n.t('message.selectCell'));
            return;
        }
        
        const [row, col] = this.selectedCell;
        
        // 不能修改固定的单元格
        if (this.sudoku.initialBoard[row][col] !== 0) return;
        
        if (number === 0) {
            // 清除单元格
            this.sudoku.clearCell(row, col);
        } else if (this.isNotesMode) {
            // 添加笔记
            this.sudoku.addNote(row, col, number);
        } else {
            // 设置值
            const oldValue = this.sudoku.board[row][col];
            this.sudoku.setCell(row, col, number);
            
            // 添加动画效果
            const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.classList.add('filled-animation');
                setTimeout(() => {
                    cell.classList.remove('filled-animation');
                }, 300);
            }
            
            // 检查是否完成
            if (this.sudoku.isComplete) {
                this.gameComplete();
            }
        }
        
        // 重新渲染棋盘
        this.renderBoard();
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 使用提示
    useHint() {
        if (!this.sudoku || this.isPaused || this.sudoku.isComplete) return;
        
        // 检查积分
        if (!Auth.usePoints(1)) {
            Utils.showToast(I18n.t('game.noHints'));
            return;
        }
        
        // 获取提示
        const hint = this.sudoku.getHint();
        if (!hint) {
            Utils.showToast(I18n.t('message.noHints'));
            return;
        }
        
        // 应用提示
        const { row, col, value } = hint;
        this.sudoku.setCell(row, col, value);
        this.sudoku.hintsUsed++;
        
        // 高亮提示的单元格
        const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            cell.classList.add('hint-animation');
            setTimeout(() => {
                cell.classList.remove('hint-animation');
            }, 2000);
        }
        
        // 重新渲染棋盘
        this.renderBoard();
        
        // 检查是否完成
        if (this.sudoku.isComplete) {
            this.gameComplete();
        }
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 切换笔记模式
    toggleNotesMode() {
        this.isNotesMode = !this.isNotesMode;
        
        const notesBtn = document.getElementById('notes-btn');
        if (this.isNotesMode) {
            notesBtn.classList.add('active');
            Utils.showToast(I18n.t('game.notesModeOn'));
        } else {
            notesBtn.classList.remove('active');
            Utils.showToast(I18n.t('game.notesModeOff'));
        }
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 切换暂停状态
    togglePause() {
        if (this.isPaused) {
            this.resumeGame();
        } else {
            this.pauseGame();
        }
    }
    
    // 暂停游戏
    pauseGame() {
        this.isPaused = true;
        this.sudoku.pauseTimer();
        
        // 显示暂停模态框
        this.showModal('pause-modal');
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 恢复游戏
    resumeGame() {
        this.isPaused = false;
        this.sudoku.resumeTimer();
        
        // 隐藏暂停模态框
        this.closeModal('pause-modal');
        
        // 保存游戏状态
        this.saveGameState();
    }
    
    // 重新开始游戏
    restartGame() {
        Utils.showConfirm(
            I18n.t('game.restartConfirm'),
            () => {
                // 重置数独
                this.sudoku.reset();
                this.isPaused = false;
                this.isNotesMode = false;
                this.selectedCell = null;
                
                // 重新渲染棋盘
                this.renderBoard();
                
                // 重新开始计时
                this.startTimer();
                
                // 隐藏模态框
                this.closeModal('pause-modal');
                
                // 保存游戏状态
                this.saveGameState();
            }
        );
    }
    
    // 游戏完成
    gameComplete() {
        // 停止计时
        this.stopTimer();
        
        // 获取游戏统计
        const gameStats = this.sudoku.getGameStats();
        
        // 计算积分奖励
        const pointsReward = this.getPointsReward(this.currentDifficulty);
        
        // 添加积分
        Auth.addPoints(pointsReward, I18n.t('message.gameCompleted', { points: pointsReward }));
        
        // 更新用户统计
        Auth.updateUser({
            totalGames: Auth.getCurrentUser().totalGames + 1,
            completedGames: Auth.getCurrentUser().completedGames + 1,
            lastGameDate: new Date().toISOString()
        });
        
        // 更新游戏统计
        Auth.updateGameStats(gameStats);
        
        // 更新排行榜
        this.updateLeaderboard(gameStats);
        
        // 显示完成模态框
        this.showGameCompleteModal(gameStats, pointsReward);
        
        // 创建烟花效果
        Utils.createFireworks(3);
        
        // 清除游戏状态
        Storage.clearGameState();
    }
    
    // 获取积分奖励
    getPointsReward(difficulty) {
        const rewards = {
            easy: 5,
            normal: 10,
            hard: 15,
            expert: 20
        };
        
        return rewards[difficulty] || 10;
    }
    
    // 更新排行榜
    updateLeaderboard(gameStats) {
        const user = Auth.getCurrentUser();
        
        // 更新积分排行榜
        Storage.updateLeaderboard('points', {
            userId: user.id,
            username: user.username,
            value: user.points,
            date: new Date().toISOString()
        });
        
        // 更新游戏数排行榜
        Storage.updateLeaderboard('games', {
            userId: user.id,
            username: user.username,
            value: user.totalGames,
            date: new Date().toISOString()
        });
        
        // 更新最佳时间排行榜
        if (gameStats.isComplete) {
            Storage.updateLeaderboard('time', {
                userId: user.id,
                username: user.username,
                value: gameStats.time,
                date: new Date().toISOString()
            });
        }
    }
    
    // 显示游戏完成模态框
    showGameCompleteModal(gameStats, pointsReward) {
        // 更新模态框内容
        document.getElementById('complete-time').textContent = Utils.formatTime(gameStats.time);
        document.getElementById('complete-points').textContent = `+${pointsReward}`;
        document.getElementById('complete-hints').textContent = `${gameStats.hintsUsed} ${I18n.t('game.hintsUsed')}`;
        
        // 显示模态框
        this.showModal('game-complete-modal');
    }
    
    // 返回菜单
    backToMenu() {
        // 停止计时
        this.stopTimer();
        
        // 保存游戏状态
        this.saveGameState();
        
        // 切换到主菜单界面
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('menu-container').classList.add('active');
    }
    
    // 显示游戏界面
    showGameScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('game-container').classList.add('active');
        
        // 更新难度显示
        const difficultyElement = document.getElementById('game-difficulty');
        if (difficultyElement) {
            difficultyElement.textContent = I18n.t(`menu.difficulty.${this.currentDifficulty}`);
        }
        
        // 更新笔记按钮状态
        const notesBtn = document.getElementById('notes-btn');
        if (this.isNotesMode) {
            notesBtn.classList.add('active');
        } else {
            notesBtn.classList.remove('active');
        }
    }
    
    // 开始计时
    startTimer() {
        // 清除现有计时器
        this.stopTimer();
        
        // 开始新的计时器
        this.sudoku.startTimer();
        this.timerInterval = setInterval(() => {
            this.updateTimer();
        }, 1000);
    }
    
    // 停止计时
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    
    // 更新计时器显示
    updateTimer() {
        if (!this.sudoku || this.isPaused) return;
        
        const timerElement = document.getElementById('game-timer');
        if (timerElement) {
            const elapsedSeconds = this.sudoku.getElapsedTime();
            timerElement.textContent = Utils.formatTime(elapsedSeconds);
        }
    }
    
    // 更新UI
    updateUI() {
        // 更新计时器
        this.updateTimer();
        
        // 更新难度显示
        const difficultyElement = document.getElementById('game-difficulty');
        if (difficultyElement) {
            difficultyElement.textContent = I18n.t(`menu.difficulty.${this.currentDifficulty}`);
        }
        
        // 更新笔记按钮状态
        const notesBtn = document.getElementById('notes-btn');
        if (this.isNotesMode) {
            notesBtn.classList.add('active');
        } else {
            notesBtn.classList.remove('active');
        }
    }
    
    // 处理键盘事件
    handleKeyPress(e) {
        if (!this.sudoku || this.isPaused || this.sudoku.isComplete) return;
        
        // 数字键
        if (e.key >= '1' && e.key <= '9') {
            const number = parseInt(e.key);
            this.inputNumber(number);
        }
        
        // 删除键
        if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
            this.inputNumber(0);
        }
        
        // 方向键
        if (this.selectedCell && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            this.moveSelection(e.key);
        }
        
        // 笔记模式切换
        if (e.key === 'n' || e.key === 'N') {
            this.toggleNotesMode();
        }
        
        // 提示
        if (e.key === 'h' || e.key === 'H') {
            this.useHint();
        }
        
        // 暂停
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
            this.togglePause();
        }
    }
    
    // 移动选择
    moveSelection(direction) {
        if (!this.selectedCell) return;
        
        let [row, col] = this.selectedCell;
        
        switch (direction) {
            case 'ArrowUp':
                row = Math.max(0, row - 1);
                break;
            case 'ArrowDown':
                row = Math.min(8, row + 1);
                break;
            case 'ArrowLeft':
                col = Math.max(0, col - 1);
                break;
            case 'ArrowRight':
                col = Math.min(8, col + 1);
                break;
        }
        
        this.selectCell(row, col);
    }
    
    // 显示模态框
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }
    
    // 关闭模态框
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }
}

// 创建全局实例
const gameManager = new GameManager();

// 导出
window.Game = gameManager;