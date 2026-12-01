const inputPesquisa = document.querySelector('#inputPesquisa');
const filtroValor = document.querySelector('#filtro-valor');
const filtroTipo = document.querySelector('#filtro-tipo');
const filtroFuncionamento = document.querySelector('#filtro-funcionamento');
const filtroOrdenacao = document.querySelector('#filtro-ordenacao');
const btnFiltrar = document.querySelector('#botao-filtrar');
const btnComentarios = document.querySelectorAll('.btn-comentarios');
const btnDetalhes = document.querySelectorAll('.btn-detalhes');
const btnFotos = document.querySelectorAll('.btn-fotos');
let restaurantes = document.querySelectorAll('.restaurante');
const catalogo = document.querySelector('.catalogo');
const avaliacoesBase = new Map();

restaurantes.forEach(restaurante => {
    const notaTexto = restaurante.querySelector('.nota strong').textContent;
    const totalTexto = restaurante.querySelector('.nota span').textContent;
    const nota = Number(notaTexto.replace('★', '').replace(',', '.'));
    const total = Number((totalTexto.match(/\d+/) || [0])[0]);
    const partesTotal = totalTexto.match(/^(.*?)(\d+)(.*)$/);
    avaliacoesBase.set(restaurante.dataset.restaurante, {
        nota,
        total,
        antes: partesTotal ? partesTotal[1] : '',
        depois: partesTotal ? partesTotal[3] : ' avaliações'
    });
});

function atualizarAvaliacoesFixas() {
    fetch('api/avaliacoes.php?estatisticas=1')
        .then(resposta => {
            if (!resposta.ok) throw new Error('Erro ao buscar as notas.');
            return resposta.json();
        })
        .then(estatisticas => {
            estatisticas.forEach(item => {
                const base = avaliacoesBase.get(item.restaurante);
                const card = Array.from(restaurantes).find(restaurante => restaurante.dataset.restaurante === item.restaurante);
                if (!base || !card) return;

                const totalNovo = Number(item.total);
                const totalGeral = base.total + totalNovo;
                const notaMedia = totalGeral
                    ? ((base.nota * base.total + Number(item.media) * totalNovo) / totalGeral)
                    : 0;
                card.querySelector('.nota strong').textContent = `★ ${notaMedia.toFixed(1).replace('.', ',')}`;
                card.querySelector('.nota span').textContent = `${base.antes}${totalGeral}${base.depois}`;
            });
        })
        .catch(erro => console.log(erro));
}

atualizarAvaliacoesFixas();

catalogo.addEventListener('click', evento => {
    const botaoComentarios = evento.target.closest('.btn-comentarios');
    const botaoDetalhes = evento.target.closest('.btn-detalhes');

    if (botaoComentarios) {
        window.location.href = `feedback.html?restaurante=${botaoComentarios.dataset.restaurante}`;
    }

    if (botaoDetalhes) {
        const card = botaoDetalhes.closest('.restaurante');
        const conteudo = document.querySelector('#modal-conteudo');
        const titulo = document.createElement('h2');
        titulo.id = 'modal-titulo';
        titulo.textContent = card.querySelector('.titulo-card h2').textContent;
        const descricao = document.createElement('p');
        descricao.textContent = card.querySelector('.restaurante-info > p').textContent;
        const informacoes = document.createElement('p');
        informacoes.textContent = Array.from(card.querySelectorAll('.tag')).map(tag => tag.textContent).join(' • ');
        conteudo.replaceChildren(titulo, descricao, informacoes);

        ['endereco', 'telefone', 'localizacao', 'site', 'pratos'].forEach(campo => {
            if (card.dataset[campo]) {
                const detalhe = document.createElement('p');
                detalhe.textContent = `${campo[0].toUpperCase()}${campo.slice(1)}: ${card.dataset[campo]}`;
                conteudo.appendChild(detalhe);
            }
        });
        document.querySelector('#modal-overlay').classList.add('aberto');
    }
});

document.querySelector('#modal-fechar').addEventListener('click', () => {
    document.querySelector('#modal-overlay').classList.remove('aberto');
});

document.querySelector('#modal-overlay').addEventListener('click', evento => {
    if (evento.target.id === 'modal-overlay') evento.currentTarget.classList.remove('aberto');
});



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

fetch('api/restaurantes.php')
    .then(resposta => {
        if (!resposta.ok) throw new Error('Erro ao buscar restaurantes cadastrados.');
        return resposta.json();
    })
    .then(dados => {
        const catalogo = document.querySelector('.catalogo');
        const tipos = {
            brasileira: 'Brasileira',
            pizzaria: 'Pizzaria',
            hamburgueria: 'Hamburgueria',
            'a-la-carte': 'À la carte',
            vegetariana: 'Vegetariana',
            outra: 'Outra'
        };

        dados.forEach(dado => {
            const restaurante = document.createElement('article');
            restaurante.className = 'restaurante';
            restaurante.dataset.id = `restaurante-${dado.id}`;
            restaurante.dataset.restaurante = `restaurante-${dado.id}`;
            restaurante.dataset.valor = dado.valor || 0;
            restaurante.dataset.tipo = dado.tipo;
            restaurante.dataset.status = '';
            restaurante.dataset.cadastrado = 'true';
            restaurante.dataset.endereco = dado.endereco || '';
            restaurante.dataset.telefone = dado.telefone || '';
            restaurante.dataset.localizacao = dado.localizacao || '';
            restaurante.dataset.site = dado.site || '';
            restaurante.dataset.pratos = dado.pratos || '';
            
            if (dado.imagem_capa) {
                const imagem = document.createElement('img');
                imagem.src = dado.imagem_capa;
                imagem.alt = `Foto de ${dado.nome}`;
                restaurante.appendChild(imagem);
            }

            const informacoes = document.createElement('div');
            informacoes.className = 'restaurante-info';

            const cabecalho = document.createElement('div');
            cabecalho.className = 'titulo-card';
            const nome = document.createElement('h2');
            nome.textContent = dado.nome;
            cabecalho.appendChild(nome);

            const nota = document.createElement('div');
            nota.className = 'nota';
            const notaTexto = document.createElement('strong');
            notaTexto.textContent = `★ ${Number(dado.nota_media || 0).toFixed(1).replace('.', ',')}`;
            const quantidadeAvaliacoes = document.createElement('span');
            const totalAvaliacoes = Number(dado.total_avaliacoes || 0);
            quantidadeAvaliacoes.textContent = totalAvaliacoes
                ? `${totalAvaliacoes} avaliações`
                : 'Ainda sem avaliações';
            nota.append(notaTexto, quantidadeAvaliacoes);

            const descricao = document.createElement('p');
            descricao.textContent = dado.descricao || 'Descrição não informada.';

            const tags = document.createElement('div');
            tags.className = 'tags';
            const preco = document.createElement('span');
            preco.className = 'tag';
            preco.textContent = `R$ ${Number(dado.valor || 0).toFixed(2).replace('.', ',')} por pessoa`;
            const tipo = document.createElement('span');
            tipo.className = 'tag';
            tipo.textContent = tipos[dado.tipo] || dado.tipo;
            tags.append(preco, tipo);

            if (dado.horario) {
                const horario = document.createElement('span');
                horario.className = 'tag';
                horario.textContent = dado.horario;
                tags.appendChild(horario);
            }

            const acoes = document.createElement('div');
            acoes.className = 'acoes-card';
            const botaoAvaliacoes = document.createElement('button');
            botaoAvaliacoes.type = 'button';
            botaoAvaliacoes.className = 'btn-comentarios';
            botaoAvaliacoes.dataset.restaurante = restaurante.dataset.restaurante;
            botaoAvaliacoes.textContent = 'Avaliações';
            const botaoDetalhes = document.createElement('button');
            botaoDetalhes.type = 'button';
            botaoDetalhes.className = 'btn-detalhes';
            botaoDetalhes.textContent = 'Pratos e detalhes';
            const linkFotos = document.createElement('a');
            linkFotos.className = 'btn-fotos';
            linkFotos.href = `fotos.html?restaurante=${restaurante.dataset.restaurante}`;
            linkFotos.textContent = 'Ver fotos';
            acoes.append(botaoAvaliacoes, botaoDetalhes, linkFotos);

            informacoes.append(cabecalho, nota, descricao, tags);
            if (dado.pratos) {
                const pratos = document.createElement('p');
                pratos.className = 'restaurante-pratos';
                pratos.textContent = dado.pratos;
                informacoes.appendChild(pratos);
            }
            informacoes.appendChild(acoes);
            restaurante.appendChild(informacoes);
            catalogo.appendChild(restaurante);
        });

        restaurantes = document.querySelectorAll('.restaurante');
        btnFiltrar.click();
    })
    .catch(erro => {
        console.log(erro);
        mostrarToast('Não foi possível carregar os restaurantes cadastrados.', 'erro');
    });


