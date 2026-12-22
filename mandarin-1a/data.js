/**
 * 國小一年級上學期國語（第1～6課）完整課文、74生字與期末考題庫
 * 資料完全依據課本 PDF 整理
 */

(function (global) {
  'use strict';

  const AVATARS = [
    { id: 'bear', emoji: '🐻', name: '小熊' },
    { id: 'rabbit', emoji: '🐰', name: '小兔' },
    { id: 'cat', emoji: '🐱', name: '小貓' },
    { id: 'dog', emoji: '🐶', name: '小狗' },
    { id: 'fox', emoji: '🦊', name: '狐狸' },
    { id: 'panda', emoji: '🐼', name: '貓熊' },
    { id: 'lion', emoji: '🦁', name: '獅子' },
    { id: 'frog', emoji: '🐸', name: '青蛙' },
    { id: 'unicorn', emoji: '🦄', name: '獨角獸' },
    { id: 'chick', emoji: '🐣', name: '小雞' }
  ];

  const CATEGORIES = {
    zhuyin: { id: 'zhuyin', name: '注音生字', emoji: '🔤', color: '#FF6B6B' },
    radical: { id: 'radical', name: '部件部首', emoji: '🪄', color: '#845EF7' },
    vocab: { id: 'vocab', name: '詞語量詞', emoji: '🧩', color: '#20C997' },
    sentence: { id: 'sentence', name: '句型標點', emoji: '✏️', color: '#FF922B' },
    reading: { id: 'reading', name: '課文閱讀', emoji: '📖', color: '#339AF0' }
  };

  const LESSONS = [
    {
      id: 1,
      num: '第一課',
      title: '拍拍手',
      emoji: '👏',
      color: '#FF7043',
      text: [
        '拍拍手，拍一拍。',
        '左拍右拍，拍拍拍。',
        '你拍手，他也拍，',
        '上拍下拍，拍拍拍。'
      ],
      chars: [
        { char: '拍', bopo: 'ㄆㄞ', radical: '手', extra: 5, total: 8, words: '拍手、拍球、拍照', tip: '「拍」和「的」都有「白」喔！' },
        { char: '手', bopo: 'ㄕㄡˇ', radical: '手', extra: 0, total: 4, words: '左手、右手、拍手', tip: '象形字，像五根手指頭張開的樣子。' },
        { char: '左', bopo: 'ㄗㄨㄛˇ', radical: '工', extra: 2, total: 5, words: '左手、左邊、左拍', tip: '裡面是「工」，和「右」的「口」不一樣喔！' },
        { char: '右', bopo: 'ㄧㄡˋ', radical: '口', extra: 2, total: 5, words: '右手、右邊、右拍', tip: '裡面是「口」，部首也是「口」部。' },
        { char: '你', bopo: 'ㄋㄧˇ', radical: '人', extra: 5, total: 7, words: '你好、你們、你我', tip: '寫字幫手：右上角要寫「橫鉤」。' },
        { char: '他', bopo: 'ㄊㄚ', radical: '人', extra: 3, total: 5, words: '他們、其他、他也拍', tip: '左邊是人部，右邊是「也」。' },
        { char: '也', bopo: 'ㄧㄝˇ', radical: '乙', extra: 2, total: 3, words: '也是、也好、他也拍', tip: '總共只有 3 畫，部首是「乙」部。' },
        { char: '上', bopo: 'ㄕㄤˋ', radical: '一', extra: 2, total: 3, words: '上面、上課、上山', tip: '方位詞，相反詞是「下」。' },
        { char: '下', bopo: 'ㄒㄧㄚˋ', radical: '一', extra: 2, total: 3, words: '下面、下課、下雨', tip: '方位詞，相反詞是「上」。' }
      ]
    },
    {
      id: 2,
      num: '第二課',
      title: '這是誰的',
      emoji: '🎁',
      color: '#FFB300',
      text: [
        '一二三，這是我的。',
        '四五六，這是你的。',
        '七八九，這是他的。',
        '分好了，啊！多了一個，這是誰的？'
      ],
      chars: [
        { char: '這', bopo: 'ㄓㄜˋ', radical: '辵', extra: 7, total: 11, words: '這個、這是、這裡', tip: '「這」和「誰」裡面都有「言」喔！' },
        { char: '是', bopo: 'ㄕˋ', radical: '日', extra: 5, total: 9, words: '這是、不是、也是', tip: '上面是「日」，部首是「日」部。' },
        { char: '誰', bopo: 'ㄕㄟˊ', radical: '言', extra: 8, total: 15, words: '誰的、是誰', tip: '課本讀音是「ㄕㄟˊ」，「言」部，共 15 畫。' },
        { char: '的', bopo: '˙ㄉㄜ', radical: '白', extra: 3, total: 8, words: '我的、你的、他的', tip: '讀輕聲「˙ㄉㄜ」，「白」部。' },
        { char: '我', bopo: 'ㄨㄛˇ', radical: '戈', extra: 3, total: 7, words: '我們、我的、你我', tip: '和「找」很像，但「我」左右連在一起，上面多一撇！' },
        { char: '分', bopo: 'ㄈㄣ', radical: '刀', extra: 2, total: 4, words: '分好、分數、十分', tip: '上面是「八」，下面是「刀」。' },
        { char: '好', bopo: 'ㄏㄠˇ', radical: '女', extra: 3, total: 6, words: '好朋友、開心、好久', tip: '左右合字：女 ＋ 子 ＝ 好。' },
        { char: '了', bopo: '˙ㄌㄜ', radical: '亅', extra: 1, total: 2, words: '好了、來了、大了', tip: '讀輕聲「˙ㄌㄜ」，加一橫就變成「子」！' },
        { char: '啊', bopo: 'ㄚ', radical: '口', extra: 8, total: 11, words: '啊！多了一個', tip: '用來表達驚訝或讚嘆的語氣。' },
        { char: '多', bopo: 'ㄉㄨㄛ', radical: '夕', extra: 3, total: 6, words: '多了一個、很多', tip: '寫字幫手：上下兩個「夕」要對齊喔！' },
        { char: '個', bopo: '˙ㄍㄜ', radical: '人', extra: 8, total: 10, words: '一個、兩個、大個子', tip: '量詞「一個」讀輕聲「˙ㄍㄜ」，「大個子」讀「ㄍㄜˋ」。' }
      ]
    },
    {
      id: 3,
      num: '第三課',
      title: '秋千',
      emoji: '⛰️',
      color: '#26A69A',
      text: [
        '秋千，秋千，和我玩。',
        '上、上、上，陪我上高山。',
        '下、下、下，陪我到大海。',
        '秋千，秋千，我的好朋友，',
        '秋千，秋千，我們一起玩。'
      ],
      chars: [
        { char: '秋', bopo: 'ㄑㄧㄡ', radical: '禾', extra: 4, total: 9, words: '秋千、秋天', tip: '左右合字：禾 ＋ 火 ＝ 秋。' },
        { char: '千', bopo: 'ㄑㄧㄢ', radical: '十', extra: 1, total: 3, words: '秋千、千萬', tip: '「十」上面多一撇就變成「千」！' },
        { char: '和', bopo: 'ㄏㄢˋ', radical: '口', extra: 5, total: 8, words: '和我玩、你和我', tip: '注意！課本讀音是「ㄏㄢˋ」喔！' },
        { char: '玩', bopo: 'ㄨㄢˊ', radical: '玉', extra: 4, total: 8, words: '一起玩、好玩', tip: '部首是「玉」部，總共 8 畫。' },
        { char: '陪', bopo: 'ㄆㄟˊ', radical: '阜', extra: 8, total: 11, words: '陪我、陪伴', tip: '左邊是「阜」部，總共 11 畫。' },
        { char: '高', bopo: 'ㄍㄠ', radical: '高', extra: 0, total: 10, words: '高山、高高的大樹', tip: '自己就是「高」部，共 10 畫。' },
        { char: '山', bopo: 'ㄕㄢ', radical: '山', extra: 0, total: 3, words: '高山、上山、山上', tip: '象形字，像三座高高低低的山峰。' },
        { char: '到', bopo: 'ㄉㄠˋ', radical: '刀', extra: 6, total: 8, words: '到大海、看到、找到', tip: '右邊是立刀旁，部首是「刀」部。' },
        { char: '大', bopo: 'ㄉㄚˋ', radical: '大', extra: 0, total: 3, words: '大海、大個子、大家', tip: '「人」多了一橫就變成「大」！' },
        { char: '海', bopo: 'ㄏㄞˇ', radical: '水', extra: 7, total: 10, words: '大海、海水', tip: '左右合字：氵 ＋ 每 ＝ 海。' },
        { char: '朋', bopo: 'ㄆㄥˊ', radical: '月', extra: 4, total: 8, words: '朋友、好朋友', tip: '左右合字：月 ＋ 月 ＝ 朋。' },
        { char: '友', bopo: 'ㄧㄡˇ', radical: '又', extra: 2, total: 4, words: '朋友、好朋友', tip: '部首是「又」部，共 4 畫。' },
        { char: '們', bopo: '˙ㄇㄣ', radical: '人', extra: 8, total: 10, words: '我們、你們、他們', tip: '讀輕聲「˙ㄇㄣ」，左邊人部、右邊是「門」。' },
        { char: '起', bopo: 'ㄑㄧˇ', radical: '走', extra: 3, total: 10, words: '一起、起來', tip: '寫字幫手：右邊的「巳」要封起來喔！' }
      ]
    },
    {
      id: 4,
      num: '第四課',
      title: '大個子，小個子',
      emoji: '🐸',
      color: '#66BB6A',
      text: [
        '大個子，小個子，一起上課一起玩。',
        '兩個人，手拉手，左看看，右找找。',
        '小個子看到一隻大青蛙，大個子找到三隻小青蛙。',
        '小個子，大個子，看看找找好開心。'
      ],
      chars: [
        { char: '子', bopo: '˙ㄗ', radical: '子', extra: 0, total: 3, words: '大個子、小個子、王子', tip: '「大個子」讀輕聲「˙ㄗ」；「了」加一橫變「子」。' },
        { char: '小', bopo: 'ㄒㄧㄠˇ', radical: '小', extra: 0, total: 3, words: '小個子、小路、小白花', tip: '自己就是「小」部，相反詞是「大」。' },
        { char: '課', bopo: 'ㄎㄜˋ', radical: '言', extra: 8, total: 15, words: '上課、下課、功課', tip: '左邊是「言」部，右邊是「果」。' },
        { char: '兩', bopo: 'ㄌㄧㄤˇ', radical: '入', extra: 6, total: 8, words: '兩個人、兩隻', tip: '寫字幫手：裡頭是兩個「入」喔！' },
        { char: '人', bopo: 'ㄖㄣˊ', radical: '人', extra: 0, total: 2, words: '兩個人、主人、大人', tip: '象形字，像一個人側面站著的樣子。' },
        { char: '拉', bopo: 'ㄌㄚ', radical: '手', extra: 5, total: 8, words: '手拉手、拉開', tip: '左邊是手部，表示用手的動作。' },
        { char: '看', bopo: 'ㄎㄢˋ', radical: '目', extra: 4, total: 9, words: '看到、左看看、好看', tip: '下面是「目」（眼睛），手放在眼睛上看。' },
        { char: '找', bopo: 'ㄓㄠˇ', radical: '手', extra: 4, total: 7, words: '找到、尋找、右找找', tip: '和「我」很像，「找」的扌和戈要分開喔！' },
        { char: '隻', bopo: 'ㄓ', radical: '隹', extra: 2, total: 10, words: '一隻青蛙、一隻蝴蝶', tip: '量詞，用來數動物，例如：一隻大青蛙。' },
        { char: '青', bopo: 'ㄑㄧㄥ', radical: '青', extra: 0, total: 8, words: '青蛙、青草', tip: '自己就是「青」部，共 8 畫。' },
        { char: '蛙', bopo: 'ㄨㄚ', radical: '虫', extra: 6, total: 12, words: '青蛙、大青蛙', tip: '左邊是「虫」部，右邊兩個「土」。' },
        { char: '開', bopo: 'ㄎㄞ', radical: '門', extra: 4, total: 12, words: '開心、開門、開花', tip: '部首是「門」部，總共 12 畫。' },
        { char: '心', bopo: 'ㄒㄧㄣ', radical: '心', extra: 0, total: 4, words: '開心、專心、心愛', tip: '自己就是「心」部，共 4 畫。' }
      ]
    },
    {
      id: 5,
      num: '第五課',
      title: '比一比',
      emoji: '⚖️',
      color: '#42A5F5',
      text: [
        '門裡門外，比一比，有什麼不同？',
        '早上晚上，比一比，有什麼不同？',
        '上山山上，比一比，有什麼不同？',
        '王子的王，主人的主，比一比，又有什麼不同？'
      ],
      chars: [
        { char: '比', bopo: 'ㄅㄧˇ', radical: '比', extra: 0, total: 4, words: '比一比、比較', tip: '自己就是「比」部，共 4 畫。' },
        { char: '門', bopo: 'ㄇㄣˊ', radical: '門', extra: 0, total: 8, words: '門裡、門外、開門', tip: '自己就是「門」部，共 8 畫。' },
        { char: '裡', bopo: 'ㄌㄧˇ', radical: '衣', extra: 7, total: 12, words: '門裡、這裡、那裡', tip: '部首是「衣」部，相反詞是「外」。' },
        { char: '外', bopo: 'ㄨㄞˋ', radical: '夕', extra: 2, total: 5, words: '門外、外面', tip: '左邊是「夕」部，相反詞是「裡」。' },
        { char: '有', bopo: 'ㄧㄡˇ', radical: '月', extra: 2, total: 6, words: '有什麼、沒有', tip: '下面是「月」，部首也是「月」部。' },
        { char: '什', bopo: 'ㄕㄣˊ', radical: '人', extra: 2, total: 4, words: '什麼、為什麼', tip: '左邊「人」部，右邊「十」，共 4 畫。' },
        { char: '麼', bopo: '˙ㄇㄜ', radical: '麻', extra: 3, total: 14, words: '什麼、怎麼', tip: '寫字幫手：左下角要寫「豎折」。' },
        { char: '不', bopo: 'ㄅㄨˋ', radical: '一', extra: 3, total: 4, words: '不同、不是、不要', tip: '部首是「一」部，共 4 畫。' },
        { char: '同', bopo: 'ㄊㄨㄥˊ', radical: '口', extra: 3, total: 6, words: '不同、同學', tip: '部首是「口」部，共 6 畫。' },
        { char: '早', bopo: 'ㄗㄠˇ', radical: '日', extra: 2, total: 6, words: '早上、你早、早操', tip: '上面是「日」（太陽），相反詞是「晚」。' },
        { char: '晚', bopo: 'ㄨㄢˇ', radical: '日', extra: 7, total: 11, words: '晚上、晚安', tip: '左邊是「日」部，相反詞是「早」。' },
        { char: '王', bopo: 'ㄨㄤˊ', radical: '玉', extra: 0, total: 4, words: '王子、大王', tip: '「王」上面多一點就變成「主」！' },
        { char: '主', bopo: 'ㄓㄨˇ', radical: '丶', extra: 4, total: 5, words: '主人、公主', tip: '部首是「丶」部，比「王」多了一點。' },
        { char: '又', bopo: 'ㄧㄡˋ', radical: '又', extra: 0, total: 2, words: '又有、一朵又一朵', tip: '自己就是「又」部，只有 2 畫。' }
      ]
    },
    {
      id: 6,
      num: '第六課',
      title: '小路',
      emoji: '🌸',
      color: '#EC407A',
      text: [
        '長長的小路，開了小小的白花，也開了小小的紅花。',
        '走在小路上，我向小紅花說你早，也向小白花說你好。',
        '紅紅的小花，白白的小花，一朵又一朵，從這一頭開到那一頭，從那一頭開到這一頭。',
        '一朵朵小白花，一朵朵小紅花，陪我一起走在小路上。'
      ],
      chars: [
        { char: '路', bopo: 'ㄌㄨˋ', radical: '足', extra: 6, total: 13, words: '小路、走路、馬路', tip: '寫字幫手：右邊的「撇」和「捺」要接起來！' },
        { char: '長', bopo: 'ㄔㄤˊ', radical: '長', extra: 0, total: 8, words: '長長的小路、長大', tip: '多音字！長頸鹿讀「ㄔㄤˊ」，長大讀「ㄓㄤˇ」。' },
        { char: '白', bopo: 'ㄅㄞˊ', radical: '白', extra: 0, total: 5, words: '小白花、白雲、白白', tip: '自己就是「白」部，共 5 畫。' },
        { char: '花', bopo: 'ㄏㄨㄚ', radical: '艸', extra: 4, total: 8, words: '小紅花、小白花、開花', tip: '上面是「艸」部（草字頭），共 8 畫。' },
        { char: '紅', bopo: 'ㄏㄨㄥˊ', radical: '糸', extra: 3, total: 9, words: '小紅花、紅紅的', tip: '左邊是「糸」部，右邊是「工」。' },
        { char: '走', bopo: 'ㄗㄡˇ', radical: '走', extra: 0, total: 7, words: '走路、走一走', tip: '自己就是「走」部，共 7 畫。' },
        { char: '在', bopo: 'ㄗㄞˋ', radical: '土', extra: 3, total: 6, words: '在小路上、現在', tip: '裡面是「土」，部首也是「土」部。' },
        { char: '向', bopo: 'ㄒㄧㄤˋ', radical: '口', extra: 3, total: 6, words: '方向、向小花說你好', tip: '部首是「口」部，共 6 畫。' },
        { char: '說', bopo: 'ㄕㄨㄛ', radical: '言', extra: 7, total: 14, words: '說你好、說故事', tip: '左邊是「言」部，表示嘴巴說話。' },
        { char: '朵', bopo: 'ㄉㄨㄛˇ', radical: '木', extra: 2, total: 6, words: '一朵花、一朵白雲', tip: '量詞，用來數花朵或雲朵，下面是「木」。' },
        { char: '從', bopo: 'ㄘㄨㄥˊ', radical: '彳', extra: 8, total: 11, words: '從這一頭、從前', tip: '部首是「彳」部，總共 11 畫。' },
        { char: '頭', bopo: 'ㄊㄡˊ', radical: '頁', extra: 7, total: 16, words: '這一頭、那一頭、石頭', tip: '右邊是「頁」部，共 16 畫。' },
        { char: '那', bopo: 'ㄋㄚˋ', radical: '邑', extra: 4, total: 7, words: '那一頭、那裡、那個', tip: '右邊是「邑」部，指離自己比較遠的地方。' }
      ]
    }
  ];

  /**
   * 期末考題庫（每題皆標註課次 lesson、分類 cat、題目 q、選項 options、正確答案索引 answer、解析 exp）
   * 提示：
   * - bopoOptions: true 表示選項是純注音，會用直式注音大字顯示
   * - 題目中的 {{字}} 會不顯示注音，避免洩漏讀音題答案
   */
  const QUESTIONS = [
    // ==================== 第一課《拍拍手》 ====================
    {
      id: 'L1-01', lesson: 1, cat: 'zhuyin', bopoOptions: true,
      q: '「{{拍}}拍手」的「{{拍}}」，注音是什麼？',
      options: ['ㄆㄞ', 'ㄅㄞ', 'ㄆㄟ', 'ㄆㄠ'],
      answer: 0,
      exp: '「拍」的注音是 ㄆㄞ，例如：拍手、拍球。'
    },
    {
      id: 'L1-02', lesson: 1, cat: 'zhuyin', bopoOptions: true,
      q: '「{{左}}拍右拍」的「{{左}}」，注音是什麼？',
      options: ['ㄗㄨㄛˋ', 'ㄗㄨㄛˇ', 'ㄓㄨㄛˇ', 'ㄘㄨㄛˇ'],
      answer: 1,
      exp: '「左」的注音是 ㄗㄨㄛˇ（三聲），例如：左手、左邊。'
    },
    {
      id: 'L1-03', lesson: 1, cat: 'zhuyin',
      q: '哪一個國字的注音是「ㄧㄡˋ」？',
      options: ['{{左}}', '{{右}}', '{{手}}', '{{也}}'],
      answer: 1,
      exp: '「右」的注音是 ㄧㄡˋ，例如：右手、右邊。'
    },
    {
      id: 'L1-04', lesson: 1, cat: 'radical',
      q: '「左」和「右」裡面的部件不一樣，「左」裡面是哪一個字？',
      options: ['口', '工', '土', '日'],
      answer: 1,
      exp: '「左」裡面是「工」（工部），「右」裡面是「口」（口部）。'
    },
    {
      id: 'L1-05', lesson: 1, cat: 'radical',
      q: '「手」這個字是象形字，它原本像什麼的樣子？',
      options: ['高高的山峰', '張開的手指頭', '圓圓的太陽', '長長的樹木'],
      answer: 1,
      exp: '「手」是象形字，古時候的字形就像張開的手指頭喔！'
    },
    {
      id: 'L1-06', lesson: 1, cat: 'radical',
      q: '「也」這個字總共有幾畫？',
      options: ['2 畫', '3 畫', '4 畫', '5 畫'],
      answer: 1,
      exp: '「也」是乙部，總共有 3 畫。'
    },
    {
      id: 'L1-07', lesson: 1, cat: 'vocab',
      q: '下列哪一個詞語和「拍」字有關？',
      options: ['拍球', '拍山', '拍門', '拍路'],
      answer: 0,
      exp: '課本學過的「拍」字詞語有：拍手、拍打、拍照、球拍、拍球。'
    },
    {
      id: 'L1-08', lesson: 1, cat: 'vocab',
      q: '「上」和「下」是方位詞，那「左」的相反詞是什麼？',
      options: ['上', '下', '右', '手'],
      answer: 2,
      exp: '「左」的相反詞是「右」，「上」的相反詞是「下」。'
    },
    {
      id: 'L1-09', lesson: 1, cat: 'sentence',
      q: '哪一個句子是「誰 做什麼事」的句型？',
      options: ['妹妹溜滑梯。', '大個子好開心。', '小白花好美。', '小貓好可愛。'],
      answer: 0,
      exp: '「妹妹（誰）溜滑梯（做什麼事）」是第一課的句型！'
    },
    {
      id: 'L1-10', lesson: 1, cat: 'reading',
      q: '第一課《拍拍手》：「你拍手，他也拍，＿＿＿＿，拍拍拍。」空格要填什麼？',
      options: ['左拍右拍', '上拍下拍', '拍一拍', '手拉手'],
      answer: 1,
      exp: '課文是：「你拍手，他也拍，上拍下拍，拍拍拍。」'
    },
    {
      id: 'L1-11', lesson: 1, cat: 'reading',
      q: '聽老師說《三隻小羊和大野狼》的故事時，我們應該怎麼做？',
      options: ['一直講話', '安靜、專心聽', '到處跑一跑', '看著外面玩'],
      answer: 1,
      exp: '聽故事的時候要安靜、專心聽，才能聽懂故事內容！'
    },

    // ==================== 第二課《這是誰的》 ====================
    {
      id: 'L2-01', lesson: 2, cat: 'zhuyin', bopoOptions: true,
      q: '「這是{{誰}}的？」的「{{誰}}」，課本注音是什麼？',
      options: ['ㄕㄟˊ', 'ㄕㄨㄟˇ', 'ㄙㄟˊ', 'ㄕㄟˇ'],
      answer: 0,
      exp: '「誰」的注音是 ㄕㄟˊ，記得是捲舌音 ㄕ 喔！'
    },
    {
      id: 'L2-02', lesson: 2, cat: 'zhuyin', bopoOptions: true,
      q: '「分好{{了}}」的「{{了}}」，注音是什麼？',
      options: ['ㄌㄜˋ', '˙ㄌㄜ', 'ㄌㄧㄠˇ', 'ㄌㄜˊ'],
      answer: 1,
      exp: '「分好了」的「了」要讀輕聲 ˙ㄌㄜ。'
    },
    {
      id: 'L2-03', lesson: 2, cat: 'zhuyin',
      q: '哪一個國字的注音是「ㄓㄜˋ」？',
      options: ['{{是}}', '{{這}}', '{{分}}', '{{多}}'],
      answer: 1,
      exp: '「這」的注音是 ㄓㄜˋ，例如：這是我的。'
    },
    {
      id: 'L2-04', lesson: 2, cat: 'radical',
      q: '「拍」和「的」這兩個字，裡面都有哪一個相同的部件？',
      options: ['日', '白', '口', '言'],
      answer: 1,
      exp: '「拍」的右邊有「白」，「的」的左邊也有「白」！'
    },
    {
      id: 'L2-05', lesson: 2, cat: 'radical',
      q: '「這」和「誰」這兩個字，裡面都有哪一個相同的部件？',
      options: ['言', '白', '人', '日'],
      answer: 0,
      exp: '「這」裡面有「言」，「誰」左邊也有「言」喔！'
    },
    {
      id: 'L2-06', lesson: 2, cat: 'radical',
      q: '「多」這個字是由上下兩個什麼字組成的？',
      options: ['月', '夕', '日', '口'],
      answer: 1,
      exp: '「多」由上下兩個「夕」組成，寫的時候上下要對齊！'
    },
    {
      id: 'L2-07', lesson: 2, cat: 'vocab',
      q: '課本介紹了三個代表人物的詞語，是哪三個字？',
      options: ['上、下、左', '你、我、他', '大、小、多', '紅、白、青'],
      answer: 1,
      exp: '第二課學的人稱代詞是「你、我、他」。'
    },
    {
      id: 'L2-08', lesson: 2, cat: 'sentence',
      q: '「啊！這幅畫好美呀！」這裡的「啊！」表現出什麼語氣？',
      options: ['生氣', '讚嘆或驚訝', '想睡覺', '問問題'],
      answer: 1,
      exp: '「啊！」用來表達驚訝（啊！下大雨了）或讚嘆（啊！這幅畫好美呀）。'
    },
    {
      id: 'L2-09', lesson: 2, cat: 'sentence',
      q: '當東西離自己比較近時，要怎麼介紹？',
      options: ['這是我的鉛筆盒。', '那是我的鉛筆盒。', '誰是我的鉛筆盒。', '多是我的鉛筆盒。'],
      answer: 0,
      exp: '離自己較近要用「這」，例如：「這是我的鉛筆盒。」'
    },
    {
      id: 'L2-10', lesson: 2, cat: 'reading',
      q: '第二課《這是誰的》：「一二三，這是我的。四五六，這是你的。七八九，＿＿＿＿。」',
      options: ['這是誰的', '這是他的', '多了一個', '分好了'],
      answer: 1,
      exp: '課文是：「七八九，這是他的。」'
    },
    {
      id: 'L2-11', lesson: 2, cat: 'reading',
      q: '在第二課《這是誰的》裡，分完東西以後發生了什麼事？',
      options: ['少了一個', '多了一個', '不見了', '壞掉了'],
      answer: 1,
      exp: '課文說：「分好了，啊！多了一個，這是誰的？」'
    },

    // ==================== 第三課《秋千》 ====================
    {
      id: 'L3-01', lesson: 3, cat: 'zhuyin', bopoOptions: true,
      q: '「秋千，秋千，{{和}}我玩。」的「{{和}}」，課本注音是什麼？',
      options: ['ㄏㄜˊ', 'ㄏㄢˋ', 'ㄏㄨㄛˋ', 'ㄏㄢˇ'],
      answer: 1,
      exp: '這題最容易考！「和我玩」的「和」課本讀音是 ㄏㄢˋ 喔！'
    },
    {
      id: 'L3-02', lesson: 3, cat: 'zhuyin', bopoOptions: true,
      q: '「我的好{{朋}}友」的「{{朋}}」，注音是什麼？',
      options: ['ㄆㄥˊ', 'ㄅㄥˊ', 'ㄆㄥˇ', 'ㄆㄣˊ'],
      answer: 0,
      exp: '「朋」的注音是 ㄆㄥˊ（二聲），由兩個「月」組成。'
    },
    {
      id: 'L3-03', lesson: 3, cat: 'zhuyin',
      q: '「我{{們}}一起玩」的「{{們}}」讀輕聲「˙ㄇㄣ」，是哪一個字？',
      options: ['{{門}}', '{{們}}', '{{朋}}', '{{陪}}'],
      answer: 1,
      exp: '「我們」的「們」左邊是人部，注音是輕聲 ˙ㄇㄣ。'
    },
    {
      id: 'L3-04', lesson: 3, cat: 'radical',
      q: '把「禾」和「火」合在一起，會變成哪一個字？',
      options: ['海', '秋', '好', '朋'],
      answer: 1,
      exp: '左右合字魔法：禾 ＋ 火 ＝ 秋（秋天、秋千）。'
    },
    {
      id: 'L3-05', lesson: 3, cat: 'radical',
      q: '把「氵」和「每」合在一起，會變成哪一個字？',
      options: ['海', '河', '秋', '陪'],
      answer: 0,
      exp: '左右合字魔法：氵 ＋ 每 ＝ 海（大海、海水）。'
    },
    {
      id: 'L3-06', lesson: 3, cat: 'radical',
      q: '把「女」和「子」合在一起，會變成哪一個字？',
      options: ['朋', '秋', '好', '友'],
      answer: 2,
      exp: '左右合字魔法：女 ＋ 子 ＝ 好（好朋友、好久）。'
    },
    {
      id: 'L3-07', lesson: 3, cat: 'radical',
      q: '寫「起」這個字的時候，右邊的「巳」要注意什麼？',
      options: ['要封起來', '不能封起來', '要寫成口', '要多一點'],
      answer: 0,
      exp: '寫字幫手提醒：「起」右邊的「巳」要封起來喔！'
    },
    {
      id: 'L3-08', lesson: 3, cat: 'vocab',
      q: '下列哪一個詞語裡的「上」，是表示「動作」而不是「位置」？',
      options: ['樹上有星星', '沙發上有貓', '上樓梯', '桌子上有書'],
      answer: 2,
      exp: '「上車、下車、上樓梯」是動作；「樹上、沙發上」是位置。'
    },
    {
      id: 'L3-09', lesson: 3, cat: 'sentence',
      q: '「爸爸和我＿＿跑步。」空格裡最適合填哪一個詞語？',
      options: ['一起', '一個', '一朵', '一隻'],
      answer: 0,
      exp: '第三課句型「……一起……」：爸爸和我一起跑步。'
    },
    {
      id: 'L3-10', lesson: 3, cat: 'reading',
      q: '第三課《秋千》裡，秋千「上、上、上」陪我到哪裡？「下、下、下」陪我到哪裡？',
      options: ['上高山、到大海', '到學校、到公園', '上大樹、到小路', '上白雲、到草地'],
      answer: 0,
      exp: '課文：「上、上、上，陪我上高山。下、下、下，陪我到大海。」'
    },
    {
      id: 'L3-11', lesson: 3, cat: 'reading',
      q: '謎語詩：「你是風裡的小轉盤，風來了，你轉哪轉；風停了，你也停了。」猜猜這是什麼？',
      options: ['秋千', '風車', '小鳥', '雨傘'],
      answer: 1,
      exp: '這首短詩寫的就是〈風車〉！風吹來就會轉動，風停了就停下來。'
    },

    // ==================== 第四課《大個子，小個子》 ====================
    {
      id: 'L4-01', lesson: 4, cat: 'zhuyin', bopoOptions: true,
      q: '「一{{隻}}大青蛙」的「{{隻}}」，注音是什麼？',
      options: ['ㄓ', 'ㄗ', 'ㄓˊ', 'ㄓˇ'],
      answer: 0,
      exp: '「隻」的注音是 ㄓ（一聲，捲舌音）。'
    },
    {
      id: 'L4-02', lesson: 4, cat: 'zhuyin', bopoOptions: true,
      q: '「大個{{子}}，小個{{子}}」的「{{子}}」，注音是什麼？',
      options: ['ㄗˇ', '˙ㄗ', 'ㄓˇ', 'ㄗˋ'],
      answer: 1,
      exp: '「大個子、小個子」的「子」要讀輕聲 ˙ㄗ！'
    },
    {
      id: 'L4-03', lesson: 4, cat: 'zhuyin',
      q: '「大青{{蛙}}」的「{{蛙}}」，注音是「ㄨㄚ」，它的部首是什麼？',
      options: ['土部', '虫部', '口部', '手部'],
      answer: 1,
      exp: '「蛙」的左邊是「虫」部，總共 12 畫。'
    },
    {
      id: 'L4-04', lesson: 4, cat: 'radical',
      q: '「找」和「我」長得很像，它們的不同點是什麼？',
      options: ['「找」左右分開，「我」左右連在一起且多一撇', '「找」有口，「我」沒有口', '兩個字完全一樣', '「找」是言部'],
      answer: 0,
      exp: '「找」的扌和戈要分開；「我」的扌和戈連在一起，而且上面多一撇！'
    },
    {
      id: 'L4-05', lesson: 4, cat: 'radical',
      q: '寫「兩」這個字的時候，裡面有兩個什麼字？',
      options: ['人', '入', '大', '小'],
      answer: 1,
      exp: '寫字幫手提醒：「兩」的裡頭是兩個「入」，部首也是「入」部喔！'
    },
    {
      id: 'L4-06', lesson: 4, cat: 'vocab',
      q: '「一＿＿小蜜蜂、一＿＿蝴蝶」空格要填哪一個量詞？',
      options: ['隻', '朵', '個', '本'],
      answer: 0,
      exp: '小蜜蜂、蝴蝶、大青蛙都是小動物，量詞要用「隻」！'
    },
    {
      id: 'L4-07', lesson: 4, cat: 'vocab',
      q: '「一＿＿小紅花、一＿＿白雲」空格要填哪一個量詞？',
      options: ['隻', '個', '朵', '條'],
      answer: 2,
      exp: '小紅花和白雲的量詞都是「朵」：一朵小紅花、一朵白雲。'
    },
    {
      id: 'L4-08', lesson: 4, cat: 'vocab',
      q: '「一＿＿鉛筆盒、一＿＿蘋果」空格要填哪一個量詞？',
      options: ['隻', '朵', '個', '把'],
      answer: 2,
      exp: '課本量詞範例：一個小朋友、一個鉛筆盒、一個蘋果。'
    },
    {
      id: 'L4-09', lesson: 4, cat: 'sentence',
      q: '標點符號歌：「小湯圓，圓又圓，話一說完就出現。」這是哪一個標點符號？',
      options: ['逗號「，」', '句號「。」', '問號「？」', '驚嘆號「！」'],
      answer: 1,
      exp: '句號「。」圓圓的像小湯圓，句子說完了要加句號！'
    },
    {
      id: 'L4-10', lesson: 4, cat: 'sentence',
      q: '標點符號歌：「小蝌蚪，尾巴長，話沒說完來幫忙。」這是哪一個標點符號？',
      options: ['逗號「，」', '句號「。」', '頓號「、」', '驚嘆號「！」'],
      answer: 0,
      exp: '逗號「，」像有長尾巴的小蝌蚪，句子還沒說完時用來停頓！'
    },
    {
      id: 'L4-11', lesson: 4, cat: 'sentence',
      q: '哪一個句子是「誰 怎麼樣」（形容人或物）的句型？',
      options: ['蝴蝶真漂亮。', '弟弟拍手。', '姐姐寫功課。', '我們一起玩。'],
      answer: 0,
      exp: '「蝴蝶（誰）真漂亮（怎麼樣）」是用來形容事物的句型！'
    },
    {
      id: 'L4-12', lesson: 4, cat: 'reading',
      q: '第四課《大個子，小個子》中，小個子看到什麼？大個子找到什麼？',
      options: ['一隻大青蛙、三隻小青蛙', '三隻大青蛙、一隻小青蛙', '兩隻蝴蝶、一隻蜜蜂', '一朵紅花、三朵白花'],
      answer: 0,
      exp: '課文：「小個子看到一隻大青蛙，大個子找到三隻小青蛙。」'
    },
    {
      id: 'L4-13', lesson: 4, cat: 'reading',
      q: '自我介紹的時候，一開始先說什麼最有禮貌？',
      options: ['先說問候語「你好！」', '直接轉身走開', '什麼都不說', '先問別人幾歲'],
      answer: 0,
      exp: '自我介紹可以先說問候語「你好！」，再說名字和喜歡做的事，發音要清楚！'
    },

    // ==================== 第五課《比一比》 ====================
    {
      id: 'L5-01', lesson: 5, cat: 'zhuyin', bopoOptions: true,
      q: '「有{{什}}麼不同？」的「{{什}}」，注音是什麼？',
      options: ['ㄕㄣˊ', 'ㄕˊ', 'ㄙㄣˊ', 'ㄕㄥˊ'],
      answer: 0,
      exp: '「什麼」的「什」注音是 ㄕㄣˊ，「麼」讀輕聲 ˙ㄇㄜ。'
    },
    {
      id: 'L5-02', lesson: 5, cat: 'zhuyin', bopoOptions: true,
      q: '「{{門}}裡門外」的「{{門}}」，注音是什麼？',
      options: ['ㄇㄣˊ', 'ㄇㄥˊ', '˙ㄇㄣ', 'ㄇㄣˇ'],
      answer: 0,
      exp: '「門」的注音是 ㄇㄣˊ（二聲）；「我們」的「們」才是輕聲 ˙ㄇㄣ。'
    },
    {
      id: 'L5-03', lesson: 5, cat: 'zhuyin',
      q: '「門{{裡}}」的「{{裡}}」，它的部首是什麼？',
      options: ['土部', '衣部', '里部', '門部'],
      answer: 1,
      exp: '「裡」的左邊是「衣」部，總共 12 畫喔！'
    },
    {
      id: 'L5-04', lesson: 5, cat: 'radical',
      q: '「王」這個字上面多加「一點」，會變成哪一個字？',
      options: ['玉', '主', '千', '大'],
      answer: 1,
      exp: '加一筆變新字：王多了一點變成「主」（主人的主）！'
    },
    {
      id: 'L5-05', lesson: 5, cat: 'radical',
      q: '「十」這個字上面多加「一撇」，會變成哪一個字？',
      options: ['千', '土', '王', '子'],
      answer: 0,
      exp: '加一筆變新字：十多了一撇變成「千」（秋千的千）！'
    },
    {
      id: 'L5-06', lesson: 5, cat: 'radical',
      q: '「了」這個字多加「一橫」，會變成哪一個字？',
      options: ['大', '子', '又', '主'],
      answer: 1,
      exp: '加一筆變新字：了多了一橫變成「子」（王子的子）！'
    },
    {
      id: 'L5-07', lesson: 5, cat: 'radical',
      q: '「人」這個字多加「一橫」，會變成哪一個字？',
      options: ['大', '天', '入', '小'],
      answer: 0,
      exp: '加一筆變新字：人多了一橫變成「大」（大海的大）！'
    },
    {
      id: 'L5-08', lesson: 5, cat: 'vocab',
      q: '哪一組詞語是「相反詞」？',
      options: ['門裡 － 門外', '高山 － 大山', '朋友 － 好友', '青蛙 － 小蛙'],
      answer: 0,
      exp: '課本相反詞：門裡↔門外、早上↔晚上！'
    },
    {
      id: 'L5-09', lesson: 5, cat: 'vocab',
      q: '「早上」的相反詞是什麼？',
      options: ['中午', '晚上', '門外', '山上'],
      answer: 1,
      exp: '課文：「早上晚上，比一比，有什麼不同？」早上和晚上是相反詞。'
    },
    {
      id: 'L5-10', lesson: 5, cat: 'vocab',
      q: '照著「比 → 比一比」的樣子，哪一個詞語正確？',
      options: ['走一走', '花一花', '門一門', '王一王'],
      answer: 0,
      exp: '「X一X」是動作疊詞，例如：比一比、拍一拍、跑一跑、走一走、畫一畫！'
    },
    {
      id: 'L5-11', lesson: 5, cat: 'reading',
      q: '第五課《比一比》裡，哪兩個詞語的字順序相反，意思卻不同？',
      options: ['上山 － 山上', '拍拍 － 手手', '紅紅 － 白白', '小小 － 大大'],
      answer: 0,
      exp: '「上山」是往山上走的動作，「山上」是指山上的位置喔！'
    },
    {
      id: 'L5-12', lesson: 5, cat: 'reading',
      q: '在《小玉拿錯傘》的故事裡，兩把綠色雨傘的圖案有什麼不同？',
      options: ['一個是蘋果，一個是櫻桃', '一個是青蛙，一個是小貓', '一個是星星，一個是白雲', '一個是紅花，一個是白花'],
      answer: 0,
      exp: '兩把傘都是綠色的，但一把上面有蘋果圖案，一把是櫻桃圖案！'
    },

    // ==================== 第六課《小路》 ====================
    {
      id: 'L6-01', lesson: 6, cat: 'zhuyin', bopoOptions: true,
      q: '「{{長}}長的小路」的「{{長}}」，注音是什麼？',
      options: ['ㄔㄤˊ', 'ㄓㄤˇ', 'ㄔㄤˇ', 'ㄓㄤˊ'],
      answer: 0,
      exp: '多音字「長」：表示長短（長長的小路、長頸鹿）讀 ㄔㄤˊ！'
    },
    {
      id: 'L6-02', lesson: 6, cat: 'zhuyin', bopoOptions: true,
      q: '「小樹快快{{長}}大」的「{{長}}」，注音是什麼？',
      options: ['ㄔㄤˊ', 'ㄓㄤˇ', 'ㄔㄤˋ', 'ㄓㄤˋ'],
      answer: 1,
      exp: '多音字「長」：表示生長、長大時讀 ㄓㄤˇ！'
    },
    {
      id: 'L6-03', lesson: 6, cat: 'zhuyin',
      q: '哪一個詞語裡的「{{長}}」，讀音和「長大」一樣都是「ㄓㄤˇ」？',
      options: ['生長', '長頸鹿', '長短', '長長的小路'],
      answer: 0,
      exp: '「長大、生長」的「長」都讀 ㄓㄤˇ；其餘三個都讀 ㄔㄤˊ！'
    },
    {
      id: 'L6-04', lesson: 6, cat: 'zhuyin', bopoOptions: true,
      q: '「{{從}}這一頭開到那一頭」的「{{從}}」，注音是什麼？',
      options: ['ㄘㄨㄥˊ', 'ㄔㄨㄥˊ', 'ㄗㄨㄥˊ', 'ㄘㄨㄥˇ'],
      answer: 0,
      exp: '「從」的注音是 ㄘㄨㄥˊ，不是捲舌音喔！'
    },
    {
      id: 'L6-05', lesson: 6, cat: 'radical',
      q: '「花」這個字的部首是什麼？',
      options: ['木部', '艸部', '人部', '白部'],
      answer: 1,
      exp: '「花」上面是草字頭，部首是「艸」部，共 8 畫。'
    },
    {
      id: 'L6-06', lesson: 6, cat: 'radical',
      q: '「路」這個字的部首是什麼？',
      options: ['口部', '足部', '走部', '土部'],
      answer: 1,
      exp: '「路」的左邊是「足」部（走路要用腳），總共 13 畫。'
    },
    {
      id: 'L6-07', lesson: 6, cat: 'vocab',
      q: '照著「紅紅的小花」的樣子，哪一個詞語最適合形容「大海」？',
      options: ['藍藍的大海', '紅紅的大海', '短短的大海', '小小的門'],
      answer: 0,
      exp: '課本疊字形容詞：紅紅的小花、藍藍的大海、長長的小路、高高的大樹。'
    },
    {
      id: 'L6-08', lesson: 6, cat: 'vocab',
      q: '「一朵又一朵的小花」表示小花的數量怎麼樣？',
      options: ['只有一朵', '數量很多', '全部不見了', '顏色很暗'],
      answer: 1,
      exp: '「一X又一X」表示數量很多，例如：一朵又一朵、一隻又一隻、一個又一個。'
    },
    {
      id: 'L6-09', lesson: 6, cat: 'sentence',
      q: '要把「爸爸想喝茶。」和「媽媽想喝茶。」合併成一句話，用哪一個字最好？',
      options: ['爸爸想喝茶，媽媽也想喝茶。', '爸爸想喝茶，媽媽不喝茶。', '爸爸想喝茶，媽媽誰喝茶。', '爸爸想喝茶，媽媽這喝茶。'],
      answer: 0,
      exp: '第六課句型：用「……也……」可以把兩個人做相同的事合併成一句話！'
    },
    {
      id: 'L6-10', lesson: 6, cat: 'sentence',
      q: '「我向小紅花說你早，＿＿向小白花說你好。」空格要填哪一個字？',
      options: ['也', '不', '誰', '那'],
      answer: 0,
      exp: '同一個人做兩件事，也可以用「……也……」連接起來喔！'
    },
    {
      id: 'L6-11', lesson: 6, cat: 'reading',
      q: '短詩〈小貓晒太陽〉裡，小貓為什麼要晒太陽？',
      options: ['收集冬天的陽光', '想要去游泳', '想要找青蛙', '因為夏天太熱'],
      answer: 0,
      exp: '詩裡說小貓在陽臺上晒太陽，是為了收集冬天的陽光！'
    },
    {
      id: 'L6-12', lesson: 6, cat: 'reading',
      q: '在〈小貓晒太陽〉裡，小貓把自己捲起來像什麼？',
      options: ['小小的毛線球', '大大的鉛筆盒', '長長的小路', '圓圓的湯圓'],
      answer: 0,
      exp: '詩裡寫：「牠喜歡把自己捲成一個小小的毛線球」。'
    },
    {
      id: 'L6-13', lesson: 6, cat: 'reading',
      q: '第六課《小路》中，小路上開了哪兩種顏色的小花？',
      options: ['白花和紅花', '黃花和藍花', '青花和黑花', '大花和秋花'],
      answer: 0,
      exp: '課文：「長長的小路，開了小小的白花，也開了小小的紅花。」'
    }
  ];

  global.CurriculumData = {
    AVATARS,
    CATEGORIES,
    LESSONS,
    QUESTIONS
  };
})(window);
