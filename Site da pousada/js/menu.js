/**
 * MENU.JS
 * Contém toda a lógica do menu responsivo
 * Inclui hambúrguer, dropdowns e comportamentos mobile
 */

// Variáveis globais do menu
let menuHamburguer = null;
let menuPrincipal = null;
let menuAberto = false;

/**
 * Inicializa o sistema de menu
 */
function initMenu() {
    // Seleciona elementos
    menuHamburguer = document.getElementById('menuHamburguer');
    menuPrincipal = document.getElementById('menuPrincipal');
    
    // Verifica se os elementos existem
    if (!menuHamburguer || !menuPrincipal) {
        console.warn('Elementos do menu não encontrados');
        return;
    }
    
    // Configura eventos
    configurarEventosMenu();
    
    console.log('Sistema de menu inicializado');
}

/**
 * Configura todos os eventos relacionados ao menu
 */
function configurarEventosMenu() {
    // 1. Evento do botão hambúrguer
    menuHamburguer.addEventListener('click', toggleMenu);
    
    // 2. Fecha menu ao clicar em links
    document.querySelectorAll('.menu-principal a').forEach(link => {
        link.addEventListener('click', fecharMenu);
    });
    
    // 3. Fecha menu ao clicar fora (apenas mobile)
    document.addEventListener('click', fecharMenuFora);
    
    // 4. Fecha menu ao redimensionar para desktop
    window.addEventListener('resize', ajustarMenuResize);
    
    // 5. Tecla ESC fecha o menu
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && menuAberto) {
            fecharMenu();
        }
    });
}

/**
 * Alterna entre abrir e fechar o menu
 */
function toggleMenu() {
    if (menuAberto) {
        fecharMenu();
    } else {
        abrirMenu();
    }
}

/**
 * Abre o menu mobile
 */
function abrirMenu() {
    menuPrincipal.classList.add('ativo');
    menuHamburguer.classList.add('ativo');
    document.body.style.overflow = 'hidden';
    menuAberto = true;
    
    // Foco acessibilidade no primeiro link
    setTimeout(() => {
        const primeiroLink = menuPrincipal.querySelector('a');
        if (primeiroLink) primeiroLink.focus();
    }, 100);
    
    console.log('Menu aberto');
}

/**
 * Fecha o menu mobile
 */
function fecharMenu() {
    menuPrincipal.classList.remove('ativo');
    menuHamburguer.classList.remove('ativo');
    document.body.style.overflow = 'auto';
    menuAberto = false;
    
    // Retorna foco para o botão hambúrguer
    menuHamburguer.focus();
    
    console.log('Menu fechado');
}

/**
 * Fecha o menu ao clicar fora (apenas mobile)
 */
function fecharMenuFora(event) {
    if (!menuAberto || window.innerWidth > 768) return;
    
    const cliqueNoMenu = menuPrincipal.contains(event.target);
    const cliqueNoBotao = menuHamburguer.contains(event.target);
    
    if (!cliqueNoMenu && !cliqueNoBotao) {
        fecharMenu();
    }
}

/**
 * Ajusta o menu quando redimensiona a janela
 */
function ajustarMenuResize() {
    // Se estiver em desktop e menu aberto, fecha
    if (window.innerWidth > 768 && menuAberto) {
        fecharMenu();
    }
}

// Expõe funções para debug (opcional)
if (typeof window !== 'undefined') {
    window.menuController = {
        abrirMenu,
        fecharMenu,
        toggleMenu,
        isAberto: () => menuAberto
    };
}