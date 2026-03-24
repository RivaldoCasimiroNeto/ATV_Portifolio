
// ----- VALIDAÇÃO DO FORMULÁRIO -----
// Verifica se o campo está vazio
function campoVazio(valor) {
    return valor.trim() === '';
}

// Verifica se o email é válido
function emailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Mostra mensagem de erro
function mostrarErro(campo, mensagem) {
    const input = document.getElementById(campo);
    const erro = document.getElementById('erro-' + campo);
    
    input.classList.add('invalido');
    erro.textContent = mensagem;
    erro.style.display = 'block';
}

// Remove mensagem de erro
function limparErro(campo) {
    const input = document.getElementById(campo);
    const erro = document.getElementById('erro-' + campo);
    
    input.classList.remove('invalido');
    erro.textContent = '';
    erro.style.display = 'none';
}

// Valida o formulário completo
function validarFormulario(event) {
    event.preventDefault(); // Impede o envio padrão do formulário
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;
    
    let formularioValido = true;
    
    // Limpa erros anteriores
    limparErro('nome');
    limparErro('email');
    limparErro('assunto');
    limparErro('mensagem');
    
   
    if (campoVazio(nome)) {
        mostrarErro('nome', 'Por favor, digite seu nome.');
        formularioValido = false;
    }
    
   
    if (campoVazio(email)) {
        mostrarErro('email', 'Por favor, digite seu email.');
        formularioValido = false;
    } else if (!emailValido(email)) {
        mostrarErro('email', 'Digite um email válido (ex: usuario@dominio.com).');
        formularioValido = false;
    }
    
    
    if (campoVazio(assunto)) {
        mostrarErro('assunto', 'Por favor, digite o assunto.');
        formularioValido = false;
    }
    
    
    if (campoVazio(mensagem)) {
        mostrarErro('mensagem', 'Por favor, digite sua mensagem.');
        formularioValido = false;
    }
    
    
    if (formularioValido) {
        enviarFormulario();
    }
}

// Simula o envio do formulário
function enviarFormulario() {
    
    document.getElementById('formulario').reset();
    abrirModal();
}

// ----- MODAL DE SUCESSO -----
function abrirModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
}

function fecharModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// Fecha o modal se clicar fora dele
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        fecharModal();
    }
}

// ----- INICIALIZAÇÃO -----
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario');
    if (formulario) {
        formulario.addEventListener('submit', validarFormulario);
    }
});