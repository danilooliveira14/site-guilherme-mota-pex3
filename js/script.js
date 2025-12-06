// script.js — Lightbox + carrossel simples e robusto
document.addEventListener('DOMContentLoaded', () => {
  const images = Array.from(document.querySelectorAll('.masonry-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  if (!images.length) return; // nada a fazer

  let currentIndex = 0;

  // cria um array de src das imagens (suporta <img> direto em .masonry-item ou .masonry-item sendo <img>)
  const imgSrcList = images.map(el => {
    if (el.tagName === 'IMG') return el.src;
    const imgInside = el.querySelector('img');
    return imgInside ? imgInside.src : el.src || '';
  });

  // abre lightbox
  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = imgSrcList[currentIndex];
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    // bloquear scroll da página (opcional)
    document.body.style.overflow = 'hidden';
    // foco para acessibilidade
    closeBtn.focus();
  }

  // fecha lightbox
  function closeLightbox() {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // mostrar imagem atual
  function showImage() {
    lightboxImg.src = imgSrcList[currentIndex];
  }

  // eventos de clique nas thumbnails
  images.forEach((thumb, i) => {
    thumb.addEventListener('click', (e) => {
      // se o thumb for um elemento que contém <img>, evita problemas
      openLightbox(i);
    });
  });

  // botões
  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % imgSrcList.length;
    showImage();
  });
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + imgSrcList.length) % imgSrcList.length;
    showImage();
  });

  // fechar ao clicar fora da imagem
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // teclado: Esc fecha, ← → navegam
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % imgSrcList.length;
      showImage();
    }
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + imgSrcList.length) % imgSrcList.length;
      showImage();
    }
  });

  // preloading simples da próxima imagem (melhora sensação)
  function preload(index) {
    const src = imgSrcList[index];
    if (!src) return;
    const i = new Image();
    i.src = src;
  }
  // sempre preload próxima e anterior quando mostra imagem
  const origShowImage = showImage;
  showImage = function() {
    origShowImage();
    preload((currentIndex + 1) % imgSrcList.length);
    preload((currentIndex - 1 + imgSrcList.length) % imgSrcList.length);
  };

});
