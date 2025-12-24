document.getElementById('btnMensagem').addEventListener('click', () => {
  document.getElementById('mensagem').textContent =
    'Obrigado por escolher nossa agência de viagens!';
});

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('ativo');
  });
});

document.getElementById('btnMenu').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('active');
});

document.getElementById('btnTema').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
