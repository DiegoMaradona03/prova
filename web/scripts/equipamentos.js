const feedback = document.getElementById('feedback');
const errorMsg = document.getElementById('error');
const enterBtn = document.getElementById('enter');
const keys = document.querySelectorAll('.key');

let senhaAtual = '';

// Atualiza a exibição dos asteriscos com o comprimento da senha
const atualizarFeedback = () => {
  feedback.textContent = '*'.repeat(senhaAtual.length) + '_'.repeat(6 - senhaAtual.length);
};

// Habilita/desabilita o botão "Entrar" com base no comprimento da senha
const verificarBotaoEntrar = () => {
  enterBtn.disabled = senhaAtual.length !== 6;
};

// Lógica para os botões
keys.forEach(key => {
  const val = key.dataset.val;

  key.addEventListener('click', async () => {
    // Limpar a senha
    if (val === 'C') {
      senhaAtual = '';
      atualizarFeedback();
      errorMsg.textContent = '';
      verificarBotaoEntrar();
      return;
    }

    // Adicionar valor numérico à senha
    if (val !== '↵') {
      if (senhaAtual.length < 6) {
        senhaAtual += val;
        atualizarFeedback();
      }
    }

    // Atualiza se o botão "Entrar" deve ser habilitado
    verificarBotaoEntrar();

    // Quando o Enter for pressionado e a senha tiver 6 dígitos
    if (val === '↵' && senhaAtual.length === 6) {
      try {
        // Tente buscar os usuários da API
        const res = await fetch('http://localhost:3060/api/usuarios');
        const usuarios = await res.json();
        const user = usuarios.find(u => u.senha === senhaAtual);

        // Verifique se o usuário foi encontrado
        if (user) {
          localStorage.setItem('usuarioLogado', JSON.stringify(user));  // Salva o usuário no localStorage
          window.location.href = 'equipamentos.html';  // Redireciona para a página de equipamentos
        } else {
          errorMsg.textContent = 'ERRO: Senha incorreta.';
          senhaAtual = '';
          atualizarFeedback();
          verificarBotaoEntrar();  // Desabilita o botão após erro
        }
      } catch (err) {
        console.error(err);
        errorMsg.textContent = 'Erro ao conectar com a API.';
      }
    }
  });
});