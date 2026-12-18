// 메인 페이지: BEST 슬라이더, 소품 상세 모달

// 1. Swiper 슬라이더
const bestSwiper = new Swiper('.best-swiper', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
  },
  // 화면 너비에 따라 한 번에 보이는 슬라이드 개수 변경
  slidesPerView: 1.2,
  spaceBetween: 20,
  breakpoints: {
    768: {
      slidesPerView: 2.2,
      spaceBetween: 28,
    },
    1025: {
      slidesPerView: 3,
      spaceBetween: 36,
    },
  },
});

// 2. 소품 상세 모달
const cards = document.querySelectorAll('.product-card');
const productModal = document.querySelector('#productModal');
const productClose = document.querySelector('#productClose');
const modalImg = document.querySelector('#modalImg');
const modalName = document.querySelector('#modalName');
const modalPrice = document.querySelector('#modalPrice');
const modalDesc = document.querySelector('#modalDesc');

// 카드를 누르면 그 카드의 내용을 모달에 넣고 모달 열기
cards.forEach(function (card) {
  card.addEventListener('click', function () {
    modalImg.src = card.querySelector('img').src;
    modalName.textContent = card.querySelector('.product-name').textContent;
    modalPrice.textContent = card.querySelector('.product-price').textContent;
    modalDesc.textContent = card.querySelector('.product-desc').textContent;

    productModal.classList.add('open');
  });
});

// X 버튼을 누르면 모달 닫기
productClose.addEventListener('click', function () {
  productModal.classList.remove('open');
});
