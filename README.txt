MOOD HOUSE｜深夜心情療癒所
================================

如何使用
1. 解壓縮 Mood-House.zip。 
2. 使用 VS Code 開啟 Mood-House 資料夾。
3. 建議安裝 VS Code 的 Live Server 擴充功能。
4. 在 index.html 按右鍵，選擇「Open with Live Server」。

資料夾
- index.html：網站內容與頁面結構
- css/style.css：版面、色彩、明體字與動畫
- js/script.js：心情選擇、播放器、語錄、日記互動
- images/hero-sky.jpg：你提供的首頁星空背景
- music/：放置你已取得授權的 MP3 音檔

加入音樂
請將三首 MP3 放進 music 資料夾，並命名為：
- track-01.mp3
- track-02.mp3
- track-03.mp3

播放器已預先設定這三個檔名。專案沒有附帶商業歌曲或未確認授權的音檔。
若下載的音樂檔案名稱不同，請到 js/script.js 的 tracks 陣列修改 file 欄位。

字體
網站使用 Google Fonts 的 Noto Serif TC（思源宋體）與 Cormorant Garamond。
若瀏覽器無法連網，會改用系統明體字型。

心情日記
日記使用瀏覽器 localStorage 儲存，只會留在目前裝置與瀏覽器，不會上傳到伺服器。
清除瀏覽器網站資料可能會刪除日記，請勿輸入高度敏感或需要保密的內容。

注意
- 首頁背景已放入 images/hero-sky.jpg。
- 請保留 images、css、js、music 資料夾的相對位置。
- 若要公開上線，請先確認圖片、字體與音樂的使用授權。
