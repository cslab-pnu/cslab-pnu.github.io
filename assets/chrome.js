// CSLab 공통 헤더(위쪽 검은 띠)와 푸터. 모든 페이지가 사용합니다.
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const home = document.body.classList.contains('home');
  const nav = [
    ['members.html', 'Members'],
    ['research.html', 'Research'],
    ['publications.html', 'Publications'],
    ['news.html', 'News'],
    ['photos.html', 'Photos'],
    ['index.html#recruit-open', 'Recruiting'],
  ].map(([href, label]) =>
    `<a href="${href}"${href === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');

  // 메인이 아닌 페이지는 모바일에서 가로 로고(.wide)를 씁니다.
  const logo = '<img class="mark" src="assets/cslab-mark-white.png" width="800" height="974" alt="">'
    + '<span class="lockup"><img class="word" src="assets/cslab-word-white.png" width="569" height="91" alt="">'
    + '<span class="name">Computer Security Laboratory, PNU</span></span>'
    + (home ? '' : '<img class="wide" src="assets/cslab-horizontal-white.png" width="713" height="140" alt="">');

  const header = document.getElementById('site-header');
  header.innerHTML = `
    <a class="brand" href="index.html" aria-label="CSLAB home">${logo}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Main menu">${nav}</nav>`;

  document.getElementById('site-footer').innerHTML = `
    <div class="row">
      <span>© 2026 Computer Security Lab, Pusan National University<br>Room 703, IT Building (Bldg. 102), 2 Busandaehak-ro 63beon-gil, Geumjeong-gu, Busan, Republic of Korea</span>
      <span>051-510-2874<br><a class="js-email" data-u="CSLAB" data-d="pnucslab.com"></a></span>
    </div>`;

  // 모바일 메뉴
  const btn = header.querySelector('.menu-btn');
  const toggle = open => {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  };
  btn.addEventListener('click', () => toggle(!document.body.classList.contains('nav-open')));
  header.querySelectorAll('.site-nav a').forEach(a => a.addEventListener('click', () => toggle(false)));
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
