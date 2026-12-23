/* Seliana Psicología. La web funciona sin este archivo: aquí solo se cargan
   los calendarios de citas cuando la persona los pide. */
(() => {
  'use strict';

  const abrirAgenda = (agenda, llevarFoco) => {
    const hueco = agenda.querySelector('.agenda__hueco');
    if (hueco.firstElementChild) return;
    const boton = agenda.querySelector('[data-agenda]');
    const marco = document.createElement('iframe');
    marco.src = boton.href;
    marco.title = boton.dataset.agenda;
    marco.tabIndex = 0;
    hueco.append(marco);
    boton.closest('.agenda__acciones').querySelector('.agenda__externo').hidden = false;
    boton.hidden = true;
    if (llevarFoco) marco.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-agenda]');
    if (!boton || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    abrirAgenda(boton.closest('.agenda'), true);
  });

  // «Pedir cita con Alberto» llega con #alberto: se abre directamente su agenda.
  const pedida = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (pedida && pedida.matches('.agenda')) abrirAgenda(pedida, false);
})();
