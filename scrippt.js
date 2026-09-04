// Alternar Modo Escuro
const themeToggleBtn = document.getElementById('toggle-theme');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = 'Modo Claro';
    } else {
        themeToggleBtn.textContent = 'Modo Escuro';
    }
});

// Contador de Curtidas
const likeBtn = document.getElementById('like-btn');
const likeCount = document.getElementById('like-count');

let likes = 0;

likeBtn.addEventListener('click', () => {
    likes++;
    likeCount.textContent = likes;
});