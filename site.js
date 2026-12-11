/* «Переслать прайс руководителю»: на телефоне – меню «Поделиться», на компьютере – копия ссылки */
(function () {
  document.querySelectorAll('.js-share').forEach(function (b) {
    var note = b.parentNode.parentNode.querySelector('.ledger__done') || b.parentNode.querySelector('.ledger__done');
    b.addEventListener('click', function () {
      var url = location.href.split('#')[0] + (b.getAttribute('data-target') || '');
      var data = { title: 'Кластер Чистоты – цены на уборку', text: 'Клининг в Домодедове: услуги и цены', url: url };
      function done(msg) { if (note) note.textContent = msg; }
      if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { done('Ссылка скопирована – вставьте её в письмо или чат.'); },
          function () { done('Ссылка: ' + url); });
      } else { done('Ссылка: ' + url); }
    });
  });
})();

/* мобильная панель появляется, когда кнопки первого экрана ушли из вида, и прячется у контактов */
(function () {
  var dock = document.querySelector('.dock'), hero = document.querySelector('.hero .actions'), end = document.querySelector('#kontakty');
  if (!dock || !hero || !('IntersectionObserver' in window)) { if (dock) dock.classList.add('on'); return; }
  var heroOut = false, endIn = false;
  function set() { dock.classList.toggle('on', heroOut && !endIn); }
  new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; set(); }).observe(hero);
  new IntersectionObserver(function (e) { endIn = e[0].isIntersecting; set(); }).observe(end);
})();
