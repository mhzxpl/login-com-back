document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const mensagem = document.getElementById('mensagem');

    try {
        const resposta = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const dados = await resposta.json();
        if (resposta.ok) {
            mensagem.innerText = 'Login realizado com sucesso!';
            // Salve o token se quiser: localStorage.setItem('token', dados.token);
            // Redirecione se desejar: window.location.href = '...';
        } else {
            mensagem.innerText = dados.message || 'Erro ao fazer login';
        }
    } catch (error) {
        mensagem.innerText = 'Erro ao conectar com o servidor.';
    }
});