# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## 개요

부산대학교 컴퓨터보안연구실(CSLab @ PNU, 권동현 교수)의 순수 정적 HTML 사이트입니다. 빌드 도구·패키지 매니저는 없으며 GitHub Pages로 서비스됩니다. main에 반영하면 배포가 시작되므로 배포가 허용된 작업인지 먼저 확인합니다.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 콘텐츠 갱신

논문·뉴스·멤버·모집 등 콘텐츠를 변경하기 전에 **UPDATE_GUIDE.md**를 읽습니다. 현재 DOM 템플릿, 출처 확인, ID·집계 규칙과 검증 목록은 이 파일을 기준으로 합니다.

- 논문 기준 목록: `CV_dhkwon` 저장소의 `data/publications.json`. `publications.html`의 논문 목록은 여기서 생성하므로 직접 고치지 않습니다 (UPDATE_GUIDE.md 1.1)
- 특허 기준 목록: `publications.html`
- 멤버 기준 목록: `members.html`
- 전체 뉴스 기록: `news.html`
- 메인 요약: `index.html`의 `.hero-news`(새 소식), `.recent-papers`(최근 학회 논문), `.hero-kpi`(편수)
- 대표 논문 링크: `research.html`

자주 틀리는 부분:

- 논문은 `.pbadges` 구조를 사용합니다. 예전 `.pvenue` 템플릿을 복사하지 않습니다.
- 논문 링크 이름은 **Paper / Code**입니다. 출판사 안내 페이지에 PDF라고 표시하지 않습니다.
- 탭 총계와 배지 집계는 스크립트가 계산하지만 초기 탭 숫자와 메인 hero-kpi 숫자는 정적 HTML도 갱신해야 합니다.
- `.year-head .summary`는 숨겨져 있습니다. 현재 상단 stats 박스는 없으므로 남은 CSS를 실제 UI로 착각하지 않습니다.
- 제목·저자 철자·저자 역할은 논문별 출판사 근거를 확인합니다. 프로필과 논문 간 표기 차이를 기계적으로 덮어쓰지 않습니다.
- 뉴스 날짜는 사건 발생일이며 “최근 소식”은 가장 최근 뉴스 날짜입니다. 사이트 편집일과 구분합니다.

## 언어

화면에 보이는 글은 영문입니다. 한글 논문·특허의 서지(제목·저자·학술지명), 수상·장학금 이름, 과제명은 한글 원문을 유지하고 `lang="ko"`를 붙입니다. 구성원은 영문명을 앞에 쓰고 한글 이름을 작게 함께 적습니다. 코드 주석과 관리 문서는 한글입니다.

메인 제목은 `We build secure computing systems`입니다. 새 영문 글도 짧고 평이하게 쓰고 과장된 홍보 문구를 피합니다. 연구원 영문 이름은 논문에 쓰는 표기를 따릅니다.

## 함께 고치는 저장소

세 저장소가 같은 내용을 나누어 씁니다. 하나를 바꾸면 나머지도 확인합니다.

| 내용 | 원본 | 함께 바뀌는 곳 |
|---|---|---|
| 논문 | `CV_dhkwon`의 `data/publications.json` | 이 저장소의 `publications.html`, 개인 홈페이지, CV (생성 도구) |
| CV PDF | `CV_dhkwon` | 이 저장소의 `assets/cv/kwon-cv.pdf`, 개인 홈페이지의 `assets/kwon-cv.pdf` |
| 연구 분야 이름·순서·`id` | 이 저장소의 `research.html` | `index.html`, 개인 홈페이지 |
| 강조색 `#c8102e` | 이 저장소의 `assets/site.css` | 개인 홈페이지, CV |

## 아키텍처

1. 메인을 포함한 모든 페이지를 `assets/site.css` 하나로 꾸미고, `assets/chrome.js`가 위쪽 검은 띠(로고·메뉴)과 푸터, 모바일 메뉴를 주입합니다. 페이지별 인라인 스타일은 두지 않습니다.
2. 메뉴는 `assets/chrome.js`의 `nav` 배열 한 곳에서만 바꿉니다.
3. 데스크톱의 검은 띠는 모든 페이지에서 같고, 왼쪽에 로고, 오른쪽에 메뉴를 둡니다. 띠 안쪽과 본문은 최대 너비(`--page`) 안에서 화면 가운데에 옵니다. 모바일에서는 `body.home`인 메인만 큰 로고를 쓰고 나머지는 가로 로고를 씁니다. `projects.html`은 남아 있지만 메뉴에는 없습니다.
4. 흑백 바탕에 강조색은 빨강 하나(`--red`, 마우스를 올리면 `--red-dark`)이며 라이트 테마만 있습니다. 빨강은 구획선, 현재 메뉴·탭·필터, 모집 띠, 학회·저널 약칭, 수상 표시, 논문 링크 버튼에 씁니다. 학회 등급은 검은색 보통 굵기입니다. 다른 강조색·배지 배경·둥근 카드·세리프 이탤릭·장식 번호를 넣지 않습니다. 사진은 컬러로 둡니다.
5. 이메일은 `<a class="js-email" data-u="로컬파트" data-d="도메인">` 형태로 작성합니다. 런타임에 주소를 조립하므로 평문 mailto를 새로 복사하지 않습니다.

## 자원과 보존 대상

- `assets/home/`: 메인 단체사진. 교체 방법은 UPDATE_GUIDE.md 2.1을 따릅니다.
- `assets/researchers/<한글이름>.jpg`: 멤버 사진.
- `assets/cv/kwon-cv.pdf`: 교수 CV. `CV_dhkwon`에서 빌드하며 개인 홈페이지에도 같은 파일을 둡니다. HTML 서지 형식 변경만으로 덮어쓰지 않습니다.
- `uploads/`: 원본 모음. 화면이 실제 참조하는 것은 주로 assets입니다.
- index_light.html은 기본 갱신 대상이 아닙니다.
- CSLAB Webpage.html, CSLAB Webpage (Light).html, CSLab-PNU.html, cslab-standalone.html은 30MB급 오프라인 스냅샷입니다. 전체 파일을 무분별하게 읽거나 검색하지 않습니다. 일상적인 콘텐츠 갱신 대상이 아닙니다.

수정 후 UPDATE_GUIDE.md의 검증 목록을 적용합니다. 배포 시 원격 커밋, GitHub Pages 결과와 실제 서비스 파일을 확인합니다.

