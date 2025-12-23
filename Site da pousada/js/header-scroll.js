/**
 * HEADER-SCROLL.JS
 * Controla o comportamento do header ao rolar a página
 */

let cabecalho = null;
let ultimaPosicaoScroll = 0;
let scrollandoParaCima = false;

/**
 * Inicializa o sistema de scroll do header
 */
function initHeaderScroll() {
    cabecalho = document.getElementById('cabecalho');
    
    if (!cabecalho) {
        console.warn('Header não encontrado para controle de scroll');
        return;
    }
    
    configurarEventosScroll();
    console.log('Controle de scroll do header inicializado');
}

/**
 * Configura eventos de scroll
 */
function configurarEventosScroll() {
    // Usa requestAnimationFrame para performance
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                atualizarHeaderScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Detecta direção do scroll
    window.addEventListener('scroll', detectarDirecaoScroll);
}

/**
 * Atualiza o header baseado na posição do scroll
 */
function atualizarHeaderScroll() {
    const posicaoAtual = window.scrollY;
    
    // Adiciona/remove classe baseado na posição
    if (posicaoAtual > 50) {
        cabecalho.classList.add('scrolled');
    } else {
        cabecalho.classList.remove('scrolled');
    }
    
    // Esconde/mostra header baseado na direção do scroll
    if (scrollandoParaCima || posicaoAtual < 100) {
        cabecalho.style.transform = 'translateY(0)';
    } else {
        cabecalho.style.transform = 'translateY(-100%)';
    }
}

/**
 * Detecta se está rolando para cima ou para baixo
 */
function detectarDirecaoScroll() {
    const posicaoAtual = window.scrollY;
    
    if (posicaoAtual > ultimaPosicaoScroll && posicaoAtual > 100) {
        scrollandoParaCima = false; // Descendo
    } else {
        scrollandoParaCima = true; // Subindo
    }
    
    ultimaPosicaoScroll = posicaoAtual;
}

/**
 * Força atualização do header (útil para SPA)
 */
function atualizarHeader() {
    atualizarHeaderScroll();
}