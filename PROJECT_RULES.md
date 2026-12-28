# 澤思咖啡（ZESI Coffee Roasters）官方網站｜專案說明書

> 給 AI 的使用方式：每次開新對話，先閱讀本檔案全文，再依「本次任務」工作。
> 本檔案是唯一的規格依據，與本檔案衝突的舊對話內容一律以本檔案為準。

---

## 1. 基本資訊

- 專案名稱：澤思咖啡（ZESI Coffee Roasters）官方多媒體形象與產品導覽網站建置
- 性質：學校期末專題（多媒體網頁設計課），一人製作，使用 VS Code 搭配 AI 寫程式
- 製作者程式基礎：不會寫程式，需要完整可直接貼上的程式碼，並附上簡短的測試方式
- 品牌名稱：ZESI Coffee Roasters（英文）／澤思咖啡（中文）
- 名稱由來：ZESI 取自「澤思」的拼音（Zésī），讀音近似 zest（熱忱、鮮明風味）；「澤」為潤澤、恩澤大地，「思」為職人用心思考
- 標語：Roasted with passion, shared with warmth.（以熱忱烘焙，以溫暖分享。）
- 設計理念：以一杯咖啡的溫度，說出品牌的故事
- 聲明（放在每頁頁尾）：本網站為學校課程專題之虛構品牌，與現實中任何同名企業無關。
- 網站類型：靜態網站，發布於 GitHub Pages（公開倉庫 `zesi-coffee`）
- 網址格式：https://（GitHub 帳號）.github.io/zesi-coffee/

## 2. 技術規則

- 技術：純 HTML5、CSS3、JavaScript（ES6）
- 動畫：GSAP + ScrollTrigger，以 CDN 引入
- 字體：Google Fonts（Noto Serif TC、Noto Sans TC、Montserrat）
- 禁止：後端程式、Vue/React 等框架、npm 建置工具、需要伺服器的功能
- 商店與會員：只做「展示版」，不收款、不串接金流、不儲存真實個資；結帳後顯示「此為專題展示，不會實際扣款」
- 資料（商品、門市、消息）：直接寫在 HTML 或 `js/data.js` 的 JavaScript 陣列中
- 地圖：使用 Google Maps 內嵌 iframe 或靜態示意圖，不使用需要金鑰的 API
- 所有頁面共用 `css/style.css` 與 `js/main.js`，不要在各頁另寫重複的樣式
- 一律使用 CSS 變數，不要在樣式中直接寫死色碼
- 程式碼註解使用繁體中文，簡短說明區塊用途

## 3. 檔案與命名規則（GitHub Pages 區分大小寫）

- 檔名與資料夾：英文小寫、用連字號、不可有空格與中文
- 路徑：一律使用相對路徑（例如 `images/hero.jpg`），不要以 `/` 開頭
- 單一檔案不超過 100MB；圖片使用 WebP 或壓縮後的 JPG；影片 10MB 以內，手機版以靜態圖替代
- 首頁必須是根目錄的 `index.html`

```
zesi-coffee/
├─ index.html          首頁
├─ about.html          關於澤思
├─ products.html       產品導覽（含咖啡豆介紹與篩選）
├─ shop.html           線上商店（展示版）
├─ checkout.html       結帳（展示版）
├─ order.html          訂單查詢（展示版）
├─ stores.html         門市據點
├─ news.html           最新消息
├─ member.html         會員專區（展示版）
├─ contact.html        聯絡我們（含 FAQ）
├─ PROJECT_RULES.md    本說明書
├─ css/style.css       全站共用樣式
├─ js/main.js          全站共用互動與動畫
├─ js/data.js          商品、門市、消息資料（需要時才建立）
├─ js/cart.js          購物車與訂單的共用計算
├─ images/             圖片素材
└─ videos/             影片素材
```

## 4. 視覺與品牌規範

### 風格
- 主題：溫暖療癒的極簡質感，結合少量工業風材質元素與手繪插畫的人味
- 版面：大面積留白、全幅大圖、高質感攝影；圓角與細線條，避免過度裝飾
- 手繪插畫用於：產地地圖、烘焙度示意、品牌故事章節

### 色彩（以 CSS 變數定義在 `:root`）

| 變數名稱 | 色彩 | HEX | RGB | 用途 |
|---|---|---|---|---|
| `--color-earth` | 炭黑 | #222222 | 34, 34, 34 | 標題、選單列背景 |
| `--color-cream` | 米白 | #F4EEE5 | 244, 238, 229 | 主要背景、深色底上的文字 |
| `--color-roast` | 墨黑 | #222222 | 34, 34, 34 | 內文、選單列背景 |
| `--color-forest` | 炭黑 | #222222 | 34, 34, 34 | 按鈕、標籤、連結 |
| `--color-caramel` | 焦糖金 | #C8893B | 200, 137, 59 | 促銷標示、選單底線與連結點綴、LOGO 的 Z 字點綴 |

- `--color-olive`（橄欖綠 #666D57）：只用於頂端公告條
- 配色參考 Verve Coffee 網站：以炭黑與米白為主，焦糖金只做少量點綴（變數名稱沿用舊名）
- 文字與背景對比度須符合 WCAG 2.1 AA（一般文字至少 4.5:1）

### 字體
- 標題：Noto Serif TC SemiBold
- 內文與介面：Noto Sans TC Regular
- 英文與數字：Montserrat
- 內文 16px、行高 1.7；手機版內文不小於 16px

### LOGO
- 使用圖檔：`images/logo-dark.png`（淺色底）、`images/logo-light.png`（深色底），內容為粗襯線「ZESI」、小字「COFFEE ROASTERS」與中文「澤思咖啡」（中文字體包含在圖檔內，不另外用文字排版），單色
- 中文輔助標示：「澤思咖啡」，思源黑體 Medium，放在圖檔下方
- 抬頭要精簡：右上角三個圖示（搜尋、會員、購物車），LOGO 列與選單列一起固定在頂端
- 導覽列的 LOGO 置中，是導覽列中最大的元素
- LOGO 周圍保留安全留白

## 5. 全站共用規範

- 導覽列：固定在頂端；左側 LOGO，右側主選單；手機版收合為漢堡選單
- 主選單順序：首頁 / 關於澤思 / 產品導覽 / 線上商店 / 門市據點 / 最新消息 / 會員專區 / 聯絡我們
- 桌機版游標移到「線上商店」會展開大選單（.has-mega、.mega：左側分類、右側三張圖片卡）；手機版點擊直接進入商店
- 目前所在頁面的選單項目要有明顯標示（例如焦糖金底線）
- 導覽列與頁尾：所有頁面的結構必須完全一致，修改時要同步更新全部頁面
- 頁尾：暖米色底（米白加少量焦糖金）、深色字、深色 LOGO（參考 Verve，使用者不要黑底）；LOGO、主選單連結、聯絡資訊（虛構）、社群連結（Instagram、Facebook、LINE，連結可用 `#`）、虛構品牌聲明
- 響應式斷點：手機 320–767px、平板 768–1279px、桌機 1280px 以上，採手機優先寫法
- 無障礙：圖片要有 alt；按鈕與連結可用鍵盤操作；焦點樣式清楚；語意化標籤（header、nav、main、section、footer）；`<html lang="zh-Hant">`
- 按鈕（.btn）：全站統一，平常不是黑色（透明底、黑框、黑字；深色照片上用米白底），游標移上去才變成黑底白字（使用者決定），不要再用焦糖金
- 動態：視差滾動、滾動觸發動畫、滑鼠懸停動畫只用在強化敘事；必須支援 `prefers-reduced-motion`，偏好減少動態的使用者看到的是靜態版本
- 效能：圖片加 `loading="lazy"`（首屏大圖除外）；影片背景要有 `poster` 靜態圖，手機版改用圖片
- 語系：本期只做繁體中文；英文切換按鈕若需要，只放在介面上作為展示，不實作整站翻譯

- 頂端公告條為跑馬燈（.top-bar、.marquee）：「滿 2000 元免運費」「農曆年前訂購買9包送1包」；可暫停，偏好減少動態時靜止

## 6. 各頁內容規劃

**index.html 首頁**
全幅主視覺（影片背景＋標語）→ 品牌精神摘要（三個關鍵字：職人、在地、永續）→ 精選產品輪播卡片 → 最新消息摘要卡片 → 門市與會員入口 → 頁尾

**about.html 關於澤思**
品牌故事（手繪插畫與時間軸）→ 職人精神與品質堅持 → 永續發展與在地風味 → 回到產品的導引按鈕

**products.html 產品導覽**
篩選面板（和線上商店同一種樣式與操作：篩選按鈕、搜尋框、可複選的勾選項目與數量、排序；使用者決定；項目為烘焙度、類型、產地、風味、推薦；人氣與新品的編號在 js/data.js 的 POPULAR、NEW_ITEMS，兩頁共用）→ 咖啡豆明細表（分配方豆、單品豆兩區，每款固定一行：人氣／新品（第一行，緊鄰名稱）、名稱、產地、烘焙度、風味、口感、價格；沖煮方式寫在下方烘焙度區；不放包裝袋圖，避免和線上商店重複，使用者決定；點名稱到商店該款 shop.html?q=品名）→ 烘焙度與風味輪示意 → 掛耳包與即飲系列 → 禮盒專區

**shop.html 線上商店（展示版）**
商品分類與篩選 → 商品卡片（名稱、價格、加入購物車）→ 購物車（可增減數量、顯示小計）→ 結帳頁（假表單，送出後顯示展示聲明）→ 訂單查詢（展示畫面）

**stores.html 門市據點**
縣市切換 → 門市列表（左：環境圖片輪播，右：名稱、地址、營業時間、電話，均為虛構）→ 按「地圖」看該店的地圖與標記

**news.html 最新消息**
分類標籤（活動公告、新品上市、媒體報導）→ 消息卡片列表 → 點擊展開或進入內頁

**member.html 會員專區（展示版）**
登入與註冊表單（僅畫面展示，不儲存資料）→ 會員中心畫面（訂單紀錄與點數，皆為示意資料）

**contact.html 聯絡我們**
線上表單（前端驗證即可，送出後顯示感謝訊息）→ 企業採購與商務洽談說明 → FAQ 摺疊問答

## 7. 資料與素材約定

- 品牌、店名、地址、電話、價格、會員資料皆為虛構，不使用真實個資
- 圖片來源：Unsplash、Pexels 等免費商用素材；每張使用的圖片須記錄來源（供報告附註）
- 圖片檔名清單（有新素材時請更新）：

| 檔名 | 用途 |
|---|---|
| images/logo-dark.png、images/logo-light.png | LOGO（自行重製的圖） |
| images/hero-wide.webp | 首頁主視覺電腦版（手機、平板用 hero-natural.webp；hero.jpg 提亮並向右加寬，右側用同一張照片的咖啡豆補滿，2350×934）；.hero-home。使用者選定：職人烘豆照片、自然色、滿版、鏟子不要太大有壓迫感；不要染色、霧感、左右切割、大片全黑 |
| images/hero.jpg | 關於澤思配圖 |
| images/story.jpg | 首頁品牌精神配圖 |
| images/roasting.jpg | 首頁門市與會員入口（.entry-wide，一張照片橫跨左右兩格，使用者選定） |
| images/about-hero.webp | 關於澤思頁首（roasting.jpg 拉遠、兩側霧化融入咖啡色） |
| images/about-cup.webp | 關於澤思品牌故事配圖（使用者提供的咖啡杯照片，保留原背景、四周霧化，使用者覺得去背版太假；取代插畫 about-story.svg） |
| images/member.webp | 會員專區頁首大圖（戶外木桌上的黑咖啡，向左加寬，使用者選定；手沖濾杯照片只留在選單「單品豆」） |
| images/guide-hero.webp | 產品導覽頁首大圖（story2-warm.jpg 向左加寬，讓咖啡豆和手小一點） |
| images/news-hero.webp | 最新消息頁首大圖（黑咖啡與咖啡豆，使用者選定；背景改為由右到左、淺米色到暖咖啡色的漸層；不用牛奶咖啡，原手沖壺照片因和同學重複已換掉） |
| images/news-cupping.webp | 最新消息「四款淺焙單品豆新上架」（杯測照片，使用者選定，取代包裝袋圖） |
| images/store-hero.webp | 門市據點頁首大圖（與台南店店內同一張照片，裁成橫幅） |
| images/store-gangshan.webp、store-tainan.webp、store-pingtung.webp | 門市外觀照片 |
| images/store-gangshan-inside.webp、store-tainan-inside.webp、store-pingtung-inside.webp | 門市店內照片 |
| images/menu-blend.webp、images/menu-single.webp | 下拉選單「配方豆」「單品豆」圖（咖啡豆與白色杯子、手沖濾杯，來源見 credits.md；使用者要求不用咖啡袋圖、不放生豆，並調亮以配合彩色包裝袋） |
| images/menu-popular.webp | 下拉選單「人氣咖啡豆」圖（menu-beans.jpg 調亮版） |
| images/contact-hero.webp | 聯絡我們頁首大圖（木桌上的信紙、筆與拿鐵，使用者選定） |
| images/menu-beans.jpg | menu-popular.webp 的原圖 |
| （待補，例如 videos/hero.mp4） | 首頁影片背景 |

- 圖片尚未準備好時，AI 請使用明確標示的佔位圖路徑（例如 `images/placeholder.jpg`），並告訴我需要補哪些圖

## 8. 與 AI 的工作規則

1. 一次只做一件事（一頁，或一個共用元件）
2. 提供可直接貼上的完整檔案內容，並明確標示檔名與放置位置，不要只給片段
3. 不要擅自修改導覽列、頁尾、色彩變數與已完成頁面；若需要修改共用內容，先說明並列出所有受影響的檔案
4. 沿用既有的 class 命名與結構（見第 10 節「已做決定」）
5. 完成後附上「如何測試」：在 VS Code 以 Live Server 開啟哪個檔案、要檢查哪些項目（含手機寬度）
6. 遇到規格不清楚時，先問一個簡短的問題，不要自行發明新規則
7. 說明請用簡單的繁體中文，避免不必要的專業術語

## 9. 進度紀錄（每完成一項就更新）

- [ ] 在 GitHub 建立公開倉庫 `zesi-coffee` 並確認 GitHub Pages 網址可開啟
- [ ] css/style.css（色彩變數、字體、按鈕、卡片、版面工具）
- [ ] 共用導覽列與頁尾（含 js/main.js 的漢堡選單）
- [ ] index.html 首頁
- [x] about.html 關於澤思
- [x] products.html 產品導覽
- [x] shop.html 線上商店（展示版）
- [x] checkout.html 結帳、order.html 訂單查詢（展示版）
- [x] stores.html 門市據點
- [x] news.html 最新消息
- [x] member.html 會員專區（展示版）
- [x] contact.html 聯絡我們
- [ ] 全站響應式、無障礙與載入速度檢查
- [ ] 使用者測試（3～5 位同學）與紀錄
- [ ] 正式發布與繳交（倉庫網址＋網站網址）

## 10. 已做決定與共用元件備註（隨進度補充）

- 咖啡袋用亮色（紅、金、藍、粉、綠、黃、白、黑）；商品卡仿 Verve 的簡潔排法：統一淡米灰底、無外框，顏色只在袋子上

- shop.html：商品資料在 js/data.js，互動在 js/shop.js；包裝圖在 images/bags/（素色袋，上方為 LOGO 三行抬頭（ZESI、COFFEE ROASTERS、澤思咖啡），中央貼中文分格標籤（單品咖啡豆或配方咖啡豆／產地與品名同字級／處理法或烘焙度／風味／分類），每款一色，圖檔名對應商品 id），不使用其他品牌的包裝設計
- shop.html 篩選參考 Verve：按「篩選」展開勾選面板（烘焙度、類型、產地、推薦），可複選並顯示數量，項目在 js/shop.js 的 FILTERS；「推薦」依 POPULAR、NEW_ITEMS 名單；從導覽列進來時會自動勾選（category=new、popular、blend、single）
- 「線上商店」下拉選單只放 4 項：全部商品、新品上市、配方豆、單品豆（使用者決定）；掛耳包日後有商品時放進「全部商品」同一頁，並在「類型」篩選加一項
- shop.html 按「加入購物車」會滑出右側選單（.picker）選研磨度與數量，商品圖上的明細只放說明（使用者要求字不要小）
- shop.html 研磨度（參考 Verve）：全豆／粗／中／細研磨，下拉選單樣式仿 Verve（.grind-select，白底用 --color-white），「有什麼不同？」會跳出說明視窗（.grind-guide，8 種沖煮器具，圖示為自行繪製的 SVG），選項在 js/shop.js 的 GRINDS；購物車裡可以直接改研磨度（.cart-grind-select），購物車把不同研磨度分開記錄（全豆為「a1」，其他為「a1|medium」）
- 優惠活動是公開資訊，不放進會員個人資料（使用者決定）；統一放在 news.html 的「活動公告」卡片，進行中的優惠自動排最前面，已結束的排最後；不要另外做優惠專區，避免重複（使用者決定）
- 優惠活動集中在 js/promo.js 的 OFFERS（每頁都要在 main.js 前面載入）：買 9 包送 1 包到 2027-01-31、買 3 包打 8 折到 2027-01-31、滿 2000 元免運費為長期（使用者決定，有變動再通知）；滿 3 包全部 8 折，每滿 9 包另外送 1 包且不影響金額，免運費以折扣後金額計算。到期自動停止；HTML 用 data-offer（結束就拿掉）與 data-offer-ended（結束才出現），NEWS 用 offer 與 after
- 購物車與訂單的計算集中在 js/cart.js（shop、checkout、order 三頁共用，要在 data.js 後面載入）：研磨度 GRINDS、優惠計算、宅配運費 SHIPPING_FEE（100 元，已確認）
- checkout.html（js/checkout.js）：從購物車「前往結帳」進入；取貨方式（宅配運費 100 元，使用者已確認；門市自取不收運費，畫面不寫「門市自取免運費」）、收件資料、付款方式；不填卡號，姓名、電話、地址只檢查不儲存；送出後清空購物車並顯示訂單編號與「此為專題展示，不會實際扣款」
- order.html（js/order.js）：用訂單編號查詢；可查 MEMBER 的 3 筆示範訂單，以及同一個瀏覽器做過的結帳示範（localStorage「zesi-orders」，只記商品與金額，最多 10 筆）；入口在結帳完成頁、會員專區、聯絡我們的常見問題，不放主選單
- stores.html：3 間虛構門市（高雄店、台南店、屏東店；地址、電話、時間由使用者提供），資料在 js/data.js 的 STORES，互動在 js/stores.js；版面參考 Verve（地區切換、左圖右文、圖片輪播），「地圖」按鈕開啟該店的地圖圖片 images/map-*.webp（使用者提供的截圖，加上門市標記）；每店 2 張照片 images/store-*.webp（外觀、店內，使用者提供的 Unsplash 照片，已去掉原店家招牌）
- news.html 分成三個區塊（活動公告、新品上市、媒體報導），每區上方有次標，卡片不重複標分類（使用者決定）；上方分類可只看其中一區
- news.html：8 則消息的資料在 js/data.js 的 NEWS（最新的放最上面），互動在 js/news.js；分類切換、點卡片開啟全文視窗（.news-dialog）；網址加 #代號 可直接開啟某一則（首頁三張消息卡使用）；內容與日期為草稿，媒體報導為虛構，不寫真實媒體名稱
- member.html：互動在 js/member.js，示意資料在 js/data.js 的 MEMBER；登入輸入任何信箱密碼都會看到示範會員「林小澤」，註冊會看到新會員的空白畫面；註冊欄位為姓名、電子信箱、電話、地址、生日月份（選填）、密碼（使用者決定）；不儲存任何填寫的資料，只用 sessionStorage 記住「正在看示範會員」；「再買一次」會把訂單商品放進購物車；點數規則（註冊 50 點、每 100 元 1 點、1 點折 1 元、生日月 2 倍）為草稿
- contact.html：表單互動在 js/contact.js（只檢查欄位，不送出、不儲存）；表單樣式 .form-field、.form-error、.form-notice 可給會員頁與結帳頁共用；問答用 .faq-item（details／summary）

- 品牌名稱已定案為 ZESI Coffee Roasters／澤思咖啡（曾考慮 VERVE、Zest Coffee，因與現實品牌名稱相近而放棄）
- 商店採展示版；網站採純靜態、發布於 GitHub Pages
- （待補）共用 class 命名，例如 `.btn`、`.btn-primary`、`.card`、`.section`、`.container`
- （待補）導覽列與頁尾的 HTML 結構範本位置
- （待補）已完成頁面與其使用的特殊 class

---

## 附錄：每次開新對話的開場範本

```
請先閱讀以下專案說明書（PROJECT_RULES.md），之後依說明書完成本次任務。

【說明書全文貼在這裡，或以附件上傳】

【目前已完成的檔案：貼上 style.css、main.js，以及一頁已完成的 HTML（例如 index.html）】

本次任務：請完成 ○○○.html（寫出此頁要做的內容與互動）。
限制：不要改動導覽列、頁尾與色彩變數；請給完整檔案內容與測試方式。
```
