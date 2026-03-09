document.addEventListener('DOMContentLoaded', function () {
    // nav toggle for small screens
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.querySelector('.nav');
    navToggle && navToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // image modal
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('modal-image');
    const modalClose = document.getElementById('modal-close');

    document.querySelectorAll('.thumbs img').forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modalImg.alt = img.alt || '';
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    function closeModal() {
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
    }

    modalClose && modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});
