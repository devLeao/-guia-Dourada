// Smooth scroll helper
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Banner references
const banner = document.getElementById('banner');
const bTitle = document.getElementById('banner-title');
const bSubtitle = document.getElementById('banner-subtitle');
const bButton = document.getElementById('banner-btn');

// Save original
const original = {
  bg: getComputedStyle(banner).getPropertyValue('--bg'),
  title: bTitle.textContent,
  sub: bSubtitle.textContent,
  btnTxt: bButton.textContent,
  btnHref: bButton.getAttribute('href'),
};

// Professores
const professores = [
  { nome: "Prof. João", resumo: "CREF ativo. 10 anos de base e performance.", foto: "professor1.jpg" },
  { nome: "Profa. Maria", resumo: "Especialista em fundamentos e psicomotricidade.", foto: "professor2.jpg" },
  { nome: "Prof. Bruno", resumo: "Periodização tática e desenvolvimento físico.", foto: "professor3.jpg" },
];
let indexProfessor = 0;
function trocarProfessor(d) {
  indexProfessor = (indexProfessor + d + professores.length) % professores.length;
  const p = professores[indexProfessor];
  document.getElementById('professor-text').innerHTML = `
    <h3>${p.nome}</h3>
    <p>${p.resumo}</p>
    <ul class="list-check">
      <li>CREF ativo</li>
      <li>Metodologia por níveis</li>
      <li>Relatórios de evolução</li>
    </ul>`;
  document.getElementById('professor-image').innerHTML = `<img src="${p.foto}" alt="${p.nome} com atletas" loading="lazy" />`;
}

// Quadras
const quadras = [
  { titulo: "Quadra Society", imagem: "quadra1.jpg" },
  { titulo: "Quadra Futsal", imagem: "quadra2.jpg" },
  { titulo: "Campo Grama Sintética", imagem: "quadra3.jpg" },
];
let indexQuadra = 0;
function trocarQuadra(d) {
  indexQuadra = (indexQuadra + d + quadras.length) % quadras.length;
  const q = quadras[indexQuadra];
  document.getElementById('quadra-image').src = q.imagem;
  document.getElementById('quadra-image').alt = q.titulo;
  document.getElementById('quadra-title').textContent = q.titulo;
}

// Navegação / páginas internas
const paginaExtra = document.getElementById('pagina-extra');
function mostrarPagina(pagina) {
  document.getElementById('main').hidden = true;
  paginaExtra.hidden = false;

  if (pagina === 'escolinha') {
    banner.style.setProperty('--bg', "url('escolinha-foto.jpg')");
    bTitle.textContent = 'Escolinha Águia Dourada';
    bSubtitle.textContent = 'Onde os pequenos craques começam a brilhar!';
    bButton.textContent = 'Saiba mais';
    bButton.setAttribute('href', '#pagina-extra');

    paginaExtra.innerHTML = `
      <section class="content section-pad">
        <div class="container">
          <h2>Escolinha Águia Dourada</h2>
          <img src="escolinha.jpg" alt="Turmas da escolinha Águia Dourada" class="img-full" style="margin-bottom:20px;" loading="lazy">
          <p>Treinos de Futsal e Society para Sub-6 até Sub-15</p>

          <div class="horarios">
            <table>
              <thead>
                <tr>
                  <th>Dias</th>
                  <th>Horários</th>
                  <th>Nível</th>
                  <th>Professor(a)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Terça</td><td>14:15 – 15:15</td><td>09 e 10 anos</td><td>Bruno</td></tr>
                <tr><td>Terça</td><td>15:15 – 16:15</td><td>11 e 12 anos</td><td>Ítalo</td></tr>
                <tr><td>Terça</td><td>17:30 – 18:30</td><td>13 e 14 anos</td><td>Walisson</td></tr>
                <tr><td>Quarta</td><td>09:00 – 10:00</td><td>09 e 10 anos</td><td>Geovana</td></tr>
                <tr><td>Quarta</td><td>16:00 – 17:00</td><td>09 e 10 anos</td><td>Jacaré</td></tr>
                <tr><td>Quarta</td><td>17:00 – 18:00</td><td>11 e 12 anos</td><td>Bruno</td></tr>
                <tr><td>Quinta</td><td>14:15 – 15:15</td><td>09 e 10 anos</td><td>Ítalo</td></tr>
                <tr><td>Quinta</td><td>15:15 – 16:15</td><td>11 e 12 anos</td><td>Walisson</td></tr>
                <tr><td>Quinta</td><td>17:30 – 18:30</td><td>13 e 14 anos</td><td>Geovana</td></tr>
              </tbody>
            </table>
          </div>

          <a href="https://wa.me/SEUNUMEROWHATSAPP" target="_blank" class="btn" style="margin-top:16px">
            <i class="fab fa-whatsapp"></i> Agendar Aula Experimental
          </a>
        </div>
      </section>`;
    return;
  }

  if (pagina === 'sub20') {
    banner.style.setProperty('--bg', "url('sub20-foto.jpg')");
    bTitle.textContent = 'EQUIPE SUB-20';
    bSubtitle.textContent = 'Preparados para o próximo nível!';
    bButton.textContent = 'Veja Sub-20';
    bButton.setAttribute('href', '#pagina-extra');

    paginaExtra.innerHTML = `
      <section class="content section-pad">
        <div class="container">
          <h2>Time Sub-20</h2>
          <img src="sub20.jpg" alt="Equipe Sub-20 em treino" class="img-full" style="margin-bottom:20px;" loading="lazy">
          <p>Treino aos sábados, das 16:00 às 18:00 na quadra de Futsal.</p>
          <a href="https://wa.me/SEUNUMEROWHATSAPP" target="_blank" class="btn" style="margin-top:16px">
            <i class="fab fa-whatsapp"></i> Agendar Avaliação
          </a>
        </div>
      </section>`;
    return;
  }

  if (pagina === 'feminino') {
    banner.style.setProperty('--bg', "url('feminino-foto.jpg')");
    bTitle.textContent = 'TIME FEMININO';
    bSubtitle.textContent = 'Força, técnica e paixão em campo!';
    bButton.textContent = 'Confira o Feminino';
    bButton.setAttribute('href', '#pagina-extra');

    paginaExtra.innerHTML = `
      <section class="content section-pad">
        <div class="container">
          <h2>Time Feminino</h2>
          <img src="feminino.jpg" alt="Time feminino posando para foto" class="img-full" style="margin-bottom:20px;" loading="lazy">
          <p>Treinos às sextas, das 19:00 às 21:00.</p>
          <a href="https://wa.me/SEUNUMEROWHATSAPP" target="_blank" class="btn" style="margin-top:16px">
            <i class="fab fa-whatsapp"></i> Agendar Avaliação
          </a>
        </div>
      </section>`;
    return;
  }
}

// Reverter
function voltarInicio() {
  banner.style.setProperty('--bg', original.bg);
  bTitle.textContent = original.title;
  bSubtitle.textContent = original.sub;
  bButton.textContent = original.btnTxt;
  bButton.setAttribute('href', original.btnHref);

  paginaExtra.hidden = true;
  document.getElementById('main').hidden = false;
}

// Menu mobile
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

// Header effect on scroll
window.addEventListener('scroll', () => {
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 8);
});

// AOS
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) AOS.init({ duration: 800, once: true });
  if (window.Swiper) {
    new Swiper('.swiper', {
      slidesPerView: 1,
      spaceBetween: 16,
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
    });
  }

  // Pills -> mostrarPagina
  document.querySelectorAll('.pill[data-page]').forEach(btn => {
    btn.addEventListener('click', () => mostrarPagina(btn.dataset.page));
  });

  // Form fake submit (frontend only)
  const form = document.getElementById('contato-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = form.querySelector('.form-feedback');
    fb.textContent = 'Mensagem enviada! Em breve entraremos em contato.';
    form.reset();
  });
});
