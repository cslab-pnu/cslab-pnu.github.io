# CSLab 홈페이지 업데이트 가이드

현재 HTML 구현을 기준으로 콘텐츠 위치, 입력 형식, 검증 순서를 정리합니다. 순수 정적 사이트이며 빌드 도구·패키지 매니저는 없습니다. 줄 번호 대신 아래 선택자와 클래스 이름으로 위치를 찾습니다.

## 0. 페이지와 데이터 출처

| 파일 | 역할 |
|---|---|
| `index.html` | 연구실 소개, 모집 안내, 새 소식 요약, 연구 분야, 최근 학회 논문, 논문·특허 편수 |
| `publications.html` | 논문·특허 목록. 국제/국내/특허 탭과 배지 집계. 논문은 CV 저장소의 데이터로 생성하고(1.1), 특허만 여기서 직접 고칩니다 |
| `members.html` | 교수 소개, 연구원 카드, Alumni 기준 목록 |
| `news.html` | 연도별 전체 뉴스 기록과 Paper/Award/Notice 필터 |
| `research.html` | 연구 주제와 대표 논문 링크 |
| `projects.html` | 수행 중·완료 과제, 기관 역할과 기간 (메뉴에는 없음) |
| `photos.html` | 연도별 사진 갤러리 |

- 모든 페이지가 `assets/site.css`와 `assets/chrome.js`를 사용하고, 공통 헤더(위쪽 검은 띠)·푸터를 `#site-header`, `#site-footer`에 주입합니다.
- 라이트 테마만 있습니다. 색과 디자인 원칙은 CLAUDE.md의 아키텍처를 따릅니다.
- 화면 글은 영문입니다. 한글 논문·특허의 서지, 수상·장학금 이름, 과제명은 번역하지 않고 `lang="ko"`를 붙입니다.
- 메뉴는 `assets/chrome.js`의 `nav` 배열에서 바꿉니다.
- `index_light.html`은 연결되지 않은 레거시 변형입니다. 30MB급 standalone HTML 4개는 오프라인 스냅샷으로 일상적인 갱신 대상이 아닙니다. 전체 파일을 무분별하게 읽거나 검색하지 않습니다.

### 자원 위치

- 멤버 사진: `assets/researchers/<한글이름>.jpg`
- 연구 이미지: `assets/research/`
- 갤러리·페이지 이미지: `assets/draft/`
- 로고: `assets/cslab-mark.png`, `assets/cslab-landscape.png`, 검은 면에 쓰는 흰색판 `assets/cslab-mark-white.png`(심볼), `assets/cslab-word-white.png`(글자), `assets/cslab-horizontal-white.png`(모바일 가로형)
- 모집 포스터: `assets/recruit-2026.png` 등 실제 참조 경로
- 교수 CV: `assets/cv/kwon-cv.pdf` (`members.html`에서 연결)
- `uploads/`는 원본 소스 모음입니다. 화면이 실제 참조하는 자원을 확인합니다.

## 1. 논문·특허 추가

### 1.1 원본과 생성 방법

**논문은 이 저장소에서 직접 고치지 않습니다.** `publications.html`에서 `BEGIN GENERATED LAB …`과 `END GENERATED LAB …` 주석 사이는 `CV_dhkwon` 저장소의 `data/publications.json`으로 생성합니다. 직접 고친 내용은 다음 생성 때 지워집니다.

1. `CV_dhkwon`의 `data/publications.json`에 논문을 추가하거나 고칩니다. 필드 설명은 그 저장소의 README에 있습니다.
2. `CV_dhkwon`에서 `tools/render_publications.py`를 실행합니다. 이 페이지, 개인 홈페이지, CV의 논문 목록이 함께 바뀝니다.
3. 국제/국내 편수가 바뀌면 1.5의 정적 숫자를, 채택 논문이면 2장의 뉴스와 `.recent-papers`를 직접 고칩니다.
4. CV PDF를 다시 빌드해 두 홈페이지에 반영합니다.

디자인을 바꾸려고 생성 구역의 마크업을 고칠 때는 생성 도구도 함께 고칩니다. 도구에 `--check`를 붙였을 때 통과해야 합니다.

특허는 생성 구역 밖에 있으므로 `publications.html`에서 직접 추가합니다. 해당 `.year-block`에 최신순으로 넣습니다. 아래 표에서 논문의 ID는 데이터의 `lab.id`이며 화면에 표시되지 않습니다.

| 종류 | data-cat | data-sub | ID | 배지 |
|---|---|---|---|---|
| 국제 학술대회 | intl | conf | ICnn | 확인된 CSRankings/CORE/KIISE/BK21 등급 |
| 국제 학술지 | intl | journal | IJnn | 확인된 JCR 분위 |
| 프리프린트 | intl | preprint | PPn | `Preprint` (편수에 넣지 않음, 약칭 없음) |
| 국내 학술대회 | dom | conf | DCnn | pb d-conf |
| 국내 논문지 | dom | journal | DJnn | pb d-journal |
| 국내 학회지 | dom | mag | DJnn | pb d-mag |
| 국내 특허 | patent | dfile / dgrant | DPnn | pb p-dfile / pb p-dgrant |
| 국제 특허 | patent | ifile / igrant | IPnn | pb p-ifile / pb p-igrant |

ID는 자동 생성되지 않습니다. 접두사별 실제 최대 번호를 확인한 뒤 새 번호를 부여합니다. 빈 번호를 이유로 논문을 추가하거나 기존 항목을 재번호화하지 않습니다. 등록 특허는 출원·등록 배지를 함께 표시할 수 있지만 한 article로 유지합니다.

### 1.2 현재 마크업

논문은 아래 형태로 생성됩니다. `.pbadges` 맨 앞의 빨간 약칭에는 목록의 연도를 두 자리로 붙입니다. 국내 논문지·학회지는 약칭 대신 이름을 연도 없이 씁니다. 등급이 확인되지 않은 논문은 약칭만 넣습니다. 상세 서지(권·호·쪽·날짜)는 화면에 표시하지 않고 데이터에만 둡니다.

```html
<article class="pub" id="pub-003" data-pub-id="pub-003" data-cat="intl" data-sub="conf">
  <div class="pbadges"><strong class="pabbr">ATC '26</strong><span class="pb tier1" title="KIISE 2026">KIISE S</span></div><div class="pbody">
    <h3 class="ptitle">출판사에서 확인한 정확한 논문 제목</h3>
    <div class="pauthors"><u>Lab Member</u>, Other Author, and <u class="corr">Donghyun Kwon*</u></div>
    <div class="pmeta"><span><strong class="venue">공식 학회 전체명 (약칭)</strong></span></div>
  </div><div class="plinks"><a href="..." target="_blank" rel="noopener">Paper</a></div>
</article>
```

국내 논문에는 종류 배지(Conference / Journal / Magazine)를 붙이고, 한글 제목·저자·간행물명에 `lang="ko"`를 넣습니다.

특허는 직접 작성합니다. 배지는 KR filed / KR granted / PCT filed / SG filed / SG granted입니다. 배지 글자는 `GROUPS`의 라벨과 정확히 같아야 집계됩니다.

```html
<article class="pub" data-cat="patent" data-sub="dfile"><div class="pid">DPnn</div><div class="pbadges"><span class="pb p-dfile">KR filed</span></div><div><h3 class="ptitle" lang="ko">특허 명칭</h3><div class="pauthors" lang="ko"><u>발명자1</u>, <u>발명자2</u></div><div class="pmeta"><span>Filed YYYY.MM.DD · 출원번호</span></div></div><div class="plinks"></div></article>
```

### 1.3 서지 형식과 사실 보존

- 제목은 출판사 페이지·출판본 또는 출판사가 등록한 DOI 메타데이터와 대조합니다. 대소문자·복수형·기술명·하이픈을 일괄 변환하지 않습니다.
- 저자 이름·순서·공동 제1저자·교신저자는 논문별 원문을 보존합니다. 다른 논문이나 프로필의 철자만 보고 자동으로 바꾸지 않습니다.
- 영어 다인 저자 목록은 `A, B, and C`, 한글 목록은 쉼표로 구분합니다. 확인된 연구실 저자는 `<u>...</u>`, 확인된 교신저자·공동 제1저자는 각각 `*`·`**`를 표시합니다. 연구실 교신저자는 `<u class="corr">...</u>`를 사용합니다.
- 학회명은 `공식 학회 전체명 (약칭)`으로 씁니다. 약칭이 없는 간행물은 이름만 씁니다. 발행기관을 간행물명으로 대신하지 않습니다.
- 채택됐지만 출판되지 않은 논문은 학회명 뒤에 `· to appear`, 정식 권호 전 온라인 공개는 `· online`으로 표시합니다.
- 출판 전에는 쪽수·DOI를 추측하지 않고, DOI의 숫자에서 날짜를 추정하지 않습니다. 확인된 날짜·권·호·쪽은 `publications.json`에 기록합니다.
- JCR/학회 등급은 확인된 기준만 반영합니다. `publications.html`의 `GROUPS`가 집계 라벨·설명을 정의하고 `.pbadges .pb`를 집계합니다. DATE 2027 기준은 [ICORE 2026 A](https://portal.core.edu.au/conf-ranks/421/), [KIISE 2026 A (ARCH-06)](https://www.kiise.or.kr/TopConferences/data/SW%EB%B6%84%EC%95%BC%EC%9A%B0%EC%88%98%ED%95%99%EC%88%A0%EB%8C%80%ED%9A%8C%EB%AA%A9%EB%A1%9D_2026.pdf), [BK21 IF2 (BKCSA088)](https://www.inu.ac.kr/bbs/professor/1404/368396/download.do)입니다. [CSRankings](https://csrankings.org/)의 Design Automation 대상은 DAC와 ICCAD이므로 DATE에는 이 배지를 붙이지 않습니다. KIISE 등급은 발표 연도와 관계없이 2026년 목록(SS, S, A, B)을 기준으로 통일했습니다. 다른 기준의 과거 등급은 일괄 재평가하지 않습니다.

### 1.4 링크

- 논문의 출판사 랜딩 페이지 또는 학회 공식 개별 논문 페이지를 먼저 쓰고, 공식 페이지를 확인하기 어렵다면 검증된 DOI를 씁니다. 학회 일반 홈페이지를 개별 논문 링크 대신 사용하지 않습니다. 화면의 링크 이름은 **Paper**(원문)와 **Code**(공개 구현) 두 가지입니다. CV에는 논문 링크를 넣지 않습니다.
- 새 창 링크에는 `target="_blank" rel="noopener"`를 함께 사용합니다.
- Code는 공개가 확인된 해당 논문의 구현 저장소에만 연결합니다. 링크가 없으면 비워 둡니다.
- `research.html`의 대표 논문도 링크가 확인되면 함께 갱신합니다. 짧은 제목의 대소문자도 원 논문의 기술명을 따릅니다.

### 1.5 통계

- 국제 = 프리프린트를 뺀 intl article 수, 국내 = dom article 수, 특허 = patent article 수입니다. 출원·등록 배지가 여러 개여도 특허를 중복 합산하지 않습니다.
- `publications.html`의 `.maintab button .ct`는 초기 HTML에도 맞는 수를 쓰고, 스크립트가 실제 article 수로 다시 계산합니다.
- `#pubtally`는 배지 기준 자동 집계입니다. 배지가 없는 논문도 탭 전체 건수에는 포함됩니다.
- `index.html`의 `.hero-kpi .n`은 정적 값입니다. 국제 논문/국내 논문/특허 수를 직접 동기화합니다.
- 예전 상단 `.stats` 박스나 About 통계는 현재 화면의 통계 위치가 아닙니다. 남은 CSS만 보고 새 박스를 만들지 않습니다.
- `.year-head .summary`는 현재 숨겨져 있습니다. 갱신한다면 실제 항목 수를 사용하되 화면 집계의 근거로 삼지 않습니다.

### 1.6 Research 분야

- `research.html`은 큰 분야 4개(`.topic`)와 그 아래 세부 주제(`.subtopic`)로 구성합니다. 분야와 세부 주제 이름은 영어 4단어 이하로 짓고, 세부 주제에는 관련 논문을 `<span class="venue">ATC '26</span>` 약칭과 함께 연결합니다.
- 분야는 최근 논문을 기준으로 정합니다. 블록체인은 넣지 않습니다. 아직 공개되지 않은 연구나 시스템의 이름은 쓰지 않습니다.
- 분야 이름, 순서, `id`는 `index.html`의 `.topics`와 개인 홈페이지(`donghyun-kwon.github.io`)의 Research에서도 같이 씁니다. 바꾸면 세 곳을 함께 고칩니다. 개인 홈페이지는 `research.html#id`로 연결합니다.
- 그림은 논문의 것을 씁니다. `alt`에 그림이 보여 주는 내용을, `figcaption`에 짧은 설명을 적습니다.

## 2. 뉴스·수상·장학·과제 소식

전체 기록은 **news.html**의 `.timeline` → 해당 `.year-band` → `.news-list`에 최신순으로 추가합니다. 메인 페이지에 예전 타임라인을 다시 만들지 않습니다.

```html
<a class="news-row" href="publications.html" target="_blank" rel="noopener" data-tag="paper">
  <span class="date">2026.09.19</span>
  <span class="badge paper">ATC '26</span>
  <span class="title">“검증된 정확한 논문 제목” accepted</span>
  <span class="arr">→</span>
</a>
```

- data-tag와 배지 종류는 paper / award / notice입니다. 특허·과제·장학 등은 notice입니다. 논문 배지에는 SCIE·KCI 같은 등재 구분이 아니라 학회·저널 약칭(`TECS '26`)을 씁니다.
- 문구: 논문은 `“제목” accepted` / `published`, 특허는 `“한글 명칭” filed (KR)` / `granted (KR)`, 수상·장학은 `영문 이름 — <span lang="ko">한글 상 이름</span>`으로 씁니다. 배지는 Award / Patent / Grant / Scholarship입니다.
- 링크가 없으면 `<div class="news-row no-link" data-tag="...">`를 사용하고 이동 화살표를 넣지 않습니다.
- 연도 헤더의 `N items`을 실제 행 수와 맞춥니다.
- 날짜는 사건 발생일입니다. 채택일·출판일·발표일을 혼동하지 않습니다.
- `#latest-news-date`는 “최근 소식” 날짜입니다. 정적 텍스트와 datetime을 최신 뉴스에 맞추고, 스크립트도 전체 행의 가장 최근 날짜를 계산합니다. 사이트 편집일로 덮어쓰지 않습니다.
- 메인 노출 소식은 `index.html`의 `.hero-news .hn-list`에 최근 5건을 별도 요약합니다. 전체 기록과 제목·날짜가 일치해야 합니다.
- 국제 학술대회 논문이 채택되면 `index.html`의 `.recent-papers`에도 추가하고 `publications.html#논문id`로 연결합니다. 약칭은 `<b>ATC '26</b>`처럼 앞에 씁니다. 논문id는 `publications.html`에서 해당 article의 실제 `id`입니다. 데이터에 `lab.anchor`가 있으면 `pub-NNN`이 아니라 그 값입니다.

### 2.1 메인 단체사진

- `index.html`의 `.slides`에서 `.slide` 순서대로 6초마다 바뀝니다. 날짜와 장소는 `data-caption`, 사진 설명은 `alt`에 적습니다. 첫 사진의 `data-caption`은 `.caption` 초기 문구와 같게 둡니다.
- 사진은 보정이나 합성으로 인물을 바꾸지 않고, 컬러 그대로 자르기만 합니다.
- 사진은 `assets/home/`에 두 벌씩 둡니다. `-wide.jpg`는 2048:940 비율(너비 1440px 이상), `-phone.jpg`는 4:3 비율(너비 1080px)입니다. 얼굴이 잘리지 않는지 확인합니다.

## 3. 멤버 합류·진학·졸업

1. `members.html`의 해당 `.role-band` 다음 `.member-grid`에 `.mcard`를 추가하거나 이동합니다.
2. `M / NN`이 중복되지 않도록 실제 사용 번호를 확인하고, `.role-band .cnt`를 실제 카드 수와 맞춥니다.
3. 프로필 사진·이름·링크를 확인합니다. 공식 프로필 또는 본인이 확인한 철자가 없으면 영문 이름을 임의 수정하지 않습니다.
4. `.focus`는 확인된 연구 키워드를 담습니다. 모르는 관심 분야를 추측하지 않습니다.
5. 졸업생은 `.alumni-list`에 최신순으로 추가합니다. 학위 표기는 Ph.D. / M.S. / B.S.입니다. 졸업일·소속은 확인된 정보만 표시합니다.
6. 개인 링크가 있는 멤버는 `<a class="mcard" href="...">`, 없으면 `<div class="mcard">`를 사용합니다. 사진은 컬러로 표시됩니다. 영문 이름은 논문에 쓰는 공식 표기를 따릅니다. `M / NN`은 화면에 표시되지 않습니다.

```html
<div class="row">
  <span class="yr">2027.02</span><span class="who">Gildong Hong <span class="ko" lang="ko">홍길동</span></span>
  <span class="deg">M.S.</span><span class="now">확인된 현재 소속</span>
</div>
```

## 4. 모집·프로젝트·사진·CV

- 모집: `index.html`의 `#recruit-open`(안내 띠)과 `#recruit-modal`을 함께 확인합니다. 포스터 파일 경로도 갱신합니다.
- 과제: `projects.html`에서 현재/완료 상태, 기간, 집계 수를 맞춥니다. 지원부처·전문기관·발주기관·지원기관은 서로 다른 역할이므로 한 라벨로 통일하지 않습니다.
- 사진: `photos.html` 해당 연도에 추가하고 `.year-count`를 맞춥니다. 사진 설명·날짜는 확인된 정보로 작성합니다.
- CV: 재생성한 PDF의 페이지 나눔과 링크를 확인한 뒤 `assets/cv/kwon-cv.pdf`를 갱신합니다. HTML 서지 형식만 수정하는 작업에서 PDF를 덮어쓰지 않습니다. 원본은 `CV_dhkwon` 저장소이고, 개인 홈페이지의 `assets/kwon-cv.pdf`와 항상 같은 파일이어야 합니다.

## 5. 검증과 배포

```bash
python3 -m http.server 8000
# http://localhost:8000 에서 확인
```

- [ ] 기존 항목·ID·저자 순서·역할·날짜 정밀도가 의도 없이 바뀌지 않았는가?
- [ ] 논문 제목 변경을 출판사 근거와 대조했는가?
- [ ] 논문을 고쳤다면 CV 저장소의 생성 도구를 `--check`로 실행해 통과했는가?
- [ ] 논문 총계·탭 숫자·메인 hero-kpi가 일치하는가?
- [ ] News 행 수·날짜·필터·“최근 소식” 표시가 일치하는가?
- [ ] 메인 새 소식·최근 학회 논문과 Research의 중복 제목·링크가 일치하는가?
- [ ] 멤버 그룹 수·ID·이미지·외부 링크가 맞는가?
- [ ] 데스크톱/모바일에서 줄바꿈과 가로 넘침을 확인했는가?
- [ ] 논문 탭 반복 전환, News 필터, 모바일 메뉴 열기/닫기와 Escape가 동작하는가?
- [ ] 콘솔 오류와 깨진 내부 링크를 확인했는가?
- [ ] 배포가 허용된 작업이면 변경 파일 검토·커밋 후 main에 반영했는가?
- [ ] GitHub Pages 배포 결과와 실제 서비스 파일을 확인했는가?

기존 작성일: 2026.05.19 · 구현 대조 갱신: 2026.12.29

