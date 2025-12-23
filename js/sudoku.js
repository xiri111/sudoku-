// 数独游戏核心逻辑

// 数独类
class Sudoku {
    constructor() {
        this.board = Array(9).fill().map(() => Array(9).fill(0));
        this.solution = Array(9).fill().map(() => Array(9).fill(0));
        this.initialBoard = Array(9).fill().map(() => Array(9).fill(0));
        this.difficulty = 'normal';
        this.notes = Array(9).fill().map(() => Array(9).fill().map(() => new Set()));
        this.selectedCell = null;
        this.history = [];
        this.hintsUsed = 0;
        this.startTime = null;
        this.elapsedTime = 0;
        this.isPaused = false;
        this.isComplete = false;
    }
    
    // 生成完整的数独解决方案
    generateSolution() {
        // 清空棋盘
        this.solution = Array(9).fill().map(() => Array(9).fill(0));
        
        // 填充对角线的3x3方块
        for (let box = 0; box < 9; box += 3) {
            this.fillBox(box, box);
        }
        
        // 使用回溯算法填充剩余单元格
        this.solveSudoku(this.solution);
        
        return this.solution;
    }
    
    // 填充3x3方块
    fillBox(row, col) {
        const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        this.shuffleArray(nums);
        
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                this.solution[row + i][col + j] = nums[i * 3 + j];
            }
        }
    }
    
    // 洗牌算法
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    // 使用回溯算法解决数独
    solveSudoku(board) {
        const emptyCell = this.findEmptyCell(board);
        if (!emptyCell) {
            return true; // 已解决
        }
        
        const [row, col] = emptyCell;
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        this.shuffleArray(numbers);
        
        for (const num of numbers) {
            if (this.isValidMove(board, row, col, num)) {
                board[row][col] = num;
                
                if (this.solveSudoku(board)) {
                    return true;
                }
                
                board[row][col] = 0; // 回溯
            }
        }
        
        return false;
    }
    
    // 查找空单元格
    findEmptyCell(board) {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === 0) {
                    return [row, col];
                }
            }
        }
        return null;
    }
    
    // 检查移动是否有效
    isValidMove(board, row, col, num) {
        // 检查行
        for (let x = 0; x < 9; x++) {
            if (board[row][x] === num) {
                return false;
            }
        }
        
        // 检查列
        for (let x = 0; x < 9; x++) {
            if (board[x][col] === num) {
                return false;
            }
        }
        
        // 检查3x3方块
        const startRow = row - row % 3;
        const startCol = col - col % 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i + startRow][j + startCol] === num) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    // 根据难度创建谜题
    createPuzzle(difficulty = 'normal') {
        this.difficulty = difficulty;
        
        // 生成完整的解决方案
        this.generateSolution();
        
        // 复制解决方案到游戏板
        this.board = this.solution.map(row => [...row]);
        
        // 根据难度移除数字
        const cellsToRemove = this.getCellsToRemove(difficulty);
        this.removeCells(cellsToRemove);
        
        // 保存初始棋盘状态
        this.initialBoard = this.board.map(row => [...row]);
        
        return this.board;
    }
    
    // 根据难度获取要移除的单元格数量
    getCellsToRemove(difficulty) {
        switch (difficulty) {
            case 'easy':
                return 35 + Math.floor(Math.random() * 5); // 35-40个空格
            case 'normal':
                return 40 + Math.floor(Math.random() * 5); // 40-45个空格
            case 'hard':
                return 45 + Math.floor(Math.random() * 5); // 45-50个空格
            case 'expert':
                return 50 + Math.floor(Math.random() * 5); // 50-55个空格
            default:
                return 40;
        }
    }
    
    // 随机移除指定数量的单元格
    removeCells(count) {
        const positions = [];
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                positions.push([row, col]);
            }
        }
        
        this.shuffleArray(positions);
        
        for (let i = 0; i < count; i++) {
            const [row, col] = positions[i];
            this.board[row][col] = 0;
        }
    }
    
    // 设置自定义棋盘
    setCustomBoard(board) {
        this.board = board.map(row => [...row]);
        this.initialBoard = board.map(row => [...row]);
        
        // 尝试解决棋盘以获取解决方案
        this.solution = board.map(row => [...row]);
        if (this.solveSudoku(this.solution)) {
            return true;
        } else {
            // 如果无法解决，则重置
            this.solution = Array(9).fill().map(() => Array(9).fill(0));
            return false;
        }
    }
    
    // 检查自定义棋盘是否有效
    isValidCustomBoard(board) {
        // 检查是否有明显的冲突
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const num = board[row][col];
                if (num !== 0) {
                    // 临时移除当前数字
                    board[row][col] = 0;
                    
                    // 检查是否有效
                    const isValid = this.isValidMove(board, row, col, num);
                    
                    // 恢复数字
                    board[row][col] = num;
                    
                    if (!isValid) {
                        return false;
                    }
                }
            }
        }
        
        // 检查是否有唯一解
        const tempBoard = board.map(row => [...row]);
        const solutionCount = this.countSolutions(tempBoard);
        
        return solutionCount === 1;
    }
    
    // 计算解决方案数量（用于检查唯一解）
    countSolutions(board, limit = 2) {
        const emptyCell = this.findEmptyCell(board);
        if (!emptyCell) {
            return 1; // 找到一个解决方案
        }
        
        const [row, col] = emptyCell;
        let solutions = 0;
        
        for (let num = 1; num <= 9; num++) {
            if (this.isValidMove(board, row, col, num)) {
                board[row][col] = num;
                solutions += this.countSolutions(board, limit);
                board[row][col] = 0;
                
                if (solutions >= limit) {
                    return solutions; // 提前退出
                }
            }
        }
        
        return solutions;
    }
    
    // 设置单元格值
    setCell(row, col, value) {
        if (this.initialBoard[row][col] !== 0) {
            return false; // 不能修改初始值
        }
        
        // 保存历史记录
        this.history.push({
            row,
            col,
            oldValue: this.board[row][col],
            newValue: value,
            oldNotes: new Set(this.notes[row][col])
        });
        
        this.board[row][col] = value;
        
        // 如果设置了值，清除笔记
        if (value !== 0) {
            this.notes[row][col].clear();
        }
        
        // 检查是否完成
        if (this.checkCompletion()) {
            this.isComplete = true;
        }
        
        return true;
    }
    
    // 添加笔记
    addNote(row, col, value) {
        if (this.initialBoard[row][col] !== 0 || this.board[row][col] !== 0) {
            return false;
        }
        
        if (this.notes[row][col].has(value)) {
            this.notes[row][col].delete(value);
        } else {
            this.notes[row][col].add(value);
        }
        
        return true;
    }
    
    // 清除单元格
    clearCell(row, col) {
        if (this.initialBoard[row][col] !== 0) {
            return false;
        }
        
        this.history.push({
            row,
            col,
            oldValue: this.board[row][col],
            newValue: 0,
            oldNotes: new Set(this.notes[row][col])
        });
        
        this.board[row][col] = 0;
        this.notes[row][col].clear();
        
        return true;
    }
    
    // 撤销操作
    undo() {
        if (this.history.length === 0) {
            return false;
        }
        
        const lastMove = this.history.pop();
        this.board[lastMove.row][lastMove.col] = lastMove.oldValue;
        this.notes[lastMove.row][lastMove.col] = lastMove.oldNotes;
        
        return true;
    }
    
    // 获取提示
    getHint() {
        const emptyCells = [];
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] === 0) {
                    emptyCells.push([row, col]);
                }
            }
        }
        
        if (emptyCells.length === 0) {
            return null;
        }
        
        // 随机选择一个空单元格
        const [row, col] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const correctValue = this.solution[row][col];
        
        return {
            row,
            col,
            value: correctValue
        };
    }
    
    // 获取候选数字
    getCandidates(row, col) {
        if (this.board[row][col] !== 0) {
            return [];
        }
        
        const candidates = [];
        
        for (let num = 1; num <= 9; num++) {
            if (this.isValidMove(this.board, row, col, num)) {
                candidates.push(num);
            }
        }
        
        return candidates;
    }
    
    // 检查移动是否有冲突
    hasConflict(row, col, value) {
        // 检查行
        for (let x = 0; x < 9; x++) {
            if (x !== col && this.board[row][x] === value) {
                return true;
            }
        }
        
        // 检查列
        for (let x = 0; x < 9; x++) {
            if (x !== row && this.board[x][col] === value) {
                return true;
            }
        }
        
        // 检查3x3方块
        const startRow = row - row % 3;
        const startCol = col - col % 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const checkRow = i + startRow;
                const checkCol = j + startCol;
                if ((checkRow !== row || checkCol !== col) && 
                    this.board[checkRow][checkCol] === value) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    // 检查是否完成
    checkCompletion() {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] === 0) {
                    return false;
                }
                
                if (this.board[row][col] !== this.solution[row][col]) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    // 获取相关单元格（同行、同列或同方块）
    getRelatedCells(row, col) {
        const related = new Set();
        
        // 添加同行
        for (let x = 0; x < 9; x++) {
            related.add(`${row}-${x}`);
        }
        
        // 添加同列
        for (let x = 0; x < 9; x++) {
            related.add(`${x}-${col}`);
        }
        
        // 添加同3x3方块
        const startRow = row - row % 3;
        const startCol = col - col % 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                related.add(`${startRow + i}-${startCol + j}`);
            }
        }
        
        // 移除自身
        related.delete(`${row}-${col}`);
        
        return Array.from(related).map(pos => {
            const [r, c] = pos.split('-').map(Number);
            return [r, c];
        });
    }
    
    // 开始计时
    startTimer() {
        this.startTime = Date.now();
        this.isPaused = false;
    }
    
    // 暂停计时
    pauseTimer() {
        if (!this.isPaused && this.startTime) {
            this.elapsedTime += Date.now() - this.startTime;
            this.isPaused = true;
        }
    }
    
    // 恢复计时
    resumeTimer() {
        if (this.isPaused) {
            this.startTime = Date.now();
            this.isPaused = false;
        }
    }
    
    // 获取经过的时间
    getElapsedTime() {
        let total = this.elapsedTime;
        
        if (this.startTime && !this.isPaused) {
            total += Date.now() - this.startTime;
        }
        
        return Math.floor(total / 1000);
    }
    
    // 重置游戏
    reset() {
        this.board = this.initialBoard.map(row => [...row]);
        this.notes = Array(9).fill().map(() => Array(9).fill().map(() => new Set()));
        this.selectedCell = null;
        this.history = [];
        this.hintsUsed = 0;
        this.startTime = null;
        this.elapsedTime = 0;
        this.isPaused = false;
        this.isComplete = false;
    }
    
    // 获取游戏统计
    getGameStats() {
        return {
            difficulty: this.difficulty,
            hintsUsed: this.hintsUsed,
            time: this.getElapsedTime(),
            moves: this.history.length,
            isComplete: this.isComplete
        };
    }
}

// 趣味数独变体
class SpecialSudoku extends Sudoku {
    constructor(type = 'diagonal') {
        super();
        this.type = type; // diagonal, killer, etc.
    }
    
    // 对角线数独：两条对角线也必须包含1-9
    isValidMove(board, row, col, num) {
        if (!super.isValidMove(board, row, col, num)) {
            return false;
        }
        
        if (this.type === 'diagonal') {
            // 检查主对角线
            if (row === col) {
                for (let i = 0; i < 9; i++) {
                    if (board[i][i] === num) {
                        return false;
                    }
                }
            }
            
            // 检查副对角线
            if (row + col === 8) {
                for (let i = 0; i < 9; i++) {
                    if (board[i][8 - i] === num) {
                        return false;
                    }
                }
            }
        }
        
        return true;
    }
    
    // 生成对角线数独
    createDiagonalSudoku(difficulty = 'normal') {
        this.type = 'diagonal';
        this.difficulty = difficulty;
        
        // 生成完整的解决方案
        this.generateDiagonalSolution();
        
        // 复制解决方案到游戏板
        this.board = this.solution.map(row => [...row]);
        
        // 根据难度移除数字
        const cellsToRemove = this.getCellsToRemove(difficulty);
        this.removeCells(cellsToRemove);
        
        // 保存初始棋盘状态
        this.initialBoard = this.board.map(row => [...row]);
        
        return this.board;
    }
    
    // 生成对角线数独解决方案
    generateDiagonalSolution() {
        // 清空棋盘
        this.solution = Array(9).fill().map(() => Array(9).fill(0));
        
        // 使用回溯算法生成解决方案
        this.solveDiagonalSudoku(this.solution);
        
        return this.solution;
    }
    
    // 解决对角线数独
    solveDiagonalSudoku(board) {
        const emptyCell = this.findEmptyCell(board);
        if (!emptyCell) {
            return true; // 已解决
        }
        
        const [row, col] = emptyCell;
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        this.shuffleArray(numbers);
        
        for (const num of numbers) {
            if (this.isValidMove(board, row, col, num)) {
                board[row][col] = num;
                
                if (this.solveDiagonalSudoku(board)) {
                    return true;
                }
                
                board[row][col] = 0; // 回溯
            }
        }
        
        return false;
    }
}

// 导出数独类
window.Sudoku = Sudoku;
window.SpecialSudoku = SpecialSudoku;