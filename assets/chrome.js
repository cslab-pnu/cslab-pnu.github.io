// CSLab 공통 헤더(왼쪽 검은 면)와 푸터. 모든 페이지가 사용합니다.
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const home = document.body.classList.contains('home');
  const nav = [
    ['members.html', 'Members'],
    ['research.html', 'Research'],
    ['projects.html', 'Projects'],
    ['publications.html', 'Publications'],
    ['news.html', 'News'],
    ['photos.html', 'Photos'],
    ['index.html#recruit-open', '연구원 모집'],
  ].map(([href, label]) =>
    `<a href="${href}"${href === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');

  const logo = home
    ? '<img src="assets/cslab-mark-white.png" width="800" height="973" alt="CSLAB 로고">'
    : '<img src="assets/cslab-landscape-white.png" width="800" height="235" alt="CSLAB, Computer Security Laboratory">';

  const header = document.getElementById('site-header');
  header.innerHTML = `
    <a class="rail-logo" href="index.html" aria-label="CSLAB 홈">${logo}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="rail-nav">메뉴</button>
    <p class="rail-name">부산대학교<br>컴퓨터보안연구실<small>Computer Security Laboratory, PNU</small></p>
    <nav class="rail-nav" id="rail-nav" aria-label="주 메뉴">${nav}</nav>
    <p class="rail-foot">IT관(102동) 703호<br>051-510-2874<br><a class="js-email" data-u="CSLAB" data-d="pnucslab.com"></a></p>`;

  document.getElementById('site-footer').innerHTML = `
    <div class="row">
      <span>© 2026 Computer Security Lab, Pusan National University<br>부산광역시 금정구 부산대학로63번길 2, IT관(102동) 703호</span>
      <span>051-510-2874<br><a class="js-email" data-u="CSLAB" data-d="pnucslab.com"></a></span>
    </div>`;

  // 모바일 메뉴
  const btn = header.querySelector('.menu-btn');
  const toggle = open => {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? '닫기' : '메뉴';
  };
  btn.addEventListener('click', () => toggle(!document.body.classList.contains('nav-open')));
  header.querySelectorAll('.rail-nav a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { toggle(false); btn.focus(); }
  });

  // 이메일 주소 조립: 수집 봇을 피하려고 HTML에는 data-u, data-d로 나누어 적습니다.
  document.querySelectorAll('.js-email').forEach(el => {
    const { u, d } = el.dataset;
    if (!u || !d) return;
    const addr = u + String.fromCharCode(64) + d;
    if (el.tagName === 'A') el.href = 'mai' + 'lto:' + addr;
    if (!el.textContent.trim()) el.textContent = addr;
  });
})();
