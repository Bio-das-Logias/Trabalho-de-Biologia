const popup = document.getElementById('popup-card');
const pTitle = document.getElementById('popup-title');
const pText = document.getElementById('popup-text');
const items = document.querySelectorAll('.doenca-item');

items.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const title = item.getAttribute('data-title');
        const info = item.getAttribute('data-info');
        
        pTitle.innerText = title;
        pText.innerText = info;
        
        popup.classList.add('active');
    });

    item.addEventListener('mousemove', (e) => {
        let x = e.clientX + 25;
        let y = e.clientY + 25;

        // Ajuste para não sair da tela na direita
        if (x + popup.offsetWidth > window.innerWidth) {
            x = e.clientX - popup.offsetWidth - 25;
        }

        // Ajuste para não sair da tela em baixo
        if (y + popup.offsetHeight > window.innerHeight) {
            y = e.clientY - popup.offsetHeight - 25;
        }

        popup.style.left = x + 'px';
        popup.style.top = y + 'px';
    });

    item.addEventListener('mouseleave', () => {
        popup.classList.remove('active');
    });
});
