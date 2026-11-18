# Avaliaê

Interface responsiva para descobrir, avaliar e cadastrar restaurantes. As páginas usam HTML semântico e estilos separados por área.

## Páginas

- `home.html`: apresentação do serviço e chamadas para explorar ou cadastrar restaurantes.
- `destaques.html`: catálogo, filtros existentes de preço, tipo e funcionamento, detalhes, avaliações e acesso à galeria.
- `feedback.html`: formulário de avaliação e lista de comentários.
- `cadastro-restaurante.html`: formulário visual para dados do restaurante, imagens, cardápio e pratos.
- `fotos.html`: galeria de imagens.
- `login.html` e `cadastro.html`: acesso e criação de conta.
- `database/EXEMPLO-CONFIGURACAO.md`: exemplo comentado para a futura integração com banco e API.

## Estilos

`styles/geral.css` contém a base visual compartilhada. Cada página carrega também seu arquivo específico, como `home.css`, `destaques.css`, `feedback.css`, `acesso.css`, `fotos.css` ou `cadastro-restaurante.css`.

## Integração

Os scripts existentes foram mantidos sem alterações. O catálogo ainda precisa de lógica para busca textual, ordenação e inclusão dinâmica de restaurantes; o formulário de cadastro e o envio de imagens também aguardam integração com a API. O exemplo da pasta `database` descreve um caminho possível para essa etapa.
