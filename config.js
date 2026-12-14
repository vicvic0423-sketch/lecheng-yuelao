/**
 * ============================================================================
 * 網站基本設定檔（想改名稱、副標題、擲筊次數，直接改這裡就好！）
 * ============================================================================
 */
window.SITE_CONFIG = {
  // 網站／靈籤閣名稱
  templeName: '月老靈籤閣',

  // 副標題（只限定感情問事）
  subtitle: '紅線牽緣・感情專屬線上求籤',

  // 印章上的 4 個字（顯示在網站頂部與下載的 PNG 圖卡上）
  sealText: '姻緣靈籤',

  // 靈籤紙上的宮廟抬頭與宮址（與原版樂成宮月老靈籤一致）
  slipTempleTitle: '台 中 樂 成 宮',
  slipTempleSubtitle: '月 老 尊 神 靈 籤',
  slipAddress: '宮址：台中市東區旱溪街48號（旱溪媽祖廟）',

  // 籤詩資料檔路徑（部署到網站時會自動讀取同資料夾的 fortunes.csv）
  csvPath: './fortunes.csv',

  // 「呼請月老星君」首頁的背景照片路徑
  // 把你自己的照片放到 love-fortune-web 資料夾並命名為 yuelao-bg.jpg（若是 png/webp 改這裡檔名即可）
  prayBgImage: './yuelao-bg.jpg',

  // 「呼請月老星君」首頁的默念引導文字
  prayLeadText: '請先在心裡默念',
  prayLines: [
    '我是某某某',
    '呼請樂成宮 月老星君',
    '我現在要跟您線上求籤',
    '我想問（例如說正緣、桃花運等！）',
  ],

  // 背景音樂設定：
  // 已綁定資料夾裡的 bgm.mp3（播完會自動無縫循環播放）；若留空則會自動改用內建古風合成配樂
  bgmEnabledByDefault: true,
  bgmAudioFile: './bgm.mp3',
  // 背景音樂柔和上限音量
  bgmVolume: 0.22,
  // 剛進頁時音樂慢慢浮現淡入的秒數（預設 6 秒緩緩變大聲至柔和上限）
  bgmFadeInSeconds: 6,

  // 抽籤／搖籤筒與擲筊音效音量（0.05 ~ 1.0，預設 0.16 輕柔自然）
  sfxVolume: 0.16,
  // 搖籤筒音效檔（預設使用同資料夾的 ./sfx-shake.m4a；若你有自己錄的檔案直接改檔名即可）
  shakeSfxFile: './sfx-shake.m4a',
  castSfxFile: './sfx-cast.m4a',
  chimeSfxFile: './sfx-chime.m4a',

  // 限定需要連續擲出 3 個「聖筊」才揭曉籤詩（傳統廟宇三聖筊儀式）
  requiredSheng: 3,

  // 預設隱藏頁尾「籤詩庫預覽」按鈕，避免訪客繞過三聖筊偷看籤詩；
  // 站長想自己檢查 CSV 排版時，只要在網址後方加上 ?preview=1 即可開啟！
  showAdminTools: false,

  // 頁尾版權／備註文字
  footerNote: '心誠則靈・虔誠默念祈求良緣指引',
};
