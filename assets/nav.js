(function () {
  var works = [
    { file: 'index.html',     num: '01', label: 'Relocation / Migration' },
    { file: 'apple.html',     num: '02', label: 'Final Show' },
    { file: 'identity.html',  num: '03', label: 'Identity' },
    { file: 'dragqueen.html', num: '04', label: 'Drag Queen' },
    { file: 'body.html',      num: '05', label: 'Body' }
  ];
  var path = location.pathname.split('/').pop() || 'index.html';
  var items = works.map(function (w) {
    var active = w.file === path ? ' active' : '';
    return '<li><a href="' + w.file + '"' + active + '><span class="num">' + w.num + '</span><span>' + w.label + '</span></a></li>';
  }).join('');
  var aboutActive = path === 'about.html' ? ' active' : '';
  document.getElementById('sidebar').innerHTML =
    '<div class="brand">Your Name</div>' +
    '<div class="brand-sub">Portfolio · 2026</div>' +
    '<p class="nav-label">Works</p>' +
    '<ul class="nav-list">' + items + '</ul>' +
    '<div class="nav-footer">' +
      '<p class="nav-label">Info</p>' +
      '<a href="about.html"' + aboutActive + '>About &amp; contact</a>' +
      '<div class="mail">Liyuxuan7033@gmail.com</div>' +
    '</div>';
})();
