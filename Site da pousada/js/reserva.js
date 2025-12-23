/**
 * RESERVA.JS
 * Gerencia o botão e sistema de reservas
 */

/**
 * Inicializa o botão de reserva
 */
function initReservaButton() {
    const botaoReserva = document.querySelector('.btn-reserva');
    
    if (!botaoReserva) {
        console.warn('Botão de reserva não encontrado');
        return;
    }
    
    botaoReserva.addEventListener('click', handleReservaClick);
    
    // Adiciona efeito visual no hover via JS (opcional)
    adicionarEfeitosBotao(botaoReserva);
}

/**
 * Manipula o clique no botão de reserva
 */
function handleReservaClick(event) {
    event.preventDefault();
    
    console.log('Botão de reserva clicado');
    
    // 1. Mostrar feedback visual
    const botao = event.currentTarget;
    botao.classList.add('clicado');
    
    // 2. Opções diferentes baseadas no dispositivo
    if (isMobile()) {
        abrirWhatsApp();
    } else {
        abrirModalReserva();
    }
    
    // 3. Remover classe após animação
    setTimeout(() => {
        botao.classList.remove('clicado');
    }, 300);
}

/**
 * Abre modal de reserva (desktop)
 */
function abrirModalReserva() {
    console.log('Abrindo modal de reserva...');
    
    // Aqui você pode:
    // 1. Criar modal dinamicamente
    // 2. Redirecionar para página de reservas
    // 3. Abrir formulário
    
    // Exemplo simples:
    const confirmacao = confirm('Deseja ser redirecionado para nossa página de reservas?');
    if (confirmacao) {
        window.location.href = 'reservas.html';
    }
}

/**
 * Abre WhatsApp (mobile)
 */
function abrirWhatsApp() {
    const numero = '5511999998888'; // Substitua pelo seu número
    const mensagem = 'Olá! Gostaria de fazer uma reserva na Pousada Paraíso.';
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank');
}

/**
 * Adiciona efeitos interativos ao botão
 */
function adicionarEfeitosBotao(botao) {
    // Efeito de clique
    botao.addEventListener('mousedown', () => {
        botao.style.transform = 'scale(0.95)';
    });
    
    botao.addEventListener('mouseup', () => {
        botao.style.transform = 'scale(1)';
    });
    
    botao.addEventListener('mouseleave', () => {
        botao.style.transform = 'scale(1)';
    });
}

/**
 * Verifica se é dispositivo móvel
 */
function isMobile() {
    return window.innerWidth <= 768 || 
           /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}