/* 澤思咖啡｜優惠活動：全站的優惠都在這裡設定
   到期後會自動停止：購物車恢復原價、最新消息的優惠專區移除、首頁與跑馬燈不顯示、消息標示「活動已結束」 */

// end 是最後一天（年-月-日，當天還有效）；長期優惠寫 ''
// 畫面照這裡的順序排列；前面的優惠結束後，後面的會自動往前移
const OFFERS = [
  { id: 'discount', title: '買 3 包打 8 折', end: '2027-01-31', packs: 3, rate: 0.8,
    text: '滿 3 包咖啡豆，全部享 8 折優惠，不同款可以一起算。' },
  { id: 'gift', title: '買 9 包送 1 包', end: '2027-01-31', packs: 9,
    text: '農曆年前訂購，每滿 9 包咖啡豆，另外贈送 1 包。' },
  { id: 'shipping', title: '滿 2000 元免運費', end: '', amount: 2000,
    text: '單筆訂單折扣後滿 2000 元，運費由我們負擔。' }
];

// 今天的日期（用台灣時間，例如 2027-01-31）
const todayInTaiwan = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());

// 取得進行中的優惠；已經結束就回傳 null
function activeOffer(id) {
  const offer = OFFERS.find((item) => item.id === id);
  return offer && (!offer.end || todayInTaiwan() <= offer.end) ? offer : null;
}

// 期限文字
const offerUntil = (offer) => offer.end ? `活動到 ${offer.end.replaceAll('-', '.')} 為止` : '長期優惠';

// 頁面上標了 data-offer 的內容：優惠結束就拿掉；data-offer-ended 則是結束後才出現
document.querySelectorAll('[data-offer]').forEach((el) => { if (!activeOffer(el.dataset.offer)) el.remove(); });
document.querySelectorAll('[data-offer-ended]').forEach((el) => { el.hidden = Boolean(activeOffer(el.dataset.offerEnded)); });
