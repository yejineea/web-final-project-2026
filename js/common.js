// 공통 기능: 다크모드 토글, 모바일 햄버거 메뉴

// 1. 다크모드
const themeBtn = document.querySelector('#themeBtn');

function toggleTheme() {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = 'LIGHT';
  } else {
    themeBtn.textContent = 'DARK';
  }
}

themeBtn.addEventListener('click', toggleTheme);

// 2. 햄버거 메뉴
const menuBtn = document.querySelector('#menuBtn');
const gnb = document.querySelector('#gnb');

function toggleMenu() {
  gnb.classList.toggle('open');
}

menuBtn.addEventListener('click', toggleMenu);
