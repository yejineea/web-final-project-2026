// 메인 페이지: BEST 슬라이더, 소품 상세 모달

// 1. Swiper 슬라이더 (화면 너비에 따라 보이는 개수 변경)
const bestSwiper = new Swiper('.best-swiper', {
  slidesPerView: 1.2,
  spaceBetween: 20,
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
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
const productCards = document.querySelectorAll('.product-card');
const productModal = document.querySelector('#productModal');
const productClose = document.querySelector('#productClose');
const modalImg = document.querySelector('#modalImg');
const modalName = document.querySelector('#modalName');
const modalPrice = document.querySelector('#modalPrice');
const modalDesc = document.querySelector('#modalDesc');

function openProductModal(event) {
  const card = event.currentTarget;

  // 누른 카드의 data- 속성 값을 모달에 넣기
  modalImg.src = card.dataset.img;
  modalImg.alt = card.dataset.name + ' 이미지';
  modalName.textContent = card.dataset.name;
  modalPrice.textContent = card.dataset.price;
  modalDesc.textContent = card.dataset.desc;

  productModal.classList.add('show');
}

function closeProductModal() {
  productModal.classList.remove('show');
}

productCards.forEach(function (card) {
  card.addEventListener('click', openProductModal);
});

productClose.addEventListener('click', closeProductModal);

// 모달 바깥 어두운 영역을 눌러도 닫기
productModal.addEventListener('click', function (event) {
  if (event.target === productModal) {
    closeProductModal();
  }
});
