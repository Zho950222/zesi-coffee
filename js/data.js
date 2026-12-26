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
    text: '烘豆室就在店裡，可以聞到剛出爐的咖啡香。',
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
