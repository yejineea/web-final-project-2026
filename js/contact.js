// 문의하기 페이지: 폼 검증, 전송 성공 모달

const contactForm = document.querySelector('#contactForm');
const userName = document.querySelector('#userName');
const userEmail = document.querySelector('#userEmail');
const inquiryType = document.querySelector('#inquiryType');
const message = document.querySelector('#message');

const successModal = document.querySelector('#successModal');
const successClose = document.querySelector('#successClose');
const successOk = document.querySelector('#successOk');

// 이메일 형식: 아이디@도메인.주소
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 에러 메시지 보여주기 / 지우기
function showError(input, errorId, text) {
  document.querySelector(errorId).textContent = text;
  input.parentElement.classList.add('invalid');
}

function clearError(input, errorId) {
  document.querySelector(errorId).textContent = '';
  input.parentElement.classList.remove('invalid');
}

// 입력값 검사 (모두 통과하면 true)
function checkForm() {
  let isValid = true;

  if (userName.value.trim() === '') {
    showError(userName, '#nameError', '이름을 입력해 주세요.');
    isValid = false;
  } else {
    clearError(userName, '#nameError');
  }

  if (userEmail.value.trim() === '') {
    showError(userEmail, '#emailError', '이메일을 입력해 주세요.');
    isValid = false;
  } else if (!emailPattern.test(userEmail.value.trim())) {
    showError(userEmail, '#emailError', '이메일 형식이 올바르지 않아요. (예: example@email.com)');
    isValid = false;
  } else {
    clearError(userEmail, '#emailError');
  }

  if (inquiryType.value === '') {
    showError(inquiryType, '#typeError', '문의 유형을 선택해 주세요.');
    isValid = false;
  } else {
    clearError(inquiryType, '#typeError');
  }

  if (message.value.trim().length < 10) {
    showError(message, '#messageError', '문의 내용을 10자 이상 입력해 주세요.');
    isValid = false;
  } else {
    clearError(message, '#messageError');
  }

  return isValid;
}

// 제출: 실제 전송하지 않고 검증 통과 시 성공 모달 표시
contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  if (checkForm()) {
    successModal.classList.add('open');
    contactForm.reset();
  }
});

function closeSuccessModal() {
  successModal.classList.remove('open');
}

successClose.addEventListener('click', closeSuccessModal);
successOk.addEventListener('click', closeSuccessModal);

successModal.addEventListener('click', function (event) {
  if (event.target === successModal) {
    closeSuccessModal();
  }
});
