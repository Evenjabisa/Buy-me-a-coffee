const navbar = document.querySelector('.navbar');
const cartItemContainer = document.querySelector('.cart-item-container');
const searchForm = document.querySelector('.search-form');

const menuBtn = document.querySelector('#menu-btn');
const cartBtn = document.querySelector('#cart-btn');
const searchBtn = document.querySelector('#search-btn');

// فتح/إغلاق القائمة الجانبية
menuBtn.onclick = () => {
  navbar.classList.toggle('active');
  searchForm.classList.remove('active');
  cartItemContainer.classList.remove('active');
};

// فتح/إغلاق نموذج البحث
searchBtn.onclick = () => {
  searchForm.classList.toggle('active');
  navbar.classList.remove('active');
  cartItemContainer.classList.remove('active');
};

// فتح/إغلاق السلة
cartBtn.onclick = () => {
  cartItemContainer.classList.toggle('active');
  navbar.classList.remove('active');
  searchForm.classList.remove('active');
};

// إغلاق كل شيء عند الضغط خارج العناصر
document.addEventListener('click', (e) => {
  if (
    !e.target.closest('.navbar') &&
    !e.target.closest('#menu-btn') &&
    !e.target.closest('#search-btn') &&
    !e.target.closest('.search-form') &&
    !e.target.closest('#cart-btn') &&
    !e.target.closest('.cart-item-container')
  ) {
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
    cartItemContainer.classList.remove('active');
  }
});
