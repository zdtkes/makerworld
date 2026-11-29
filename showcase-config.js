/**
 * 科技創客探險基地 — Google Drive / Google 相簿 成果展示設定檔
 * =====================================================================
 * 【老師設定說明】
 * 只要將下方各區塊的空字串 "" 替換為您的 Google Drive 資料夾連結、
 * Google Drive 資料夾 ID（可內嵌預覽），或 Google 相簿共用連結，
 * 網頁就會自動顯示對應的成果展示按鈕與內嵌預覽！
 *
 * 1. Google Drive 資料夾連結 (driveFolderUrl)：
 *    在 Google Drive 對資料夾按右鍵 →「共用」→ 設為「知道連結的任何人皆可檢視」→ 複製連結。
 *    範例： "https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOpQrStUvWxYz"
 *
 * 2. Google Drive 內嵌資料夾 ID (driveEmbedId)：
 *    就是上面網址最後面那串英文數字！填入後，網頁會直接顯示資料夾內的檔案/照片格線預覽。
 *    範例： "1AbCdEfGhIjKlMnOpQrStUvWxYz"
 *
 * 3. Google 相簿共用連結 (photosAlbumUrl)：
 *    在 Google 相簿建立相簿 → 點「分享」→「建立連結」→ 複製短網址貼上即可。
 *    範例： "https://photos.app.goo.gl/xxxxxxxxxxxx"
 */

window.SHOWCASE_CONFIG = {
  // 首頁：總成果展示設定
  overall: {
    title: "📸 科技創課綜合成果展示",
    description: "彙整 4–6 年級學生在運算思維、積木程式、創客教室與無人機足球的精彩學習紀錄。",
    driveFolderUrl: "",
    driveEmbedId: "",
    photosAlbumUrl: "",
    photosTitle: "前往 Google 相簿觀看活動花絮"
  },

  // 課程一：運算思維 (ct.html)
  ct: {
    title: "📸 運算思維學習成果",
    description: "預留放置 Bebras 挑戰紀錄、邏輯解謎學習單與課堂思考筆記。",
    driveFolderUrl: "",
    driveEmbedId: "",
    photosAlbumUrl: "",
    photosTitle: "運算思維課堂 Google 相簿"
  },

  // 課程二：積木程式 (coding.html)
  coding: {
    title: "📸 積木程式作品成果",
    description: "預留放置 Scratch 動畫遊戲專案、QUNO 軟硬體作品影片與廣達游智盃參賽紀錄。",
    driveFolderUrl: "",
    driveEmbedId: "",
    photosAlbumUrl: "",
    photosTitle: "積木程式作品 Google 相簿"
  },

  // 課程三：創客教室 (maker.html)
  maker: {
    title: "📸 創客教室實作成果",
    description: "預留放置 xTool M2 雷雕木牌、A2LC 3D 列印模型、熱轉印文創與徽章作品照片。",
    driveFolderUrl: "",
    driveEmbedId: "",
    photosAlbumUrl: "",
    photosTitle: "創客教室作品 Google 相簿"
  },

  // 課程四：無人機足球 (drone.html)
  drone: {
    title: "📸 無人機足球訓練成果",
    description: "預留放置 S3 無人機竹球飛行練習、虛擬模擬器競賽與班級對戰剪影。",
    driveFolderUrl: "",
    driveEmbedId: "",
    photosAlbumUrl: "",
    photosTitle: "無人機足球 Google 相簿"
  }
};
