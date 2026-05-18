const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// Animated counters
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;

    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    el.textContent =
      Math.floor(current) +
      (el.dataset.target === '99' ? '%' : '+');

  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('[data-target]').forEach(animateCounter);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');

if (statsBar) statsObserver.observe(statsBar);

// Header shrink on scroll
window.addEventListener('scroll', () => {
  document.querySelector('header').style.padding =
    window.scrollY > 60 ? '12px 64px' : '18px 64px';
});

// Active nav link
const sections = document.querySelectorAll('section[id], div.stats-bar');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {

  let current = '';

  document.querySelectorAll('section[id]').forEach(s => {
    if (window.scrollY >= s.offsetTop - 100)
      current = s.id;
  });

  navLinks.forEach(a => {
    a.classList.remove('active');

    if (
      a.getAttribute('href') === '#' + current ||
      (current === '' && a.getAttribute('href') === '#')
    ) {
      a.classList.add('active');
    }
  });
});


// ==========================
// API CEP
// ==========================

const cepInput = document.getElementById("cep");
const enderecoInput = document.getElementById("endereco");

cepInput.addEventListener("blur", async () => {

  const cep = cepInput.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    enderecoInput.value = "CEP inválido";
    return;
  }

  try {

    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    const dados = await resposta.json();

    if (dados.erro) {
      enderecoInput.value = "CEP não encontrado";
      return;
    }

    enderecoInput.value = dados.logradouro;

  } catch (erro) {

    enderecoInput.value = "Erro ao buscar CEP";
    console.error(erro);

  }

});