document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const mensagem = document.getElementById('mensagem');

    if (password !== confirmPassword) {
        mensagem.innerText = 'As senhas não coincidem.';
        return;
    }

    try {
        const resposta = await fetch('http://localhost:3000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: nome, email, password })
        });

        const dados = await resposta.json();
        mensagem.innerText = dados.message || 'Erro ao cadastrar';
    } catch (error) {
        mensagem.innerText = 'Erro ao conectar com o servidor.';
    }
});