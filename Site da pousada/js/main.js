/**
 * MAIN.JS
 * Ponto de entrada principal da aplicação
 * Centraliza a inicialização de todos os módulos
 */

// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - Inicializando aplicação...');
    
    // Inicializa todos os módulos
    initMenu();
    initHeaderScroll();
    initReservaButton();
    
    // Debug: mostra que tudo carregou
    console.log('Aplicação inicializada com sucesso!');
});

// Adiciona evento para quando a página completa carregamento
window.addEventListener('load', function() {
    console.log('Página totalmente carregada');
});