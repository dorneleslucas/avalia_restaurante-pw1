const btnAddNav = document.querySelector('#link-restaurante');
const btnCadastrar = document.querySelector('#painel-restaurante');
const btnAddRestaurante = document.querySelector('#botao-restaurante');
const btnLogout = document.querySelector('#btn-logout');
const btnLogin = document.querySelector('#btn-login');
const btnAvaliar = document.querySelector('#btn-avaliar');
const addRestauranteDestaque = document.querySelector('#addResturanteDestaque');

const dados = localStorage.getItem('meusDados');
if (!dados) { // se nao estiver logado
    if (btnLogin) {
        btnLogin.style.display = "";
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
    if (addRestauranteDestaque) {
        addRestauranteDestaque.style.display = "none";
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
        if (addRestauranteDestaque) {
            addRestauranteDestaque.style.display = "none";
        }
    }

    if (btnLogin) {
        btnLogin.style.display = "none";
    }

    if (btnAvaliar) {
        btnAvaliar.style.display = "";
    }
    if (addRestauranteDestaque && newDados.perfil !== "cliente") {
        addRestauranteDestaque.style.display = "";
    }
    if (btnLogout) {
        btnLogout.style.display = "";

        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('meusDados');
            fetch('api/logout.php', { method: 'POST' })
                .catch(() => {})
                .finally(() => {
                    window.location.href = "login.html";
                });
        });
    }
}
