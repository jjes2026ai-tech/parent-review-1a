/**
 * 國小親子互動複習入口網・課程目錄設定檔（零資料庫純靜態版）
 *
 * 未來要新增其他年級、學期或單元給家長時：
 * 1. 將新課程資料夾（例如 math-1b/ 或 mandarin-1b/）上傳到 GitHub 專案根目錄。
 * 2. 在下方 grades / semesters 取消註解，並在 courses 陣列中新增一筆課程設定即可！
 */
window.PARENT_PORTAL_CATALOG = {
  siteTitle: '國小親子互動複習入口網',
  siteSubtitle: '打開網址就能練習！免登入、零資料庫，平板與手機都能玩',

  grades: [
    { id: 1, label: '一年級' }
    // 未來開放二年級時取消下方註解：
    // { id: 2, label: '二年級' }
  ],

  semesters: [
    { id: 'a', label: '上學期' }
    // 未來開放下學期時取消下方註解：
    // { id: 'b', label: '下學期' }
  ],

  subjects: [
    { id: 'mandarin', label: '國語', icon: '📖' },
    { id: 'math', label: '數學', icon: '🔢' }
  ],

  courses: [
    {
      id: 'mandarin-1a',
      grade: 1,
      semester: 'a',
      subject: 'mandarin',
      badge: '📖 一年級上學期・國語',
      icon: '📚',
      title: '一上國語期末大挑戰',
      subtitle: '第 1～6 課完整複習（支援注音開關＋語音唸題）',
      description: '包含生字、注音、部首、語詞、形近字與課文理解。內建六課闖關地圖、生字翻面閃卡、本機家庭英雄排行榜，以及可列印的 Word／PDF 複習學習單。',
      features: ['🏆 積分競賽', '🗺️ 六課闖關', '🃏 生字閃卡', '🔊 語音朗讀'],
      primaryLink: { label: '🚀 開始國語互動複習', href: './mandarin-1a/' },
      secondaryLinks: [
        { label: '🃏 直接練生字閃卡', href: './mandarin-1a/?view=flashcards', style: 'soft' },
        { label: '📄 列印國語學習單', href: './mandarin-1a/worksheet.html', style: 'soft' }
      ],
      localStorageKeys: ['g1_mandarin_stars_v1', 'g1_mandarin_leaderboard_v1']
    },
    {
      id: 'math-1a',
      grade: 1,
      semester: 'a',
      subject: 'math',
      badge: '🔢 一年級上學期・數學',
      icon: '🚀',
      title: '一上數學闖關＆速算閃卡',
      subtitle: '第 6～9 單元互動闖關＋10以內加減速算閃卡',
      description: '涵蓋「30以內的數、10以內加減法、幾點鐘」視覺化平板闖關，並內建單機「10以內加減速算閃卡」（支援 60 秒爆氣球衝刺與親子翻牌自測），還可一鍵產出紙本學習單！',
      features: ['🏝️ 30以內的數', '➕➖ 10以內加減', '⏰ 幾點鐘', '⚡ 單機速算閃卡'],
      primaryLink: { label: '🚀 開始數學闖關大冒險', href: './math-1a/adventure.html' },
      secondaryLinks: [
        { label: '⚡ 10以內加減閃卡', href: './math-1a/flashcards.html', style: 'flash' },
        { label: '📄 列印數學學習單', href: './math-1a/worksheet.html', style: 'soft' }
      ],
      localStorageKeys: ['math1a_ipad_progress', 'math1a_flashcard_records_v1']
    }
  ]
};
