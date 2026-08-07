document.addEventListener('DOMContentLoaded', () => {
  const modal = document.createElement('div');
  modal.id = 'image-modal';
  modal.className = 'modal';
  modal.innerHTML = `
    <span class="modal-close" aria-label="Fechar imagem">&times;</span>
    <img class="modal-content" id="modal-img" alt="Imagem Ampliada">
    <div id="modal-caption"></div>
  `;
  document.body.appendChild(modal);

  const modalImg = document.getElementById('modal-img');
  const captionText = document.getElementById('modal-caption');
  const closeModal = modal.querySelector('.modal-close');

  const images = document.querySelectorAll('.project-thumb, .hero-card-image img, .about-image img, .album-card img');

  images.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      modal.style.display = 'flex';
      modalImg.src = img.src;
      const projectCard = img.closest('.project-card');
      const albumCard = img.closest('.album-card');

      if (projectCard) {
        const title = projectCard.querySelector('h3')?.innerText || '';
        const desc = projectCard.querySelector('p')?.innerText || img.alt || '';
        captionText.innerHTML = `<strong>${title}</strong><br>${desc}`;
      } else if (albumCard) {
        const caption = albumCard.querySelector('figcaption')?.innerText || img.alt || '';
        captionText.innerText = caption;
      } else {
        captionText.innerText = img.alt || '';
      }
    });
  });

  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const fullName = contactForm.querySelector('input[name="fullname"]')?.value.trim();
      const email = contactForm.querySelector('input[name="email"]')?.value.trim();
      const phone = contactForm.querySelector('input[name="phone"]')?.value.trim();

      if (!fullName || !email || !phone) {
        alert('Por favor, preencha o nome completo, e-mail e telefone antes de enviar.');
        return;
      }

      alert('Cadastro enviado com sucesso! Em breve entraremos em contato.');
      contactForm.reset();
    });
  }

  const openWhatsapp = document.getElementById('openWhatsapp');
  const closeWhatsapp = document.getElementById('closeWhatsapp');
  const whatsappPanel = document.getElementById('whatsappPanel');

  if (openWhatsapp && closeWhatsapp && whatsappPanel) {
    openWhatsapp.addEventListener('click', () => {
      whatsappPanel.classList.toggle('hidden');
      whatsappPanel.setAttribute('aria-hidden', whatsappPanel.classList.contains('hidden').toString());
      openWhatsapp.classList.add('clicked');
    });
    openWhatsapp.addEventListener('animationend', () => {
      openWhatsapp.classList.remove('clicked');
    });

    closeWhatsapp.addEventListener('click', () => {
      whatsappPanel.classList.add('hidden');
      whatsappPanel.setAttribute('aria-hidden', 'true');
    });
  }
});
