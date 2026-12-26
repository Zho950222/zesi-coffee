/* 澤思咖啡｜商品資料（要改品名、價格，改這個檔案就好） */
// type：blend 配方豆／single 單品豆　area：blend、africa、latin（決定包裝顏色）
const PRODUCTS = [
  ['a1', '星辰', 'blend', '配方', 'blend', '中焙', '果香濃郁', 690],
  ['a2', '晨曦', 'blend', '配方', 'blend', '中焙', '甜美均衡', 690],
  ['a3', '秘境瑞士水無咖啡因', 'blend', '配方', 'blend', '中焙', '口感細膩似甜點', 690],
  ['a4', '雲海', 'blend', '配方', 'blend', '中焙', '濃郁層次豐富', 690],
  ['a5', '布埃納維斯塔', 'blend', '配方', 'blend', '深焙', '口感滑順醇厚', 690],
  ['a6', '布朗森‧法式烘焙', 'blend', '配方', 'blend', '深焙', '濃郁巧克力風味', 690],
  ['a7', '海亮屋', 'blend', '配方', 'blend', '中焙', '堅果香氣濃郁可口', 690],
  ['s1', '哥斯大黎加‧奧爾蒂', 'single', '哥斯大黎加', 'latin', '淺焙', '紅糖、蜜餞核桃、黃蘋果', 870],
  ['s2', '衣索比亞‧亞比圖', 'single', '衣索比亞', 'africa', '淺焙', '杏子、黃桃、洋甘菊', 870],
  ['s3', '瓜地馬拉‧埃斯佩', 'single', '瓜地馬拉', 'latin', '淺焙', '紅蘋果、黃李、蜂蜜', 870],
  ['s4', '肯亞‧卡姆', 'single', '肯亞', 'africa', '淺焙', '雷尼爾櫻桃、李子、紅茶', 870],
  ['s5', '哥倫比亞‧弗雷大衛', 'single', '哥倫比亞', 'latin', '淺焙', '白葡萄、蜂蜜、檸檬皮', 840],
  ['s6', '衣索比亞‧納諾查拉', 'single', '衣索比亞', 'africa', '淺焙', '覆盆子、茉莉、白茶', 870],
  ['s7', '肯亞‧基尤紐', 'single', '肯亞', 'africa', '淺焙', '番石榴、橘子、白糖', 870],
  ['s8', '肯亞‧庫布瓦', 'single', '肯亞', 'africa', '淺焙', '番石榴、胡椒粒、茉莉花', 720],
  ['s9', '哥倫比亞‧薩爾達尼', 'single', '哥倫比亞', 'latin', '淺焙', '蘋果、牛奶巧克力、蜜餞橙', 720],
].map(([id, name, type, origin, area, roast, notes, price]) =>
  ({ id, name, type, origin, area, roast, notes, price }));

// 人氣、新品的商品編號（線上商店與產品導覽共用，改這裡就好）
const POPULAR = ['a1', 'a2', 's5'];
const NEW_ITEMS = ['s1', 's2', 's3', 's4'];

// 每款的袋色（顏色定義在 style.css）
const BAG_COLORS = { a1: 'mint', a2: 'lavender', a3: 'white', a4: 'pink', a5: 'gold', a6: 'orange', a7: 'butter', s1: 'sky', s2: 'coral', s3: 'sky', s4: 'coral', s5: 'sky', s6: 'coral', s7: 'coral', s8: 'coral', s9: 'sky' };

// 配方豆的風味（參考 Verve 同款配方的風味描述），顯示在商品卡下方
const FLAVORS = {
  a1: '藍莓派、蜜糖胡桃、可可',
  a2: '克萊門橙、紅蘋果、蜂巢蜜',
  a3: '杏仁、蜂蜜、可樂',
  a4: '油桃、萊姆、黑糖',
  a5: '巧克力、紅蘋果、楓糖',
  a6: '糖蜜、黑巧克力、無花果',
  a7: '蜜瓜、杏桃、榛果'
};

// 單品豆的口感，顯示在商品卡下方（風味用上面商品資料裡的文字）
const MOUTHFEEL = {
  s1: '爽口蜜香',
  s2: '核果風味',
  s3: '甘甜潤口',
  s4: '層次果香',
  s5: '蜜香回甘',
  s6: '清爽花香',
  s7: '清新果香',
  s8: '芳香明亮',
  s9: '香甜滑順'
};

// 門市資料（要改地址、時間或增加門市，改這裡就好）
// images 是輪播圖片（檔案、說明）；pin 是示意地圖上的位置（左、上，單位 %）；pinLeft 表示店名放在標記左邊
const STORES = [
  {
    id: 'gangshan', name: '高雄店', city: '高雄市',
    address: '高雄市岡山區岡山路 10 號', phone: '(07) 622-1234', hours: '8:00–18:00', closed: '週一公休',
    text: '戶外座位可看到夕陽，適合和朋友坐下來喝咖啡聊天。',
    images: [['images/store-gangshan.webp', '高雄店戶外座位，傍晚的陽光灑在桌椅上'], ['images/store-gangshan-inside.webp', '高雄店店內，木桌、吧台與陳列的咖啡豆']],
    pin: [48.5, 52.8]
  },
  {
    id: 'tainan', name: '台南店', city: '台南市',
    address: '臺南市東區崇善路 23 號', phone: '(06) 335-6789', hours: '8:00–18:00', closed: '週一公休',
    text: '老屋改造的安靜空間，適合坐下來喝一杯手沖。',
    images: [['images/store-tainan.webp', '台南店的老屋庭院，紅磚地和綠色植物'], ['images/store-tainan-inside.webp', '台南店店內，木桌椅、白磚牆與吊燈']],
    pin: [38.0, 28.4]
  },
  {
    id: 'pingtung', name: '屏東店', city: '屏東縣',
    address: '屏東縣屏東市中正路 174 號', phone: '(08) 738-3456', hours: '8:00–18:00', closed: '週一公休',
    text: '靠窗座位陽光充足，適合坐下來慢慢喝一杯。',
    images: [['images/store-pingtung.webp', '屏東店門口的白色戶外桌椅和植物'], ['images/store-pingtung-inside.webp', '屏東店店內，靠窗的白色圓桌']],
    pin: [74.4, 69.9], pinLeft: true
  }
];

// 最新消息（要改內容或新增消息，改這裡就好；最新的放最上面）
// id 是網址用的英文代號；type 是分類；圖片用 image（檔案、說明，第三個可寫裁切位置），或用 bags（咖啡袋的商品代號）
// offer 是對應的優惠（js/promo.js 的 id），到期會自動標示「活動已結束」；
// after 是優惠結束後要換掉的標題與圖片，有寫 after 就不標示結束（因為商品還在賣）
// text 每一段一行；link 是全文最下方的按鈕（網址、文字）
const NEWS = [
  {
    id: 'new-year', type: '活動公告', date: '2026.12.22', title: '農曆年前訂購買9包送1包', offer: 'gift',
    image: ['images/news-happy-new-year.webp', '寫著 Happy New Year 的紅色卡片，四周是紅色裝飾球、星星與拐杖糖'],
    summary: '迎接新年，把喜歡的風味帶回家。',
    text: ['農曆年快到了，想用一杯好咖啡謝謝大家。農曆年前在線上商店訂購，買 9 包咖啡豆，另外贈送 1 包。', '想送禮，可以選口味甜美均衡的「晨曦」；想在家慢慢喝，推薦層次豐富的「雲海」。'],
    link: ['shop.html', '前往線上商店']
  },
  {
    id: 'sixteen-beans', type: '活動公告', date: '2026.12.20', title: '16 款咖啡豆登場，買3包打8折', offer: 'discount',
    after: { type: '新品上市', title: '16 款咖啡豆登場', bags: ['a1', 's1', 's2'] },
    image: ['images/news-sale.webp', '紅色背景上的彩色 SALE 字樣與黃色購物袋'],
    summary: '7 款配方豆與 9 款單品豆，找到你的日常風味。',
    text: ['澤思的 16 款咖啡豆全部上架了，包含 7 款配方豆和 9 款單品豆。', '配方豆順口均衡，適合每天喝；單品豆能喝到產地的特色，有花香、果香，也有蜂蜜般的甜感。', '不知道怎麼選，可以先從人氣商品「星辰」和「晨曦」開始。'],
    offerText: '購買 3 包咖啡豆享 8 折優惠，不同款可以一起算。',
    link: ['shop.html?category=all', '看全部咖啡豆']
  },
  {
    id: 'sunset-seats', type: '媒體報導', date: '2026.12.12', title: '來高雄店，喝一杯有夕陽的咖啡',
    image: ['images/store-gangshan.webp', '高雄店戶外座位，傍晚的陽光灑在桌椅上'],
    summary: '旅遊專欄介紹高雄店的戶外座位。',
    text: ['旅遊專欄走訪岡山，把澤思高雄店列為傍晚散步的一站。', '文章提到，天氣好的時候坐在戶外，可以看著夕陽慢慢落下，很適合和朋友聊聊天。', '高雄店營業時間為 8:00–18:00，週一公休。'],
    link: ['stores.html', '看門市資訊']
  },
  {
    id: 'new-single-origin', type: '新品上市', date: '2026.12.10', title: '四款淺焙單品豆新上架',
    bags: ['s3', 's4'],
    summary: '哥斯大黎加、衣索比亞、瓜地馬拉與肯亞，四種產地風味。',
    text: ['這次的新品是四款淺焙單品豆，每一款都有自己的個性：', '哥斯大黎加‧奧爾蒂：紅糖、蜜餞核桃、黃蘋果', '衣索比亞‧亞比圖：杏子、黃桃、洋甘菊', '瓜地馬拉‧埃斯佩：紅蘋果、黃李、蜂蜜', '肯亞‧卡姆：雷尼爾櫻桃、李子、紅茶'],
    link: ['shop.html?category=new', '看新品']
  },
  {
    id: 'free-shipping', type: '活動公告', offer: 'shipping', date: '2026.12.01', title: '滿 2000 元免運費',
    image: ['images/story2-warm.jpg', '手捧著剛烘好的咖啡豆'],
    summary: '線上商店單筆訂單滿 2000 元，運費由我們負擔。',
    text: ['線上商店單筆訂單折扣後滿 2000 元，就享免運費。', '把商品加入購物車後，畫面會顯示還差多少金額，方便你湊單。'],
    link: ['shop.html', '前往線上商店']
  },
  {
    id: 'tainan-old-house', type: '媒體報導', date: '2026.11.12', title: '老屋裡的手沖時光',
    image: ['images/store-tainan-inside.webp', '台南店店內，木桌椅、白磚牆與吊燈'],
    summary: '生活雜誌走進台南店，記錄老屋改造的空間。',
    text: ['生活雜誌以「老屋新生」為題，介紹澤思台南店。', '報導寫到，店裡保留了老屋的磚牆與庭院，搭配木桌和暖色燈光，讓人想放慢腳步喝一杯手沖。'],
    link: ['stores.html', '看門市資訊']
  },
  {
    id: 'three-stores', type: '活動公告', date: '2026.11.01', title: '高雄、台南、屏東門市歡迎你',
    image: ['images/store-pingtung-inside.webp', '屏東店店內，靠窗的白色圓桌'],
    summary: '三間門市營業時間 8:00–18:00，週一公休。',
    text: ['澤思目前有三間門市：高雄店、台南店和屏東店。', '營業時間都是 8:00–18:00，週一公休。', '地址、電話和地圖可以在門市據點頁面查看。'],
    link: ['stores.html', '看門市資訊']
  },
  {
    id: 'decaf', type: '新品上市', date: '2026.10.18', title: '晚上也能喝：瑞士水無咖啡因',
    image: ['images/news-decaf.webp', '俯瞰手沖濾杯，咖啡粉正在冒泡'],
    summary: '「秘境」配方豆，口感細膩似甜點。',
    text: ['喜歡咖啡，又怕晚上睡不著嗎？「秘境瑞士水無咖啡因」是為你準備的配方豆。', '「瑞士水」是用水去除咖啡因的處理方式，不使用化學溶劑。', '喝起來有杏仁、蜂蜜和可樂的風味，口感細膩，像在吃甜點。'],
    link: ['shop.html?category=blend', '看配方豆']
  },
  {
    id: 'roastery-story', type: '媒體報導', date: '2026.10.05', title: '從岡山小烘豆室出發的咖啡',
    image: ['images/roasting.jpg', '烘豆師把咖啡豆倒進機器裡'],
    summary: '地方刊物專訪，聊聊澤思怎麼開始。',
    text: ['地方刊物專訪澤思，從 2021 年在家練習烘豆，聊到 2024 年在岡山設立小型烘豆室。', '訪談中談到品牌名稱：ZESI 讀音近似 zest，也就是熱忱，希望每一包咖啡豆都帶著這份心意。'],
    link: ['about.html', '認識澤思']
  }
];

// 會員中心的示意資料（虛構，不是真實會員；最新的放最上面）
// items 是商品代號與包數；rate 是折扣（0.8 就是 8 折，沒有折扣寫 1）
const MEMBER = {
  name: '林小澤',
  orders: [
    { id: 'ZS20261223', date: '2026.12.23', status: '配送中', items: { a1: 2, a2: 1, s5: 1 }, rate: 0.8 },
    { id: 'ZS20261115', date: '2026.11.15', status: '已完成', items: { a2: 1, s6: 2 }, rate: 1 },
    { id: 'ZS20261020', date: '2026.10.20', status: '已完成', items: { a3: 3 }, rate: 1 }
  ],
  joined: '2026.10.10'
};

// 優惠活動的內容與截止日在 js/promo.js
