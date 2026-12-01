const inputPesquisa = document.querySelector('#inputPesquisa');
const filtroValor = document.querySelector('#filtro-valor');
const filtroTipo = document.querySelector('#filtro-tipo');
const filtroFuncionamento = document.querySelector('#filtro-funcionamento');
const filtroOrdenacao = document.querySelector('#filtro-ordenacao');
const btnFiltrar = document.querySelector('#botao-filtrar');
const btnComentarios = document.querySelectorAll('.btn-comentarios');
const btnDetalhes = document.querySelectorAll('.btn-detalhes');
const btnFotos = document.querySelectorAll('.btn-fotos');
const restaurantes = document.querySelectorAll('.restaurante');



inputPesquisa.addEventListener('input', () => {
    btnFiltrar.click();
});

filtroOrdenacao.addEventListener('change', () => {
    btnFiltrar.click();
});


btnFiltrar.addEventListener('click', () => {
    let passouPreco;
    let passouTipo;
    let passouFuncionamento;
    const valorFiltro = filtroValor.value;

    restaurantes.forEach(restaurante => {
        const dataValor = restaurante.dataset.valor;

        if (valorFiltro === "ate-30") {
            if (dataValor <= 30) {
                passouPreco = true;
            } else {
                passouPreco = false;
            }
        }
        if (valorFiltro === "31-50") {
            if (dataValor > 30 && dataValor <= 50) {
                passouPreco = true;
            } else {
                passouPreco = false;
            }
        }
        if (valorFiltro === "51-80") {
            if (dataValor >= 51 && dataValor <= 80) {
                passouPreco = true;
            } else {
                passouPreco = false;
            }
        }
        if (valorFiltro === "acima-80") {
            if (dataValor > 80) {
                passouPreco = true;
            } else {
                passouPreco = false;
            }
        }
        if (valorFiltro === "") {
            passouPreco = true;
        }

        const valorTipo = filtroTipo.value;
        const dataTipo = restaurante.dataset.tipo;
        if (valorTipo === "pizzaria") {
            if (dataTipo === "pizzaria") {
                passouTipo = true;
            } else {
                passouTipo = false;

            }
        }
        if (valorTipo === "hamburgueria") {
            if (dataTipo === "hamburgueria") {
                passouTipo = true;

            } else {
                passouTipo = false;

            }
        }
        if (valorTipo === "a-la-carte") {
            if (dataTipo === "a-la-carte") {
                passouTipo = true;
            } else {
                passouTipo = false;
            }
        }
        if (valorTipo === "brasileira") {
            if (dataTipo === "brasileira") {
                passouTipo = true;
            } else {
                passouTipo = false;
            }
        }
        if (valorTipo === "vegetariana") {
            if (dataTipo === "vegetariana") {
                passouTipo = true;
            } else {
                passouTipo = false;
            }
        }
        if (valorTipo === "") {
            passouTipo = true;
        }

        const valorFuncionamento = filtroFuncionamento.querySelector('input[name="status"]:checked').value;
        const dataStatus = restaurante.dataset.status;

        if (valorFuncionamento === "aberto") {
            if (dataStatus === "aberto") {
                passouFuncionamento = true;
            } else {
                passouFuncionamento = false;
            }
        }
        if (valorFuncionamento === "fechado") {
            if (dataStatus === "fechado") {
                passouFuncionamento = true;
            } else {
                passouFuncionamento = false;
            }
        }
        if (valorFuncionamento === "") {
            passouFuncionamento = true;
        }

        const pesquisa = inputPesquisa.value.trim().toLowerCase();
        const textoRestaurante = restaurante.textContent.toLowerCase();
        const passouPesquisa = textoRestaurante.includes(pesquisa);

        if (passouPreco && passouFuncionamento && passouTipo && passouPesquisa) {
            restaurante.style.display = "";
        } else {
            restaurante.style.display = "none";
        }
    });

    const listaRestaurantes = Array.from(restaurantes);
    if (filtroOrdenacao.selectedIndex === 2) {
        listaRestaurantes.sort((a, b) => Number(a.dataset.valor) - Number(b.dataset.valor));
    } else if (filtroOrdenacao.selectedIndex === 3) {
        listaRestaurantes.sort((a, b) => Number(b.dataset.valor) - Number(a.dataset.valor));
    } else {
        listaRestaurantes.sort((a, b) => {
            const notaA = Number(a.querySelector('.nota strong').textContent.replace('★', '').replace(',', '.'));
            const notaB = Number(b.querySelector('.nota strong').textContent.replace('★', '').replace(',', '.'));
            return notaB - notaA;
        });
    }

    const catalogo = document.querySelector('.catalogo');
    listaRestaurantes.forEach(restaurante => catalogo.appendChild(restaurante));



});


