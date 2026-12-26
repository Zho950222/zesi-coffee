/* 澤思咖啡｜聯絡我們：表單檢查與感謝訊息（展示版，不送出、不儲存任何資料） */
const contactForm = document.querySelector('#contact-form');
const contactThanks = document.querySelector('#contact-thanks');
const contactFields = [...contactForm.querySelectorAll('input, select, textarea')];

// 檢查一個欄位，有問題就在欄位下方顯示提醒
function checkField(input) {
  let message = '';
  if (!input.value.trim()) message = input.dataset.empty;
  else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
    message = '信箱格式不正確，例如 name@example.com';
  }
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

// 已經出現提醒的欄位，修改時立刻重新檢查
contactFields.forEach((input) => input.addEventListener('input', () => {
  if (input.getAttribute('aria-invalid') === 'true') checkField(input);
}));

// 送出：全部正確才顯示感謝訊息，否則跳到第一個要修改的欄位
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const wrong = contactFields.filter((input) => !checkField(input));
  if (wrong.length) { wrong[0].focus(); return; }
  contactForm.reset();
  contactForm.hidden = true;
  contactThanks.hidden = false;
  contactThanks.focus();
});

// 回到空白表單
function showForm() {
  contactThanks.hidden = true;
  contactForm.hidden = false;
}
document.querySelector('#contact-again').addEventListener('click', () => {
  showForm();
  contactFields[0].focus();
});

// 「填寫洽談需求」：回到表單，並自動選好主題
document.querySelector('#business-btn').addEventListener('click', () => {
  showForm();
  const topic = document.querySelector('#c-topic');
  topic.value = '企業採購與商務洽談';
  checkField(topic);
});

contactForm.querySelector('[type="submit"]').disabled = false;
