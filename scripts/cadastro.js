const form = document.querySelector('#formulario-cadastro');
const inputName = document.querySelector('input[name="nome"]');
const inputEmail = document.querySelector('input[name="email"]');
const inputPassword = document.querySelector('input[name="senha"]');
const inputPerfil = document.querySelector('select[name="perfil"]');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = inputName.value;
    const email = inputEmail.value;
    const password = inputPassword.value;
    const perfil = inputPerfil.value;

    const valit = form.reportValidity();
    if (!valit) {
        mostrarToast("Preencha corretamente os dados", "erro");
        return;
    }

    const verification = validarCadastro(name, email, password, perfil);
    if (!verification) { return; }

    const dados = { name, email, password, perfil };

    enviarCadastro(dados);
});

function validarCadastro(name, email, password, perfil) {

    if (!name.trim() || !email.trim() || !password || !perfil.trim()) {
        mostrarToast("Preencha todos os campo", "erro");
        return false;
    }

    if (name.trim().length < 3) {
        mostrarToast("O nome precisa no minimo 3 letras", "erro");
        return false;
    }

    if (password.length < 8) {
        mostrarToast("A senha precisa de no minimo 8 caracteres", "erro")
        return false;
    }
    if (password.trim() === "") {
        mostrarToast("A senha não pode conter somente espaços em branco", "erro");
        return false;
    }

    if (perfil !== 'cliente' && perfil !== 'restaurante') {
        mostrarToast("Usuario invalido", "erro");
        return false;
    }

    return true;
}

function enviarCadastro(dados) {
    const values = JSON.stringify(dados);
    console.log("Enviando dados:", values);

    fetch('http://localhost/avalia_restaurante-pw1/api/cadastro.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: values
    })
        .then(res => {
            if (!res.ok) {
                throw new Error("erro" + res.status);
            }
            return res.json();
        })
        .then(respostaDoPhp => {
            console.log("Resposta do PHP:", respostaDoPhp);
            // A API retorna esta mensagem quando o cadastro foi gravado.
            if (respostaDoPhp === "Cadastro recebido!") {
                mostrarToast("Cadastro realizado com sucesso!", "sucesso");
                form.reset();
                window.location.href = "http://localhost/avalia_restaurante-pw1/login.html"
            } else {
                mostrarToast(respostaDoPhp, "erro"); // se email repetido 
            }
        })
        .catch(erro => {
            console.log(`Erro no fetch: ${erro}`);
            mostrarToast("Erro ao realizar o cadastro", "erro");
        });
}
