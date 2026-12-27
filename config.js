// بيانات المتجر
const CONFIG = {
  ADMIN_PIN: '2580',                 // الرقم السري لصفحة التعديل، غيّره من هنا
  STORE_NAME: 'Eman Sabry',
  WHATSAPP_NUMBER: '201060103966',   // واتساب بالصيغة 201XXXXXXXXX
  TRANSFER_NUMBER: '01060103966'     // رقم فودافون كاش
};

const money = n => Number(n).toLocaleString('ar-EG') + ' ج.م';

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

// مكان الصورة يبقى فارغاً ونظيفاً إذا لم توجد صورة
function media(url, alt) {
  const box = el('div', '', 'media');
  if (url) {
    const img = el('img');
    img.alt = alt;
    img.onerror = () => img.remove();
    img.src = url;
    box.append(img);
  }
  return box;
}
