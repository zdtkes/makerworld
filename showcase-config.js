/**
 * 科技創客探險基地 — 成果展示與相簿設定檔
 * =====================================================================
 * 僅於首頁下方顯示綜合成果與 Google 相簿清單。
 * 新增相簿時，只要在 overall.photosAlbums 陣列中加入一筆物件即可：
 *   {
 *     title: "相簿名稱",
 *     url: "https://photos.app.goo.gl/xxxxxxxxxxxx",
 *     thumbnail: "assets/albums/your-cover.jpg" // 可選：本地縮圖或圖片網址
 *   }
 */

window.SHOWCASE_CONFIG = {
  overall: {
    title: "📸 科技創課綜合成果展示",
    description: "彙整 4–6 年級學生在運算思維、積木程式、創客教室與無人機足球的精彩學習紀錄。",
    driveFolderUrl: "https://drive.google.com/drive/folders/1FQ267yAxNMpQIUtWGzPEmLdv-T9glocq?usp=sharing",
    driveEmbedId: "1FQ267yAxNMpQIUtWGzPEmLdv-T9glocq",
    photosAlbums: [
      {
        title: "scratch 課程",
        url: "https://photos.app.goo.gl/t8v4WYUHQhCTFQba9",
        thumbnail: "assets/albums/album-1.jpg"
      },
      {
        title: "scratch 課程 結合國際教育",
        url: "https://photos.app.goo.gl/hZqmvsnFnGoYiK8U9",
        thumbnail: "assets/albums/album-2.jpg"
      },
      {
        title: "pagamo 慈濟盃校園賽",
        url: "https://photos.app.goo.gl/dVR8KXMqLeY1Ng1N8",
        thumbnail: "assets/albums/album-3.jpg"
      }
    ]
  }
};
