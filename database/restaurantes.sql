USE avalia_restaurante;

CREATE TABLE restaurantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    valor DECIMAL(8,2),
    telefone VARCHAR(30),
    descricao TEXT,
    endereco VARCHAR(200),
    horario VARCHAR(100),
    localizacao VARCHAR(255),
    site VARCHAR(255),
    pratos TEXT,
    imagem_capa VARCHAR(255)
);
