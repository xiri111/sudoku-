// 趣味数独模式

// 趣味数独管理类
class SpecialSudokuManager {
    constructor() {
        this.currentType = null;
        this.sudoku = null;
        this.types = [
            {
                id: 'diagonal',
                name: '对角线数独',
                description: '两条对角线也必须包含1-9',
                icon: 'fas fa-slash',
                difficulty: 'hard'
            },
            {
                id: 'killer',
                name: '杀手数独',
                description: '虚线框内数字之和等于左上角提示',
                icon: 'fas fa-th',
                difficulty: 'expert'
            },
            {
                id: 'oddEven',
                name: '奇偶数独',
                description: '灰色格子为奇数，白色格子为偶数',
                icon: 'fas fa-adjust',
                difficulty: 'normal'
            },
            {
                id: 'consecutive',
                name: '连续数独',
                description: '相邻标记的格子数字差为1',
                icon: 'fas fa-link',
                difficulty: 'hard'
            },
            {
                id: 'windmill',
                name: '风车数独',
                description: '每个风车形状包含相同数字',
                icon: 'fas fa-fan',
                difficulty: 'expert'
            }
        ];
    }
    
    // 初始化趣味数独
    init() {
        // 绑定事件
        this.bindEvents();
    }
    
    // 绑定事件
    bindEvents() {
        // 特殊数独按钮已在app.js中处理
    }
    
    // 显示趣味数独选择界面
    showSpecialSudokuSelection() {
        // 创建选择界面
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content special-sudoku-selection">
                <div class="modal-header">
                    <h2>${I18n.t('special.title')}</h2>
                    <button class="btn-icon close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="special-types-grid">
                        ${this.types.map(type => `
                            <div class="special-type-card" data-type="${type.id}">
                                <div class="card-icon">
                                    <i class="${type.icon}"></i>
                                </div>
                                <h3>${type.name}</h3>
                                <p>${type.description}</p>
                                <div class="difficulty-badge ${type.difficulty}">
                                    ${I18n.t(`menu.difficulty.${type.difficulty}`)}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 添加事件监听
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // 点击背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
        
        // 类型选择
        modal.querySelectorAll('.special-type-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const type = e.currentTarget.getAttribute('data-type');
                this.startSpecialSudoku(type);
                document.body.removeChild(modal);
            });
        });
    }
    
    // 开始特殊数独游戏
    startSpecialSudoku(typeId) {
        // 检查用户是否登录
        if (!Auth.isUserLoggedIn()) {
            Utils.showToast(I18n.t('message.loginRequired'));
            return;
        }
        
        const type = this.types.find(t => t.id === typeId);
        if (!type) return;
        
        this.currentType = type;
        
        // 根据类型创建数独
        switch (typeId) {
            case 'diagonal':
                this.startDiagonalSudoku();
                break;
            case 'killer':
                this.startKillerSudoku();
                break;
            case 'oddEven':
                this.startOddEvenSudoku();
                break;
            case 'consecutive':
                this.startConsecutiveSudoku();
                break;
            case 'windmill':
                this.startWindmillSudoku();
                break;
            default:
                Utils.showToast(I18n.t('special.notImplemented'));
        }
    }
    
    // 开始对角线数独
    startDiagonalSudoku() {
        this.sudoku = new SpecialSudoku('diagonal');
        this.sudoku.createDiagonalSudoku('hard');
        
        // 初始化游戏
        this.initGame();
        
        // 渲染特殊标记
        this.renderDiagonalMarkers();
    }
    
    // 开始杀手数独
    startKillerSudoku() {
        // 这里需要实现杀手数独的特殊逻辑
        Utils.showToast(I18n.t('special.killerComingSoon'));
    }
    
    // 开始奇偶数独
    startOddEvenSudoku() {
        // 创建标准数独
        this.sudoku = new Sudoku();
        this.sudoku.createPuzzle('normal');
        
        // 随机设置奇偶格子
        this.generateOddEvenPattern();
        
        // 初始化游戏
        this.initGame();
        
        // 渲染奇偶标记
        this.renderOddEvenMarkers();
    }
    
    // 开始连续数独
    startConsecutiveSudoku() {
        // 这里需要实现连续数独的特殊逻辑
        Utils.showToast(I18n.t('special.consecutiveComingSoon'));
    }
    
    // 开始风车数独
    startWindmillSudoku() {
        // 这里需要实现风车数独的特殊逻辑
        Utils.showToast(I18n.t('special.windmillComingSoon'));
    }
    
    // 生成奇偶模式
    generateOddEvenPattern() {
        // 创建奇偶模式
        this.oddEvenPattern = Array(9).fill().map(() => Array(9).fill(false));
        
        // 随机设置约一半的格子为奇数
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                this.oddEvenPattern[row][col] = Math.random() < 0.5;
            }
        }
    }
    
    // 初始化游戏
    initGame() {
        // 设置游戏管理器
        Game.sudoku = this.sudoku;
        Game.currentDifficulty = this.currentType.difficulty;
        Game.isPaused = false;
        Game.isNotesMode = false;
        Game.selectedCell = null;
        
        // 切换到游戏界面
        Game.showGameScreen();
        
        // 渲染游戏板
        Game.renderBoard();
        
        // 开始计时
        Game.startTimer();
        
        // 保存游戏状态
        Game.saveGameState();
        
        Utils.showToast(I18n.t('special.gameStarted', { type: this.currentType.name }));
    }
    
    // 渲染对角线标记
    renderDiagonalMarkers() {
        const boardElement = document.getElementById('sudoku-board');
        if (!boardElement) return;
        
        // 为对角线单元格添加特殊样式
        for (let i = 0; i < 9; i++) {
            // 主对角线
            const mainDiagonalCell = boardElement.querySelector(`[data-row="${i}"][data-col="${i}"]`);
            if (mainDiagonalCell) {
                mainDiagonalCell.classList.add('diagonal-main');
            }
            
            // 副对角线
            const antiDiagonalCell = boardElement.querySelector(`[data-row="${i}"][data-col="${8-i}"]`);
            if (antiDiagonalCell) {
                antiDiagonalCell.classList.add('diagonal-anti');
            }
        }
    }
    
    // 渲染奇偶标记
    renderOddEvenMarkers() {
        const boardElement = document.getElementById('sudoku-board');
        if (!boardElement || !this.oddEvenPattern) return;
        
        // 为奇偶单元格添加特殊样式
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = boardElement.querySelector(`[data-row="${row}"][data-col="${col}"]`);
                if (cell) {
                    if (this.oddEvenPattern[row][col]) {
                        cell.classList.add('odd-cell');
                    } else {
                        cell.classList.add('even-cell');
                    }
                }
            }
        }
    }
    
    // 验证特殊数独的移动
    validateSpecialMove(row, col, value) {
        if (!this.sudoku || !this.currentType) return true;
        
        // 首先检查标准数独规则
        if (!this.sudoku.isValidMove(this.sudoku.board, row, col, value)) {
            return false;
        }
        
        // 然后检查特殊规则
        switch (this.currentType.id) {
            case 'diagonal':
                return this.validateDiagonalMove(row, col, value);
            case 'oddEven':
                return this.validateOddEvenMove(row, col, value);
            case 'consecutive':
                return this.validateConsecutiveMove(row, col, value);
            case 'killer':
                return this.validateKillerMove(row, col, value);
            case 'windmill':
                return this.validateWindmillMove(row, col, value);
            default:
                return true;
        }
    }
    
    // 验证对角线数独移动
    validateDiagonalMove(row, col, value) {
        // 检查主对角线
        if (row === col) {
            for (let i = 0; i < 9; i++) {
                if (i !== row && this.sudoku.board[i][i] === value) {
                    return false;
                }
            }
        }
        
        // 检查副对角线
        if (row + col === 8) {
            for (let i = 0; i < 9; i++) {
                if (i !== row && this.sudoku.board[i][8-i] === value) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    // 验证奇偶数独移动
    validateOddEvenMove(row, col, value) {
        if (!this.oddEvenPattern) return true;
        
        const isOdd = this.oddEvenPattern[row][col];
        const valueIsOdd = value % 2 === 1;
        
        // 奇数格子只能填奇数，偶数格子只能填偶数
        return isOdd === valueIsOdd;
    }
    
    // 验证连续数独移动
    validateConsecutiveMove(row, col, value) {
        // 这里需要实现连续数独的特殊验证逻辑
        // 暂时返回true
        return true;
    }
    
    // 验证杀手数独移动
    validateKillerMove(row, col, value) {
        // 这里需要实现杀手数独的特殊验证逻辑
        // 暂时返回true
        return true;
    }
    
    // 验证风车数独移动
    validateWindmillMove(row, col, value) {
        // 这里需要实现风车数独的特殊验证逻辑
        // 暂时返回true
        return true;
    }
    
    // 获取特殊数独的提示
    getSpecialHint() {
        if (!this.sudoku) return null;
        
        // 获取标准提示
        const hint = this.sudoku.getHint();
        if (!hint) return null;
        
        // 验证提示是否符合特殊规则
        if (this.validateSpecialMove(hint.row, hint.col, hint.value)) {
            return hint;
        }
        
        // 如果不符合，寻找另一个有效的提示
        return this.findValidHint();
    }
    
    // 寻找有效的提示
    findValidHint() {
        const emptyCells = [];
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.sudoku.board[row][col] === 0) {
                    emptyCells.push([row, col]);
                }
            }
        }
        
        // 随机打乱空单元格
        Utils.shuffle(emptyCells);
        
        // 寻找有效的提示
        for (const [row, col] of emptyCells) {
            const correctValue = this.sudoku.solution[row][col];
            if (this.validateSpecialMove(row, col, correctValue)) {
                return {
                    row,
                    col,
                    value: correctValue
                };
            }
        }
        
        return null;
    }
    
    // 获取特殊数独的积分奖励
    getSpecialPointsReward() {
        const baseRewards = {
            easy: 5,
            normal: 10,
            hard: 15,
            expert: 20
        };
        
        const baseReward = baseRewards[this.currentType.difficulty] || 10;
        
        // 特殊数独额外加成
        const specialBonus = Math.floor(baseReward * 0.5);
        
        return baseReward + specialBonus;
    }
    
    // 显示特殊数独规则说明
    showSpecialRules() {
        if (!this.currentType) return;
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${this.currentType.name}</h2>
                    <button class="btn-icon close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="special-rules">
                        <h3>${I18n.t('special.rules')}</h3>
                        <p>${this.currentType.description}</p>
                        <div class="rule-examples">
                            ${this.getRuleExamples()}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 添加关闭事件
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // 点击背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    // 获取规则示例
    getRuleExamples() {
        switch (this.currentType.id) {
            case 'diagonal':
                return `
                    <div class="rule-example">
                        <h4>主对角线</h4>
                        <p>从左上到右下的对角线必须包含1-9，不重复</p>
                    </div>
                    <div class="rule-example">
                        <h4>副对角线</h4>
                        <p>从右上到左下的对角线必须包含1-9，不重复</p>
                    </div>
                `;
            case 'oddEven':
                return `
                    <div class="rule-example">
                        <h4>奇数格子</h4>
                        <p>灰色格子只能填入奇数（1,3,5,7,9）</p>
                    </div>
                    <div class="rule-example">
                        <h4>偶数格子</h4>
                        <p>白色格子只能填入偶数（2,4,6,8）</p>
                    </div>
                `;
            default:
                return `<p>${I18n.t('special.rulesComingSoon')}</p>`;
        }
    }
}

// 创建全局实例
const specialSudokuManager = new SpecialSudokuManager();

// 导出
window.SpecialSudokuManager = specialSudokuManager;