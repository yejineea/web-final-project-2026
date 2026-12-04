# 북적북적 - 책 소품 쇼핑몰

## 1. 주제 · 브랜드 · 타깃
- 주제: 쇼핑몰 (화면 구성만 제작)
- 브랜드명: 북적북적 (가상 브랜드)
- 소개: 책 읽는 시간을 더 즐겁게 해주는 아기자기한 소품 가게
- 타깃: 책 읽기와 꾸미기를 좋아하는 20대

## 2. 페이지 구성
### 공통
- 헤더: 로고, 메뉴, 다크모드 버튼 (모바일은 햄버거 메뉴)
- 푸터: 브랜드 정보

### index.html
1. 히어로: 책과 소품 사진 + "책 읽는 시간이 북적북적" + 구경하기 버튼
2. 인기 소품: 슬라이더
3. 브랜드 이야기: 이미지와 글 좌우 배치
4. 전체 소품: 카드 그리드 (책갈피, 북커버, 독서노트, 무드램프), 누르면 상세 모달
5. 북적북적 활용법: 고르기 → 꾸미기 → 기록하기 순서형 구성

### contact.html
- 입력: 이름, 이메일, 문의 유형, 문의 내용 (모두 필수)
- 검증 통과 시 성공 모달

## 3. 사용 라이브러리
- Swiper: 인기 소품을 모바일에서도 넘겨 보기 편하게 하려고 사용

## 4. 필수 요건 배치
- 반응형: PC 4열, 태블릿 2열, 모바일 1열
- 다크모드: 두 페이지 헤더의 토글 버튼
- 모달: 소품 상세(메인), 전송 성공(문의)
- 폼 에러: 빈 칸, 이메일 형식 검사 후 입력창 아래에 메시지 표시
- 라이브러리: 메인 인기 소품 영역

---

# 코드 설명

## 파일 구성
```
index.html        메인 페이지 (히어로, BEST, STORY, SHOP, HOW TO)
contact.html      문의하기 페이지
css/style.css     리셋, 색상 변수(라이트/다크), 레이아웃, 반응형
js/common.js      두 페이지 공통: 다크모드 토글, 햄버거 메뉴
js/main.js        메인: Swiper 슬라이더, 소품 상세 모달
js/contact.js     문의하기: 폼 검증, 전송 성공 모달
images/           상품·배너 사진 (JPG, 출처는 맨 아래)
```

## 문항 1. JavaScript: 다크모드 토글 흐름

### ① 이벤트 연결 (이벤트 대상 요소, 이벤트 종류)
두 페이지 헤더에 같은 버튼이 있습니다.
```html
<button type="button" class="theme-btn" id="themeBtn" aria-label="다크모드 전환">DARK</button>
```
`js/common.js`에서 `querySelector('#themeBtn')`로 버튼을 찾아 `themeBtn` 변수에 담고, `addEventListener`로 **click** 이벤트가 일어나면 `toggleTheme` 함수가 실행되도록 연결했습니다.
```js
const themeBtn = document.querySelector('#themeBtn');
themeBtn.addEventListener('click', toggleTheme);
```
`common.js`는 `index.html`, `contact.html` 모두 `</body>` 바로 앞에서 불러오기 때문에 두 페이지에 똑같이 적용됩니다.

### ② 함수 동작 / ③ 클래스 추가·제거 방식
```js
function toggleTheme() {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = 'LIGHT';
  } else {
    themeBtn.textContent = 'DARK';
  }
}
```
1. `document.body.classList.toggle('dark')` : `<body>`에 `dark` 클래스가 없으면 추가하고, 있으면 제거합니다. 그래서 버튼 하나로 켜기/끄기를 모두 처리합니다.
2. `classList.contains('dark')`로 지금 `dark` 클래스가 붙어 있는지 확인합니다.
3. 붙어 있으면(다크모드) 버튼 글자를 `LIGHT`로, 없으면(라이트모드) `DARK`로 바꿔서 다음에 누르면 어떤 모드가 되는지 알려 줍니다.

### ④ CSS에서 클래스로 색상이 바뀌는 원리 (JS ↔ CSS 연결)
`css/style.css`에서 색상을 모두 CSS 변수로 만들고, `:root`에는 라이트 색, `.dark`에는 같은 이름의 변수를 다크 색으로 다시 정의했습니다.
```css
:root {
  --bg: #ffffff;
  --text: #1a1a1a;
  --line: #e4e1db;
  --btn-bg: #1a1a1a;
  ...
}
.dark {
  --bg: #161615;
  --text: #f1eee9;
  --line: #3a3835;
  --btn-bg: #f1eee9;
  ...
}
```
실제 요소들은 색상 값을 직접 쓰지 않고 변수만 사용합니다.
```css
body    { color: var(--text); background-color: var(--bg); transition: background-color 0.3s, color 0.3s; }
.header { background-color: var(--bg); border-bottom: 1px solid var(--line); }
.btn    { color: var(--btn-text); background-color: var(--btn-bg); }
```
JS가 `<body>`에 `dark` 클래스를 붙이면 `.dark` 선택자가 적용되어 변수 값이 다크 색으로 바뀌고, 그 변수를 쓰는 헤더·섹션·카드·폼·모달·푸터의 색이 한 번에 바뀝니다. `body`에 `transition`을 줘서 배경과 글자색이 0.3초 동안 부드럽게 바뀝니다. 새로고침하면 `dark` 클래스가 없는 처음 상태(라이트)로 돌아갑니다.

## 문항 2. HTML + CSS: 반응형 영역 설명 — SHOP 상품 그리드

### HTML 구조 (`index.html`)
```html
<section class="shop" id="shop">
  <div class="container">
    <div class="section-head"> ... </div>
    <ul class="product-list">
      <li>
        <button type="button" class="product-card">
          <img src="images/bookmark.jpg" alt="나무 책상 위 펼친 책에 꽂힌 황동 책갈피">
          <span class="product-name">BRASS BOOKMARK</span>
          <span class="product-ko">황동 책갈피</span>
          <span class="product-price">8,900원</span>
          <span class="product-desc">황동으로 만든 책갈피입니다. ...</span>
        </button>
      </li>
      ... (총 8개)
    </ul>
  </div>
</section>
```
`ul.product-list`가 그리드 부모이고, 각 `li` 안의 `button.product-card`가 상품 카드 하나입니다. `.product-desc`(상세 설명)는 `display: none`으로 숨겨 두었다가, 카드를 누르면 `main.js`가 `querySelector`로 읽어 모달에 넣습니다.

### 미디어쿼리별 CSS 속성 변화 (`css/style.css`)

| 화면 | 조건 | `.product-list` `grid-template-columns` | `.product-list` `gap` (세로 / 가로) | `.container` `padding` | `section` `padding` |
|---|---|---|---|---|---|
| PC | 기본 (1025px 이상) | `repeat(4, 1fr)` | `72px 36px` | `0 40px` | `120px 0` |
| 태블릿 | `@media (max-width: 1024px)` | `repeat(2, 1fr)` | `56px 28px` | `0 28px` | `88px 0` |
| 모바일 | `@media (max-width: 767px)` | `1fr` | `48px` | `0 20px` | `64px 0` |

```css
.product-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 72px 36px;
}
@media (max-width: 1024px) {
  .product-list { grid-template-columns: repeat(2, 1fr); gap: 56px 28px; }
}
@media (max-width: 767px) {
  .product-list { grid-template-columns: 1fr; gap: 48px; }
}
```

### 화면 변화
- **PC**: `repeat(4, 1fr)`로 같은 너비의 칸 4개가 만들어져 상품이 한 줄에 4개씩 2줄로 놓입니다. 카드 사이 간격이 넓어 여유 있게 보입니다.
- **태블릿**: `repeat(2, 1fr)`로 칸이 2개가 되어 한 줄에 2개씩 4줄이 됩니다. 화면이 좁아진 만큼 `gap`과 좌우 `padding`도 줄여 이미지가 너무 작아지지 않게 했습니다.
- **모바일**: `1fr` 한 칸만 남아 카드가 화면 너비를 꽉 채우며 세로로 한 개씩 쌓입니다. `gap`은 `48px` 하나만 써서 위아래 간격만 남깁니다.
- 상품 사진은 모두 800×800 정사각형이고 `img { max-width: 100%; }`로 칸 너비에 맞춰 줄어들기 때문에, 칸 너비만 바뀌고 모양은 깨지지 않습니다.

같은 지점(768px, 1025px)에서 `js/main.js`의 Swiper `breakpoints`도 BEST 슬라이더에 보이는 상품 수를 1.2개 → 2.2개 → 3개로 바꾸고, 모바일(767px 이하)에서는 `.gnb`가 `display: none`이 되고 `.menu-btn`(햄버거)이 `display: block`으로 나타납니다.

---

# 사진 출처
모든 사진은 [Unsplash](https://unsplash.com/license)에서 무료 라이선스(Unsplash License)로 사용했습니다.

| 파일 | 사용 위치 | 사진 | 작가 |
|---|---|---|---|
| images/hero.jpg | 히어로 | [A person laying in bed reading a book](https://unsplash.com/photos/W5AObJgDNug) | Annie Spratt |
| images/story.jpg | 브랜드 이야기 | [Opened book on brown textile](https://unsplash.com/photos/ahoVacMUrj8) | Annie Spratt |
| images/bookmark.jpg | BRASS BOOKMARK | [A book with a bookmark and glasses on a wooden table](https://unsplash.com/photos/UmdsB0eousQ) | COPPERTIST WU |
| images/bookcover.jpg | LINEN BOOK COVER | [White and brown book on white textile](https://unsplash.com/photos/IHZYwmTGnUc) | Judith Frietsch |
| images/note.jpg | READING NOTE | [A person writing on a notebook with a pen](https://unsplash.com/photos/5VplEcYvMrE) | Nubelson Fernandes |
| images/lamp.jpg | MINI MOOD LAMP | [Stack of books with a small lamp](https://unsplash.com/photos/ugtHZnspaVs) | Jason Leung |
| images/shelf.jpg | WOOD MINI SHELF | [A wooden shelf with a lamp and books on it](https://unsplash.com/photos/i_V6n5pm7y0) | Jonathan Bottoms |
| images/sticker.jpg | INDEX STICKER | [Stack of papers marked with colorful sticky tabs](https://unsplash.com/photos/81ikZZG7_AA) | Tanja Tepavac |
| images/tote.jpg | LEATHER BOOK TOTE | [A brown purse next to an open book](https://unsplash.com/photos/Fb-EW6vkOn0) | Ivan Kazlouskij |
| images/mug.jpg | READING MUG | [Stack of books with a cup of coffee](https://unsplash.com/photos/RH-WY45Y0l0) | Abhishek Tiwari |
