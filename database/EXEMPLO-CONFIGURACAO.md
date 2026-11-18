# Exemplo comentado: banco de dados

Este arquivo é apenas uma referência. Não coloque credenciais reais no HTML, no JavaScript do navegador ou no Git. A conexão deve ficar no servidor/API (a pasta `api`), usando variáveis de ambiente.

## 1. Configuração local do servidor

Crie um `.env` **no servidor**, fora dos arquivos públicos. Exemplo comentado:

```dotenv
# URL privada da instância PostgreSQL. Substitua pelos dados do seu ambiente.
# DATABASE_URL=postgresql://usuario:senha@localhost:5432/avalia_restaurante

# Exemplo de chave privada usada pelo servidor para assinar sessões/tokens.
# SESSION_SECRET=troque-por-uma-chave-aleatoria-longa
```

Instale um driver PostgreSQL no projeto da API e carregue as variáveis de ambiente no processo do servidor. O HTML não deve conhecer `DATABASE_URL` nem abrir conexões diretamente.

## 2. Estrutura inicial sugerida (PostgreSQL)

```sql
-- Restaurantes cadastrados pelos responsáveis.
CREATE TABLE restaurantes (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome TEXT NOT NULL,
  tipo TEXT NOT NULL,
  descricao TEXT,
  preco_medio NUMERIC(10, 2),
  telefone TEXT,
  endereco TEXT,
  horario TEXT,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Guarde os arquivos em armazenamento de mídia (ou, no protótipo, caminhos locais).
-- No banco ficam metadados e URLs, em vez do conteúdo binário da imagem.
CREATE TABLE midias_restaurante (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  restaurante_id BIGINT NOT NULL REFERENCES restaurantes(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('capa', 'galeria', 'cardapio', 'prato')),
  url TEXT NOT NULL,
  descricao TEXT
);

-- Uma nota por critério e comentário associados ao restaurante.
CREATE TABLE avaliacoes (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  restaurante_id BIGINT NOT NULL REFERENCES restaurantes(id) ON DELETE CASCADE,
  cliente TEXT NOT NULL,
  nota_geral SMALLINT NOT NULL CHECK (nota_geral BETWEEN 1 AND 5),
  nota_atendimento SMALLINT NOT NULL CHECK (nota_atendimento BETWEEN 1 AND 5),
  nota_custo SMALLINT NOT NULL CHECK (nota_custo BETWEEN 1 AND 5),
  nota_comida SMALLINT NOT NULL CHECK (nota_comida BETWEEN 1 AND 5),
  comentario TEXT NOT NULL,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- O cardápio pode ser normalizado em pratos, caso seja necessário filtrar cada item.
CREATE TABLE pratos (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  restaurante_id BIGINT NOT NULL REFERENCES restaurantes(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  descricao TEXT,
  preco NUMERIC(10, 2),
  foto_url TEXT
);
```

## 3. Como a página de cadastro será usada

O formulário em `cadastro-restaurante.html` já agrupa os campos que a futura API pode receber: nome, tipo, descrição, preço médio, contato, endereço, horário, localização, site, imagem de capa, galeria, cardápio e fotos dos pratos. A implementação posterior deve:

1. Enviar os campos de texto para uma rota protegida da API, por exemplo `POST /api/restaurantes`.
2. Enviar as imagens e o cardápio como `multipart/form-data` para armazenamento de mídia; salvar as URLs retornadas em `midias_restaurante`.
3. Exigir autenticação e autorização do responsável antes de aceitar ou alterar cadastros.
4. Buscar os restaurantes com uma rota como `GET /api/restaurantes`; a listagem poderá aceitar parâmetros de busca, tipo, preço e ordem de avaliação.
5. Registrar avaliações em uma rota própria, por exemplo `POST /api/restaurantes/:id/avaliacoes`, e calcular a média no servidor.

Até a integração da API e da lógica de interface, o formulário e os filtros são apenas a estrutura visual; eles não persistem nem pesquisam dados.
