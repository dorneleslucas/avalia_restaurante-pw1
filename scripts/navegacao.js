const btnAddNav = document.querySelector('#link-restaurante');
const btnCadastrar = document.querySelector('#painel-restaurante');
const btnAddRestaurante = document.querySelector('#botao-restaurante');
const btnLogout = document.querySelector('#btn-logout');
const btnLogin = document.querySelector('#btn-login');
const btnAvaliar = document.querySelector('#btn-avaliar');


const dados = localStorage.getItem('meusDados');
if (!dados) {
    if (btnLogin) {
        btnAddNav.style.display = "";
    }
    if (btnAddNav) {
        btnAddNav.style.display = "none";
    }
    if (btnCadastrar) {
        btnCadastrar.style.display = "none";
    }
    if (btnAddRestaurante) {
        btnAddRestaurante.style.display = "none";
    }
    if (btnLogout) {
        btnLogout.style.display = "none";
    }

    if (btnAvaliar) {
        btnAvaliar.style.display = "none";
    }
} else {
    const newDados = JSON.parse(dados); // transforma um texto JSON novamente em objeto.

    if (newDados.perfil === "cliente") {

        if (btnAddNav) {
            btnAddNav.style.display = "none";
        }
        if (btnCadastrar) {
            btnCadastrar.style.display = "none";
        }
        if (btnAddRestaurante) {
            btnAddRestaurante.style.display = "none";
        }
    }

    if (btnLogin) {
        btnLogin.style.display = "none";
    }

    if (btnAvaliar) {
        btnAvaliar.style.display = "";
    }
    if (btnLogout) {
        btnLogout.style.display = "";

        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('meusDados');
            window.location.href = "http://localhost/avalia_restaurante-pw1/login.html";
        });
    }
}
