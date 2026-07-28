// =========================================================
// script.js — iFixPro Instabio
// JavaScript simples, sem bibliotecas externas.
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // Atualiza o ano no rodapé automaticamente
  const anoAtual = document.getElementById('ano-atual');
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  // Garante que todos os cards de link abram em nova aba,
  // mesmo que o atributo target seja removido/alterado no futuro.
  const linkCards = document.querySelectorAll('.link-card');

  linkCards.forEach((card) => {
    card.addEventListener('click', (evento) => {
      const url = card.getAttribute('href');
      if (!url) return;

      evento.preventDefault();
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

});
