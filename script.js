document.addEventListener('DOMContentLoaded', () => {
    // Seleciona o botão e o menu
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.navbar .menu');

    // 1. Função para abrir e fechar o menu ao clicar no ícone
    menuToggle.addEventListener('click', () => {
        // Alterna a classe 'active' para mostrar/esconder o menu
        menu.classList.toggle('active'); 
    });

    // 2. Opcional: Fechar o menu ao clicar em um link (navegação)
    const menuLinks = document.querySelectorAll('.navbar .menu li a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Verifica se o menu está ativo antes de fechar
            if (menu.classList.contains('active')) {
                menu.classList.remove('active');
            }
        });
    });
});