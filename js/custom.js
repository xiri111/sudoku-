// 自定义数独功能

// 自定义数独管理类
class CustomSudokuManager {
    constructor() {
        this.sudoku = new Sudoku();
        this.customBoard = Array(9).fill().map(() => Array(9).fill(0));
        this.selectedCell = null;
        this.isValidBoard = false;
        this.validationMessage = '';
    }
    
    // 初始化自定义数独
    init() {
        // 绑定事件
        this.bindEvents();
    }
    
    // 绑定事件
    bindEvents() {
        // 自定义数独按钮
        document.getElementById('custom-sudoku-btn')?.addEventListener('click', () => {
            this.showCustomScreen();
        });
        
        // 返回菜单
        document.getElementById('back-to-menu-from-custom')?.addEventListener('click', () => {
            this.backToMenu();
        });
        
        // 清空棋盘
        document.getElementById('clear-board-btn')?.addEventListener('click', () => {
            this.clearBoard();
        });
        
        // 校验棋盘
        document.getElementById('validate-board-btn')?.addEventListener('click', () => {
            this.validateBoard();
        });
        
        // 开始游戏
        document.getElementById('play-custom-btn')?.addEventListener('click', () => {
            this.startCustomGame();
        });
        
        // 数字按钮
        document.querySelectorAll('#custom-container .number-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const number = parseInt(e.currentTarget.getAttribute('data-number'));
                this.inputNumber(number);
            });
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('custom-container').classList.contains('active')) {
                this.handleKeyPress(e);
            }
        });
    }
    
    // 显示自定义数独界面
    showCustomScreen() {
        // 切换到自定义数独界面
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('custom-container').classList.add('active');
        
        // 初始化棋盘
        this.initBoard();
        
        // 渲染棋盘
        this.renderBoard();
    }
    
    // 初始化棋盘
    initBoard() {
        this.customBoard = Array(9).fill().map(() => Array(9).fill(0));
        this.selectedCell = null;
        this.isValidBoard = false;
        this.validationMessage = '';
    }
    
    // 渲染棋盘
    renderBoard() {
        const boardElement = document.getElementById('custom-sudoku-board');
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
                const value = this.customBoard[row][col];
                if (value !== 0) {
                    cell.textContent = value;
                    cell.classList.add('filled');
                }
                
                // 添加选中状态
                if (this.selectedCell && 
                    this.selectedCell[0] === row && 
                    this.selectedCell[1] === col) {
                    cell.classList.add('selected');
                }
                
                // 添加点击事件
                cell.addEventListener('click', () => {
                    this.selectCell(row, col);
                });
                
                boardElement.appendChild(cell);
            }
        }
        
        // 更新校验状态
        this.updateValidationStatus();
    }
    
    // 选择单元格
    selectCell(row, col) {
        this.selectedCell = [row, col];
        this.renderBoard();
    }
    
    // 输入数字
    inputNumber(number) {
        if (!this.selectedCell) {
            Utils.showToast(I18n.t('message.selectCell'));
            return;
        }
        
        const [row, col] = this.selectedCell;
        
        if (number === 0) {
            // 清除单元格
            this.customBoard[row][col] = 0;
        } else {
            // 设置值
            this.customBoard[row][col] = number;
        }
        
        // 重置校验状态
        this.isValidBoard = false;
        this.validationMessage = '';
        
        // 添加动画效果
        const cell = document.querySelector(`#custom-sudoku-board [data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            cell.classList.add('filled-animation');
            setTimeout(() => {
                cell.classList.remove('filled-animation');
            }, 300);
        }
        
        // 重新渲染棋盘
        this.renderBoard();
    }
    
    // 清空棋盘
    clearBoard() {
        Utils.showConfirm(
            I18n.t('custom.clearConfirm'),
            () => {
                this.initBoard();
                this.renderBoard();
                Utils.showToast(I18n.t('custom.boardCleared'));
            }
        );
    }
    
    // 校验棋盘
    validateBoard() {
        // 检查是否有明显的冲突
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const num = this.customBoard[row][col];
                if (num !== 0) {
                    // 临时移除当前数字
                    this.customBoard[row][col] = 0;
                    
                    // 检查是否有效
                    const isValid = this.sudoku.isValidMove(this.customBoard, row, col, num);
                    
                    // 恢复数字
                    this.customBoard[row][col] = num;
                    
                    if (!isValid) {
                        this.isValidBoard = false;
                        this.validationMessage = I18n.t('custom.invalidMessage');
                        this.renderBoard();
                        Utils.showToast(I18n.t('custom.invalid'));
                        return;
                    }
                }
            }
        }
        
        // 检查是否有唯一解
        const tempBoard = this.customBoard.map(row => [...row]);
        const solutionCount = this.sudoku.countSolutions(tempBoard, 2);
        
        if (solutionCount === 0) {
            this.isValidBoard = false;
            this.validationMessage = I18n.t('custom.noSolutionMessage');
            this.renderBoard();
            Utils.showToast(I18n.t('custom.noSolution'));
        } else if (solutionCount > 1) {
            this.isValidBoard = false;
            this.validationMessage = I18n.t('custom.multipleSolutionsMessage');
            this.renderBoard();
            Utils.showToast(I18n.t('custom.multipleSolutions'));
        } else {
            this.isValidBoard = true;
            this.validationMessage = I18n.t('custom.validMessage');
            this.renderBoard();
            Utils.showToast(I18n.t('custom.valid'));
        }
    }
    
    // 更新校验状态
    updateValidationStatus() {
        const infoElement = document.querySelector('.custom-info p');
        if (infoElement) {
            if (this.validationMessage) {
                infoElement.textContent = this.validationMessage;
                infoElement.style.color = this.isValidBoard ? 'var(--success-color)' : 'var(--danger-color)';
            } else {
                infoElement.textContent = I18n.t('custom.instruction');
                infoElement.style.color = 'var(--text-light)';
            }
        }
        
        // 更新按钮状态
        const playButton = document.getElementById('play-custom-btn');
        if (playButton) {
            playButton.disabled = !this.isValidBoard;
            if (this.isValidBoard) {
                playButton.classList.remove('disabled');
            } else {
                playButton.classList.add('disabled');
            }
        }
    }
    
    // 开始自定义游戏
    startCustomGame() {
        if (!this.isValidBoard) {
            Utils.showToast(I18n.t('custom.invalid'));
            return;
        }
        
        // 检查用户是否登录
        if (!Auth.isUserLoggedIn()) {
            Utils.showToast(I18n.t('message.loginRequired'));
            return;
        }
        
        // 设置自定义棋盘
        if (!this.sudoku.setCustomBoard(this.customBoard)) {
            Utils.showToast(I18n.t('custom.invalid'));
            return;
        }
        
        // 保存自定义数独到存储
        this.saveCustomPuzzle();
        
        // 初始化游戏管理器
        Game.sudoku = this.sudoku;
        Game.currentDifficulty = 'custom';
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
        
        Utils.showToast(I18n.t('custom.gameStarted'));
    }
    
    // 保存自定义数独
    saveCustomPuzzle() {
        const puzzle = {
            board: this.customBoard.map(row => [...row]),
            difficulty: 'custom',
            createdAt: new Date().toISOString()
        };
        
        Storage.addCustomPuzzle(puzzle);
    }
    
    // 返回菜单
    backToMenu() {
        // 切换到主菜单界面
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('menu-container').classList.add('active');
    }
    
    // 处理键盘事件
    handleKeyPress(e) {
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
    
    // 加载预设数独模板
    loadPresetTemplate(template) {
        switch (template) {
            case 'easy':
                this.customBoard = [
                    [5,3,0,0,7,0,0,0,0],
                    [6,0,0,1,9,5,0,0,0],
                    [0,9,8,0,0,0,0,6,0],
                    [8,0,0,0,6,0,0,0,3],
                    [4,0,0,8,0,3,0,0,1],
                    [7,0,0,0,2,0,0,0,6],
                    [0,6,0,0,0,0,2,8,0],
                    [0,0,0,4,1,9,0,0,5],
                    [0,0,0,0,8,0,0,7,9]
                ];
                break;
            case 'medium':
                this.customBoard = [
                    [0,0,0,2,6,0,7,0,1],
                    [6,8,0,0,7,0,0,9,0],
                    [1,9,0,0,0,4,5,0,0],
                    [8,2,0,1,0,0,0,4,0],
                    [0,0,4,6,0,2,9,0,0],
                    [0,5,0,0,0,3,0,2,8],
                    [0,0,9,3,0,0,0,7,4],
                    [0,4,0,0,5,0,0,3,6],
                    [7,0,3,0,1,8,0,0,0]
                ];
                break;
            case 'hard':
                this.customBoard = [
                    [0,0,0,0,0,0,0,0,0],
                    [0,0,0,0,0,3,0,8,5],
                    [0,0,1,0,2,0,0,0,0],
                    [0,0,0,5,0,7,0,0,0],
                    [0,0,4,0,0,0,1,0,0],
                    [0,9,0,0,0,0,0,0,0],
                    [5,0,0,0,0,0,0,7,3],
                    [0,0,2,0,1,0,0,0,0],
                    [0,0,0,0,4,0,0,0,9]
                ];
                break;
            default:
                this.initBoard();
        }
        
        this.selectedCell = null;
        this.isValidBoard = false;
        this.validationMessage = '';
        this.renderBoard();
    }
    
    // 导出数独
    exportSudoku() {
        const data = {
            board: this.customBoard,
            timestamp: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `sudoku_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
        
        Utils.showToast(I18n.t('custom.exported'));
    }
    
    // 导入数独
    importSudoku(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.board && Array.isArray(data.board) && data.board.length === 9) {
                    // 验证棋盘格式
                    let isValid = true;
                    for (let row = 0; row < 9; row++) {
                        if (!Array.isArray(data.board[row]) || data.board[row].length !== 9) {
                            isValid = false;
                            break;
                        }
                        
                        for (let col = 0; col < 9; col++) {
                            const val = data.board[row][col];
                            if (val !== 0 && (val < 1 || val > 9)) {
                                isValid = false;
                                break;
                            }
                        }
                        
                        if (!isValid) break;
                    }
                    
                    if (isValid) {
                        this.customBoard = data.board;
                        this.selectedCell = null;
                        this.isValidBoard = false;
                        this.validationMessage = '';
                        this.renderBoard();
                        Utils.showToast(I18n.t('custom.imported'));
                    } else {
                        Utils.showToast(I18n.t('custom.invalidFormat'));
                    }
                } else {
                    Utils.showToast(I18n.t('custom.invalidFormat'));
                }
            } catch (error) {
                Utils.showToast(I18n.t('custom.importError'));
            }
        };
        
        reader.readAsText(file);
    }
}

// 创建全局实例
const customSudokuManager = new CustomSudokuManager();

// 导出
window.CustomSudoku = customSudokuManager;