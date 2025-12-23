// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // 1. Menu Hamburguer
    const menuHamburguer = document.getElementById('menuHamburguer');
    const menuPrincipal = document.getElementById('menuPrincipal');
    
    menuHamburguer.addEventListener('click', () => {
        menuPrincipal.classList.toggle('ativo');
        menuHamburguer.classList.toggle('ativo');
        
        // Previne scroll quando menu está aberto
        if (menuPrincipal.classList.contains('ativo')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });
    
    // 2. Fecha menu ao clicar em um link
    document.querySelectorAll('.menu-principal a').forEach(link => {
        link.addEventListener('click', () => {
            menuPrincipal.classList.remove('ativo');
            menuHamburguer.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        });
    });
    
    // 3. Header que muda ao rolar
    window.addEventListener('scroll', () => {
        const cabecalho = document.getElementById('cabecalho');
        if (window.scrollY > 50) {
            cabecalho.classList.add('scrolled');
        } else {
            cabecalho.classList.remove('scrolled');
        }
    });
    
    // 4. Botão de reserva
    document.querySelector('.btn-reserva').addEventListener('click', () => {
        alert('Redirecionando para sistema de reservas...');
        // window.location.href = 'reservas.html';
    });
    
    // 5. Detecta clique fora do menu para fechar (mobile)
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = menuPrincipal.contains(event.target);
        const isClickOnHamburger = menuHamburguer.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger && 
            window.innerWidth <= 768 && 
            menuPrincipal.classList.contains('ativo')) {
            
            menuPrincipal.classList.remove('ativo');
            menuHamburguer.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        }
    });
    
    // 6. Fecha menu ao redimensionar a janela
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            menuPrincipal.classList.remove('ativo');
            menuHamburguer.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        }
    });
});