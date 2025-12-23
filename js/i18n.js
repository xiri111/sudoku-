// 国际化多语言支持

// 语言资源
const translations = {
    'zh-CN': {
        // 通用
        'app.title': '数独游戏',
        'loading': '加载中...',
        'confirm': '确认',
        'cancel': '取消',
        'ok': '确定',
        'yes': '是',
        'no': '否',
        'back': '返回',
        'save': '保存',
        'delete': '删除',
        'edit': '编辑',
        'close': '关闭',
        'retry': '重试',
        'error': '错误',
        'success': '成功',
        'warning': '警告',
        'info': '信息',
        
        // 认证相关
        'auth.login': '登录',
        'auth.register': '注册',
        'auth.username': '用户名',
        'auth.password': '密码',
        'auth.confirmPassword': '确认密码',
        'auth.loginSuccess': '登录成功',
        'auth.registerSuccess': '注册成功',
        'auth.loginFailed': '登录失败',
        'auth.registerFailed': '注册失败',
        'auth.passwordMismatch': '密码不匹配',
        'auth.usernameRequired': '请输入用户名',
        'auth.passwordRequired': '请输入密码',
        'auth.alreadyHaveAccount': '已有账号？',
        'auth.noAccountYet': '还没有账号？',
        'auth.loginNow': '立即登录',
        'auth.registerNow': '立即注册',
        'auth.logout': '退出登录',
        'auth.logoutSuccess': '已成功退出登录',
        
        // 主菜单
        'menu.welcome': '欢迎回来',
        'menu.gameModes': '游戏模式',
        'menu.statistics': '统计与成就',
        'menu.difficulty.easy': '初级',
        'menu.difficulty.normal': '中级',
        'menu.difficulty.hard': '高级',
        'menu.difficulty.expert': '专家',
        'menu.difficulty.easy.desc': '适合新手',
        'menu.difficulty.normal.desc': '有一定挑战',
        'menu.difficulty.hard.desc': '需要思考',
        'menu.difficulty.expert.desc': '极具挑战',
        'menu.custom': '自定义',
        'menu.custom.desc': '创建自己的数独',
        'menu.special': '趣味数独',
        'menu.special.desc': '特殊规则挑战',
        'menu.leaderboard': '排行榜',
        'menu.totalGames': '总游戏数',
        'menu.achievements': '成就',
        'menu.bestTime': '最佳时间',
        'menu.winRate': '完成率',
        'menu.points': '积分',
        
        // 游戏界面
        'game.pause': '暂停游戏',
        'game.resume': '继续游戏',
        'game.restart': '重新开始',
        'game.quit': '退出游戏',
        'game.hint': '提示',
        'game.hintCost': '消耗1积分',
        'game.notes': '笔记',
        'game.timer': '时间',
        'game.moves': '步数',
        'game.hintsUsed': '使用提示',
        'game.completed': '游戏完成',
        'game.congratulations': '恭喜完成！',
        'game.timeSpent': '用时',
        'game.pointsEarned': '获得积分',
        'game.playAgain': '再玩一局',
        'game.backToMenu': '返回菜单',
        'game.noHints': '积分不足',
        'game.noHintsMessage': '您的积分不足，无法使用提示功能。请完成更多游戏获取积分。',
        
        // 自定义数独
        'custom.title': '自定义数独',
        'custom.clear': '清空棋盘',
        'custom.validate': '校验棋盘',
        'custom.start': '开始游戏',
        'custom.invalid': '无效棋盘',
        'custom.invalidMessage': '当前棋盘无效，请检查是否有冲突或确保有唯一解。',
        'custom.multipleSolutions': '多个解',
        'custom.multipleSolutionsMessage': '当前棋盘有多个解，请修改以确保唯一解。',
        'custom.noSolution': '无解',
        'custom.noSolutionMessage': '当前棋盘无解，请修改棋盘。',
        'custom.valid': '有效棋盘',
        'custom.validMessage': '当前棋盘有效，可以开始游戏！',
        'custom.instruction': '点击格子并选择数字来创建你自己的数独谜题。确保每个数字在每行、每列和每个3x3方格中只出现一次。',
        
        // 游戏说明
        'help.title': '游戏说明',
        'help.rules.title': '数独规则',
        'help.rules.content': '数独是一种逻辑游戏，目标是在9×9的网格中填入数字，使得：',
        'help.rules.rule1': '每行包含数字1-9，不重复',
        'help.rules.rule2': '每列包含数字1-9，不重复',
        'help.rules.rule3': '每个3×3的小方格包含数字1-9，不重复',
        'help.controls.title': '游戏操作',
        'help.controls.content': '游戏操作方式：',
        'help.controls.control1': '点击空格子选中',
        'help.controls.control2': '点击数字按钮填入数字',
        'help.controls.control3': '使用橡皮擦按钮清除数字',
        'help.controls.control4': '开启笔记模式可以记录候选数字',
        'help.points.title': '积分系统',
        'help.points.easy': '完成初级难度：+5积分',
        'help.points.normal': '完成中级难度：+10积分',
        'help.points.hard': '完成高级难度：+15积分',
        'help.points.expert': '完成专家难度：+20积分',
        'help.points.hint': '使用提示功能：-1积分',
        'help.achievements.title': '成就系统',
        'help.achievements.content': '完成特定挑战可以解锁成就，例如：',
        'help.achievements.achievement1': '连续完成10局游戏',
        'help.achievements.achievement2': '不使用提示完成专家难度',
        'help.achievements.achievement3': '在5分钟内完成一局游戏',
        
        // 排行榜
        'leaderboard.title': '排行榜',
        'leaderboard.points': '积分排行',
        'leaderboard.games': '游戏数排行',
        'leaderboard.time': '最佳时间',
        'leaderboard.rank': '排名',
        'leaderboard.player': '玩家',
        'leaderboard.score': '分数',
        'leaderboard.gamesPlayed': '游戏数',
        'leaderboard.bestTime': '最佳时间',
        
        // 语言设置
        'language.title': '语言设置',
        'language.simplifiedChinese': '简体中文',
        'language.traditionalChinese': '繁体中文',
        'language.english': 'English',
        
        // 成就
        'achievement.unlocked': '成就解锁',
        'achievement.firstGame': '初次尝试',
        'achievement.firstGame.desc': '完成第一局数独游戏',
        'achievement.speedDemon': '极速达人',
        'achievement.speedDemon.desc': '在5分钟内完成一局游戏',
        'achievement.perfectGame': '完美通关',
        'achievement.perfectGame.desc': '不使用提示完成专家难度',
        'achievement.streakMaster': '连胜大师',
        'achievement.streakMaster.desc': '连续完成10局游戏',
        'achievement.collector': '积分收藏家',
        'achievement.collector.desc': '累计获得100积分',
        'achievement.hintAvoider': '独立思考',
        'achievement.hintAvoider.desc': '连续完成5局游戏不使用提示',
        'achievement.dailyPlayer': '日常玩家',
        'achievement.dailyPlayer.desc': '连续7天登录游戏',
        'achievement.explorer': '探索者',
        'achievement.explorer.desc': '尝试所有难度等级',
        'achievement.customCreator': '创作者',
        'achievement.customCreator.desc': '创建并完成一个自定义数独',
        
        // 消息提示
        'message.loginRequired': '请先登录',
        'message.gameSaved': '游戏已保存',
        'message.gameLoaded': '游戏已加载',
        'message.pointsAdded': '积分已添加',
        'message.pointsDeducted': '积分已扣除',
        'message.achievementUnlocked': '成就已解锁',
        'message.newRecord': '新纪录',
        'message.invalidMove': '无效移动',
        'message.gamePaused': '游戏已暂停',
        'message.gameResumed': '游戏已继续',
        'message.gameOver': '游戏结束',
        'message.networkError': '网络错误',
        'message.tryAgain': '请重试',
        
        // 时间格式
        'time.seconds': '秒',
        'time.minutes': '分钟',
        'time.hours': '小时',
        'time.days': '天',
        'time.weeks': '周',
        'time.months': '月',
        'time.years': '年',
        'time.today': '今天',
        'time.yesterday': '昨天',
        'time.ago': '前',
        
        // 数字
        'numbers': ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'],
        
        // 趣味数独
        'special.diagonal': '对角线数独',
        'special.diagonal.desc': '两条对角线也必须包含1-9',
        'special.killer': '杀手数独',
        'special.killer.desc': '虚线框内数字之和等于左上角提示',
        'special.oddEven': '奇偶数独',
        'special.oddEven.desc': '灰色格子为奇数，白色格子为偶数'
    },
    
    'zh-TW': {
        // 通用
        'app.title': '數獨遊戲',
        'loading': '載入中...',
        'confirm': '確認',
        'cancel': '取消',
        'ok': '確定',
        'yes': '是',
        'no': '否',
        'back': '返回',
        'save': '儲存',
        'delete': '刪除',
        'edit': '編輯',
        'close': '關閉',
        'retry': '重試',
        'error': '錯誤',
        'success': '成功',
        'warning': '警告',
        'info': '信息',
        
        // 認證相關
        'auth.login': '登入',
        'auth.register': '註冊',
        'auth.username': '使用者名稱',
        'auth.password': '密碼',
        'auth.confirmPassword': '確認密碼',
        'auth.loginSuccess': '登入成功',
        'auth.registerSuccess': '註冊成功',
        'auth.loginFailed': '登入失敗',
        'auth.registerFailed': '註冊失敗',
        'auth.passwordMismatch': '密碼不符',
        'auth.usernameRequired': '請輸入使用者名稱',
        'auth.passwordRequired': '請輸入密碼',
        'auth.alreadyHaveAccount': '已有帳號？',
        'auth.noAccountYet': '還沒有帳號？',
        'auth.loginNow': '立即登入',
        'auth.registerNow': '立即註冊',
        'auth.logout': '登出',
        'auth.logoutSuccess': '已成功登出',
        
        // 主選單
        'menu.welcome': '歡迎回來',
        'menu.gameModes': '遊戲模式',
        'menu.statistics': '統計與成就',
        'menu.difficulty.easy': '初級',
        'menu.difficulty.normal': '中級',
        'menu.difficulty.hard': '高級',
        'menu.difficulty.expert': '專家',
        'menu.difficulty.easy.desc': '適合新手',
        'menu.difficulty.normal.desc': '有一定挑戰',
        'menu.difficulty.hard.desc': '需要思考',
        'menu.difficulty.expert.desc': '極具挑戰',
        'menu.custom': '自定義',
        'menu.custom.desc': '創建自己的數獨',
        'menu.special': '趣味數獨',
        'menu.special.desc': '特殊規則挑戰',
        'menu.leaderboard': '排行榜',
        'menu.totalGames': '總遊戲數',
        'menu.achievements': '成就',
        'menu.bestTime': '最佳時間',
        'menu.winRate': '完成率',
        'menu.points': '積分',
        
        // 遊戲介面
        'game.pause': '暫停遊戲',
        'game.resume': '繼續遊戲',
        'game.restart': '重新開始',
        'game.quit': '退出遊戲',
        'game.hint': '提示',
        'game.hintCost': '消耗1積分',
        'game.notes': '筆記',
        'game.timer': '時間',
        'game.moves': '步數',
        'game.hintsUsed': '使用提示',
        'game.completed': '遊戲完成',
        'game.congratulations': '恭喜完成！',
        'game.timeSpent': '用時',
        'game.pointsEarned': '獲得積分',
        'game.playAgain': '再玩一局',
        'game.backToMenu': '返回選單',
        'game.noHints': '積分不足',
        'game.noHintsMessage': '您的積分不足，無法使用提示功能。請完成更多遊戲獲取積分。',
        
        // 自定義數獨
        'custom.title': '自定義數獨',
        'custom.clear': '清空棋盤',
        'custom.validate': '校驗棋盤',
        'custom.start': '開始遊戲',
        'custom.invalid': '無效棋盤',
        'custom.invalidMessage': '當前棋盤無效，請檢查是否有衝突或確保有唯一解。',
        'custom.multipleSolutions': '多個解',
        'custom.multipleSolutionsMessage': '當前棋盤有多個解，請修改以確保唯一解。',
        'custom.noSolution': '無解',
        'custom.noSolutionMessage': '當前棋盤無解，請修改棋盤。',
        'custom.valid': '有效棋盤',
        'custom.validMessage': '當前棋盤有效，可以開始遊戲！',
        'custom.instruction': '點擊格子並選擇數字來創建你自己的數獨謎題。確保每個數字在每行、每列和每個3x3方格中只出現一次。',
        
        // 遊戲說明
        'help.title': '遊戲說明',
        'help.rules.title': '數獨規則',
        'help.rules.content': '數獨是一種邏輯遊戲，目標是在9×9的網格中填入數字，使得：',
        'help.rules.rule1': '每行包含數字1-9，不重複',
        'help.rules.rule2': '每列包含數字1-9，不重複',
        'help.rules.rule3': '每個3×3的小方格包含數字1-9，不重複',
        'help.controls.title': '遊戲操作',
        'help.controls.content': '遊戲操作方式：',
        'help.controls.control1': '點擊空格子選中',
        'help.controls.control2': '點擊數字按鈕填入數字',
        'help.controls.control3': '使用橡皮擦按鈕清除數字',
        'help.controls.control4': '開啟筆記模式可以記錄候選數字',
        'help.points.title': '積分系統',
        'help.points.easy': '完成初級難度：+5積分',
        'help.points.normal': '完成中級難度：+10積分',
        'help.points.hard': '完成高級難度：+15積分',
        'help.points.expert': '完成專家難度：+20積分',
        'help.points.hint': '使用提示功能：-1積分',
        'help.achievements.title': '成就系統',
        'help.achievements.content': '完成特定挑戰可以解鎖成就，例如：',
        'help.achievements.achievement1': '連續完成10局遊戲',
        'help.achievements.achievement2': '不使用提示完成專家難度',
        'help.achievements.achievement3': '在5分鐘內完成一局遊戲',
        
        // 排行榜
        'leaderboard.title': '排行榜',
        'leaderboard.points': '積分排行',
        'leaderboard.games': '遊戲數排行',
        'leaderboard.time': '最佳時間',
        'leaderboard.rank': '排名',
        'leaderboard.player': '玩家',
        'leaderboard.score': '分數',
        'leaderboard.gamesPlayed': '遊戲數',
        'leaderboard.bestTime': '最佳時間',
        
        // 語言設置
        'language.title': '語言設置',
        'language.simplifiedChinese': '簡體中文',
        'language.traditionalChinese': '繁體中文',
        'language.english': 'English',
        
        // 成就
        'achievement.unlocked': '成就解鎖',
        'achievement.firstGame': '初次嘗試',
        'achievement.firstGame.desc': '完成第一局數獨遊戲',
        'achievement.speedDemon': '極速達人',
        'achievement.speedDemon.desc': '在5分鐘內完成一局遊戲',
        'achievement.perfectGame': '完美通關',
        'achievement.perfectGame.desc': '不使用提示完成專家難度',
        'achievement.streakMaster': '連勝大師',
        'achievement.streakMaster.desc': '連續完成10局遊戲',
        'achievement.collector': '積分收藏家',
        'achievement.collector.desc': '累計獲得100積分',
        'achievement.hintAvoider': '獨立思考',
        'achievement.hintAvoider.desc': '連續完成5局遊戲不使用提示',
        'achievement.dailyPlayer': '日常玩家',
        'achievement.dailyPlayer.desc': '連續7天登入遊戲',
        'achievement.explorer': '探索者',
        'achievement.explorer.desc': '嘗試所有難度等級',
        'achievement.customCreator': '創作者',
        'achievement.customCreator.desc': '創建並完成一個自定義數獨',
        
        // 消息提示
        'message.loginRequired': '請先登入',
        'message.gameSaved': '遊戲已儲存',
        'message.gameLoaded': '遊戲已載入',
        'message.pointsAdded': '積分已添加',
        'message.pointsDeducted': '積分已扣除',
        'message.achievementUnlocked': '成就已解鎖',
        'message.newRecord': '新紀錄',
        'message.invalidMove': '無效移動',
        'message.gamePaused': '遊戲已暫停',
        'message.gameResumed': '遊戲已繼續',
        'message.gameOver': '遊戲結束',
        'message.networkError': '網路錯誤',
        'message.tryAgain': '請重試',
        
        // 時間格式
        'time.seconds': '秒',
        'time.minutes': '分鐘',
        'time.hours': '小時',
        'time.days': '天',
        'time.weeks': '週',
        'time.months': '月',
        'time.years': '年',
        'time.today': '今天',
        'time.yesterday': '昨天',
        'time.ago': '前',
        
        // 數字
        'numbers': ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'],
        
        // 趣味數獨
        'special.diagonal': '對角線數獨',
        'special.diagonal.desc': '兩條對角線也必須包含1-9',
        'special.killer': '殺手數獨',
        'special.killer.desc': '虛線框內數字之和等於左上角提示',
        'special.oddEven': '奇偶數獨',
        'special.oddEven.desc': '灰色格子為奇數，白色格子為偶數'
    },
    
    'en': {
        // Common
        'app.title': 'Sudoku Game',
        'loading': 'Loading...',
        'confirm': 'Confirm',
        'cancel': 'Cancel',
        'ok': 'OK',
        'yes': 'Yes',
        'no': 'No',
        'back': 'Back',
        'save': 'Save',
        'delete': 'Delete',
        'edit': 'Edit',
        'close': 'Close',
        'retry': 'Retry',
        'error': 'Error',
        'success': 'Success',
        'warning': 'Warning',
        'info': 'Info',
        
        // Authentication
        'auth.login': 'Login',
        'auth.register': 'Register',
        'auth.username': 'Username',
        'auth.password': 'Password',
        'auth.confirmPassword': 'Confirm Password',
        'auth.loginSuccess': 'Login successful',
        'auth.registerSuccess': 'Registration successful',
        'auth.loginFailed': 'Login failed',
        'auth.registerFailed': 'Registration failed',
        'auth.passwordMismatch': 'Passwords do not match',
        'auth.usernameRequired': 'Please enter username',
        'auth.passwordRequired': 'Please enter password',
        'auth.alreadyHaveAccount': 'Already have an account?',
        'auth.noAccountYet': "Don't have an account yet?",
        'auth.loginNow': 'Login now',
        'auth.registerNow': 'Register now',
        'auth.logout': 'Logout',
        'auth.logoutSuccess': 'Successfully logged out',
        
        // Main Menu
        'menu.welcome': 'Welcome back',
        'menu.gameModes': 'Game Modes',
        'menu.statistics': 'Statistics & Achievements',
        'menu.difficulty.easy': 'Easy',
        'menu.difficulty.normal': 'Normal',
        'menu.difficulty.hard': 'Hard',
        'menu.difficulty.expert': 'Expert',
        'menu.difficulty.easy.desc': 'Suitable for beginners',
        'menu.difficulty.normal.desc': 'Some challenge',
        'menu.difficulty.hard.desc': 'Requires thinking',
        'menu.difficulty.expert.desc': 'Extremely challenging',
        'menu.custom': 'Custom',
        'menu.custom.desc': 'Create your own sudoku',
        'menu.special': 'Special Sudoku',
        'menu.special.desc': 'Special rule challenges',
        'menu.leaderboard': 'Leaderboard',
        'menu.totalGames': 'Total Games',
        'menu.achievements': 'Achievements',
        'menu.bestTime': 'Best Time',
        'menu.winRate': 'Completion Rate',
        'menu.points': 'Points',
        
        // Game Interface
        'game.pause': 'Pause Game',
        'game.resume': 'Resume Game',
        'game.restart': 'Restart',
        'game.quit': 'Quit Game',
        'game.hint': 'Hint',
        'game.hintCost': 'Cost 1 point',
        'game.notes': 'Notes',
        'game.timer': 'Time',
        'game.moves': 'Moves',
        'game.hintsUsed': 'Hints Used',
        'game.completed': 'Game Completed',
        'game.congratulations': 'Congratulations!',
        'game.timeSpent': 'Time Spent',
        'game.pointsEarned': 'Points Earned',
        'game.playAgain': 'Play Again',
        'game.backToMenu': 'Back to Menu',
        'game.noHints': 'Insufficient Points',
        'game.noHintsMessage': 'You don\'t have enough points to use hints. Complete more games to earn points.',
        
        // Custom Sudoku
        'custom.title': 'Custom Sudoku',
        'custom.clear': 'Clear Board',
        'custom.validate': 'Validate Board',
        'custom.start': 'Start Game',
        'custom.invalid': 'Invalid Board',
        'custom.invalidMessage': 'The current board is invalid. Please check for conflicts or ensure there is a unique solution.',
        'custom.multipleSolutions': 'Multiple Solutions',
        'custom.multipleSolutionsMessage': 'The current board has multiple solutions. Please modify it to ensure a unique solution.',
        'custom.noSolution': 'No Solution',
        'custom.noSolutionMessage': 'The current board has no solution. Please modify the board.',
        'custom.valid': 'Valid Board',
        'custom.validMessage': 'The current board is valid and ready to play!',
        'custom.instruction': 'Click on cells and select numbers to create your own sudoku puzzle. Ensure each number appears only once in each row, column, and 3x3 box.',
        
        // Help
        'help.title': 'Game Instructions',
        'help.rules.title': 'Sudoku Rules',
        'help.rules.content': 'Sudoku is a logic game where the goal is to fill a 9×9 grid with numbers so that:',
        'help.rules.rule1': 'Each row contains numbers 1-9, no repetition',
        'help.rules.rule2': 'Each column contains numbers 1-9, no repetition',
        'help.rules.rule3': 'Each 3×3 box contains numbers 1-9, no repetition',
        'help.controls.title': 'Game Controls',
        'help.controls.content': 'How to play:',
        'help.controls.control1': 'Click on empty cells to select',
        'help.controls.control2': 'Click number buttons to fill in numbers',
        'help.controls.control3': 'Use the eraser button to clear numbers',
        'help.controls.control4': 'Enable notes mode to record candidate numbers',
        'help.points.title': 'Points System',
        'help.points.easy': 'Complete Easy difficulty: +5 points',
        'help.points.normal': 'Complete Normal difficulty: +10 points',
        'help.points.hard': 'Complete Hard difficulty: +15 points',
        'help.points.expert': 'Complete Expert difficulty: +20 points',
        'help.points.hint': 'Use hint function: -1 point',
        'help.achievements.title': 'Achievement System',
        'help.achievements.content': 'Complete specific challenges to unlock achievements, such as:',
        'help.achievements.achievement1': 'Complete 10 games in a row',
        'help.achievements.achievement2': 'Complete expert difficulty without hints',
        'help.achievements.achievement3': 'Complete a game within 5 minutes',
        
        // Leaderboard
        'leaderboard.title': 'Leaderboard',
        'leaderboard.points': 'Points Ranking',
        'leaderboard.games': 'Games Played Ranking',
        'leaderboard.time': 'Best Time',
        'leaderboard.rank': 'Rank',
        'leaderboard.player': 'Player',
        'leaderboard.score': 'Score',
        'leaderboard.gamesPlayed': 'Games Played',
        'leaderboard.bestTime': 'Best Time',
        
        // Language Settings
        'language.title': 'Language Settings',
        'language.simplifiedChinese': '简体中文',
        'language.traditionalChinese': '繁體中文',
        'language.english': 'English',
        
        // Achievements
        'achievement.unlocked': 'Achievement Unlocked',
        'achievement.firstGame': 'First Attempt',
        'achievement.firstGame.desc': 'Complete your first sudoku game',
        'achievement.speedDemon': 'Speed Demon',
        'achievement.speedDemon.desc': 'Complete a game within 5 minutes',
        'achievement.perfectGame': 'Perfect Game',
        'achievement.perfectGame.desc': 'Complete expert difficulty without hints',
        'achievement.streakMaster': 'Streak Master',
        'achievement.streakMaster.desc': 'Complete 10 games in a row',
        'achievement.collector': 'Point Collector',
        'achievement.collector.desc': 'Accumulate 100 points',
        'achievement.hintAvoider': 'Independent Thinker',
        'achievement.hintAvoider.desc': 'Complete 5 games in a row without using hints',
        'achievement.dailyPlayer': 'Daily Player',
        'achievement.dailyPlayer.desc': 'Login for 7 consecutive days',
        'achievement.explorer': 'Explorer',
        'achievement.explorer.desc': 'Try all difficulty levels',
        'achievement.customCreator': 'Creator',
        'achievement.customCreator.desc': 'Create and complete a custom sudoku',
        
        // Messages
        'message.loginRequired': 'Please login first',
        'message.gameSaved': 'Game saved',
        'message.gameLoaded': 'Game loaded',
        'message.pointsAdded': 'Points added',
        'message.pointsDeducted': 'Points deducted',
        'message.achievementUnlocked': 'Achievement unlocked',
        'message.newRecord': 'New record',
        'message.invalidMove': 'Invalid move',
        'message.gamePaused': 'Game paused',
        'message.gameResumed': 'Game resumed',
        'message.gameOver': 'Game over',
        'message.networkError': 'Network error',
        'message.tryAgain': 'Please try again',
        
        // Time Format
        'time.seconds': 'seconds',
        'time.minutes': 'minutes',
        'time.hours': 'hours',
        'time.days': 'days',
        'time.weeks': 'weeks',
        'time.months': 'months',
        'time.years': 'years',
        'time.today': 'Today',
        'time.yesterday': 'Yesterday',
        'time.ago': 'ago',
        
        // Numbers
        'numbers': ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'],
        
        // Special Sudoku
        'special.diagonal': 'Diagonal Sudoku',
        'special.diagonal.desc': 'Both diagonals must also contain 1-9',
        'special.killer': 'Killer Sudoku',
        'special.killer.desc': 'Numbers in dashed cages sum to the clue in top-left',
        'special.oddEven': 'Odd-Even Sudoku',
        'special.oddEven.desc': 'Gray cells are odd numbers, white cells are even numbers'
    }
};

// 国际化管理类
class I18nManager {
    constructor() {
        this.currentLanguage = 'zh-CN';
        this.fallbackLanguage = 'zh-CN';
    }
    
    // 初始化语言
    init() {
        // 从存储中获取语言设置
        const settings = Storage.getSettings();
        this.currentLanguage = settings.language || 'zh-CN';
        
        // 设置HTML语言属性
        document.documentElement.lang = this.currentLanguage;
        
        // 更新所有文本
        this.updateTexts();
    }
    
    // 设置语言
    setLanguage(language) {
        if (!translations[language]) {
            console.error(`不支持的语言: ${language}`);
            return false;
        }
        
        this.currentLanguage = language;
        
        // 保存到存储
        Storage.updateSettings({ language });
        
        // 设置HTML语言属性
        document.documentElement.lang = language;
        
        // 更新所有文本
        this.updateTexts();
        
        return true;
    }
    
    // 获取当前语言
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    // 获取翻译文本
    t(key, params = {}) {
        const translation = this.getTranslation(key);
        
        if (!translation) {
            console.warn(`未找到翻译: ${key}`);
            return key;
        }
        
        // 替换参数
        return this.replaceParams(translation, params);
    }
    
    // 获取翻译文本（内部方法）
    getTranslation(key) {
        // 尝试从当前语言获取
        if (translations[this.currentLanguage] && translations[this.currentLanguage][key]) {
            return translations[this.currentLanguage][key];
        }
        
        // 尝试从回退语言获取
        if (translations[this.fallbackLanguage] && translations[this.fallbackLanguage][key]) {
            return translations[this.fallbackLanguage][key];
        }
        
        return null;
    }
    
    // 替换参数
    replaceParams(text, params) {
        if (!params || Object.keys(params).length === 0) {
            return text;
        }
        
        return text.replace(/\{\{(\w+)\}\}/g, (match, param) => {
            return params[param] !== undefined ? params[param] : match;
        });
    }
    
    // 更新所有文本
    updateTexts() {
        // 更新带有data-i18n属性的元素
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'password')) {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });
        
        // 更新带有data-i18n-title属性的元素
        const titleElements = document.querySelectorAll('[data-i18n-title]');
        titleElements.forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });
    }
    
    // 格式化数字
    formatNumber(num) {
        if (this.currentLanguage === 'en') {
            return num.toLocaleString('en-US');
        } else {
            return num.toLocaleString('zh-CN');
        }
    }
    
    // 格式化日期
    formatDate(date) {
        if (this.currentLanguage === 'en') {
            return date.toLocaleDateString('en-US');
        } else {
            return date.toLocaleDateString('zh-CN');
        }
    }
    
    // 格式化时间
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        
        if (this.currentLanguage === 'en') {
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        } else {
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
    }
}

// 创建全局实例
const i18n = new I18nManager();

// 导出
window.I18n = i18n;
window.translations = translations;