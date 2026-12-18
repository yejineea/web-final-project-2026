// 문의하기 페이지: 폼 검증, 전송 성공 모달

const sendBtn = document.querySelector('#sendBtn');

const userName = document.querySelector('#userName');
const userEmail = document.querySelector('#userEmail');
const inquiryType = document.querySelector('#inquiryType');
const message = document.querySelector('#message');

const nameRow = document.querySelector('#nameRow');
const emailRow = document.querySelector('#emailRow');
const typeRow = document.querySelector('#typeRow');
const messageRow = document.querySelector('#messageRow');
const emailMsg = document.querySelector('#emailMsg');

const successModal = document.querySelector('#successModal');
const successClose = document.querySelector('#successClose');
const successOk = document.querySelector('#successOk');

// 이메일 형식 검사 규칙 (아이디@도메인.주소)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// SEND 버튼을 누르면 입력값 검사
sendBtn.addEventListener('click', function () {
  let isValid = true;

  // 1. 이름
  if (userName.value === '') {
    nameRow.classList.add('error');
    isValid = false;
  } else {
    nameRow.classList.remove('error');
  }

  // 2. 이메일 (빈 칸 → 형식 순서로 검사)
  if (userEmail.value === '') {
    emailMsg.textContent = '이메일을 입력해 주세요.';
    emailRow.classList.add('error');
    isValid = false;
  } else if (emailPattern.test(userEmail.value) === false) {
    emailMsg.textContent = '이메일 형식이 올바르지 않아요. (예: example@email.com)';
    emailRow.classList.add('error');
    isValid = false;
  } else {
    emailRow.classList.remove('error');
  }

  // 3. 문의 유형
  if (inquiryType.value === '') {
    typeRow.classList.add('error');
    isValid = false;
  } else {
    typeRow.classList.remove('error');
  }

  // 4. 문의 내용
  if (message.value === '') {
    messageRow.classList.add('error');
    isValid = false;
  } else {
    messageRow.classList.remove('error');
  }

  // 모두 통과하면 성공 모달 열고 입력칸 비우기
  if (isValid === true) {
    successModal.classList.add('open');
    userName.value = '';
    userEmail.value = '';
    inquiryType.value = '';
    message.value = '';
  }
});

// 성공 모달 닫기
function closeSuccessModal() {
  successModal.classList.remove('open');
}

successClose.addEventListener('click', closeSuccessModal);
successOk.addEventListener('click', closeSuccessModal);
