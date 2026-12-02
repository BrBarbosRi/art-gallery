document.addEventListener('DOMContentLoaded', () => {
    const img = document.getElementById('gallery-image');
    document.querySelectorAll('.button-container button')
      .forEach(btn => {
        btn.addEventListener('click', () => {
          const filename = btn.getAttribute('data-img');
          img.src = `assets/img/${filename}`;
        });
      });
  });
  