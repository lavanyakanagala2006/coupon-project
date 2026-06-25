const validCoupons = [
  { code: 'SAVE10', discount: 10, message: 'Save 10% on your order.' },
  { code: 'SPRING20', discount: 20, message: 'Spring discount applied.' },
  { code: 'FREESHIP', discount: 15, message: '15% off with free shipping.' },
];

const couponList = document.getElementById('couponList');
const settingsLog = document.getElementById('settingsLog');
const resultCard = document.getElementById('resultCard');
const discountMessage = document.getElementById('discountMessage');
const originalAmount = document.getElementById('originalAmount');
const discountPercent = document.getElementById('discountPercent');
const finalAmount = document.getElementById('finalAmount');
const orderAmount = document.getElementById('orderAmount');
const couponCode = document.getElementById('couponCode');
const applyBtn = document.getElementById('applyBtn');
const resetBtn = document.getElementById('resetBtn');
const addCodeBtn = document.getElementById('addCodeBtn');
const deleteCodeBtn = document.getElementById('deleteCodeBtn');
const editCode = document.getElementById('editCode');
const editDiscount = document.getElementById('editDiscount');
const editMessage = document.getElementById('editMessage');
const navDashboard = document.getElementById('navDashboard');
const navSettings = document.getElementById('navSettings');
const dashboardSection = document.getElementById('dashboardSection');
const settingsSection = document.getElementById('settingsSection');
const pageTitle = document.getElementById('pageTitle');
const logoutBtn = document.getElementById('logoutBtn');

function formatMoney(value) {
  return Number(value).toFixed(2);
}

function renderCouponList() {
  couponList.innerHTML = '';
  validCoupons.forEach((coupon) => {
    const item = document.createElement('li');
    item.innerHTML = `<strong>${coupon.code}</strong> - ${coupon.discount}% · ${coupon.message}`;
    couponList.appendChild(item);
  });
}

function addLog(message) {
  const entry = document.createElement('div');
  entry.className = 'log-item';
  entry.textContent = `${new Date().toLocaleTimeString()} — ${message}`;
  settingsLog.prepend(entry);
}

function findCoupon(code) {
  return validCoupons.find((coupon) => coupon.code.toUpperCase() === code.toUpperCase());
}

function applyCoupon() {
  const amount = Number(orderAmount.value);
  const code = couponCode.value.trim();
  if (!code) {
    showResult('Enter a coupon code to apply.', 0, amount, amount, 'warning');
    return;
  }
  const coupon = findCoupon(code);
  if (!coupon) {
    showResult('Coupon code is invalid.', 0, amount, amount, 'error');
    return;
  }
  const discountAmount = (amount * coupon.discount) / 100;
  const total = amount - discountAmount;
  showResult(coupon.message, coupon.discount, amount, total, 'success');
}

function showResult(message, discount, amount, total, type) {
  resultCard.classList.remove('hidden');
  discountMessage.textContent = message;
  discountMessage.style.color = type === 'success' ? '#047857' : type === 'error' ? '#b91c1c' : '#92400e';
  originalAmount.textContent = formatMoney(amount);
  discountPercent.textContent = `${discount}%`;
  finalAmount.textContent = formatMoney(total);
}

function resetForm() {
  couponCode.value = '';
  orderAmount.value = 100;
  resultCard.classList.add('hidden');
}

function updateSettingsMode(section) {
  if (section === 'dashboard') {
    dashboardSection.classList.add('active');
    settingsSection.classList.remove('active');
    navDashboard.classList.add('active');
    navSettings.classList.remove('active');
    pageTitle.textContent = 'Dashboard';
  } else {
    dashboardSection.classList.remove('active');
    settingsSection.classList.add('active');
    navDashboard.classList.remove('active');
    navSettings.classList.add('active');
    pageTitle.textContent = 'Settings';
  }
}

function addEditCode() {
  const code = editCode.value.trim().toUpperCase();
  const discount = Number(editDiscount.value);
  const message = editMessage.value.trim();
  if (!code || !discount || !message) {
    addLog('Failed to add/update code: missing fields.');
    return;
  }
  const existing = findCoupon(code);
  if (existing) {
    existing.discount = discount;
    existing.message = message;
    addLog(`Updated coupon ${code} to ${discount}%`);
  } else {
    validCoupons.push({ code, discount, message });
    addLog(`Added coupon ${code} with ${discount}%`);
  }
  renderCouponList();
}

function deleteCode() {
  const code = editCode.value.trim().toUpperCase();
  if (!code) {
    addLog('Delete failed: coupon code required.');
    return;
  }
  const index = validCoupons.findIndex((coupon) => coupon.code === code);
  if (index === -1) {
    addLog(`Delete failed: ${code} not found.`);
    return;
  }
  validCoupons.splice(index, 1);
  addLog(`Removed coupon ${code}.`);
  renderCouponList();
}

function handleLogout() {
  addLog('User clicked Log Out.');
  alert('Logged out successfully.');
}

applyBtn.addEventListener('click', applyCoupon);
resetBtn.addEventListener('click', resetForm);
addCodeBtn.addEventListener('click', addEditCode);
deleteCodeBtn.addEventListener('click', deleteCode);
navDashboard.addEventListener('click', () => updateSettingsMode('dashboard'));
navSettings.addEventListener('click', () => updateSettingsMode('settings'));
logoutBtn.addEventListener('click', handleLogout);

renderCouponList();
addLog('Dashboard loaded.');
