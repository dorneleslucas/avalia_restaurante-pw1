use avalia_restaurante;
describe usuarios;

SELECT email ,  COUNT(*)  FROM usuarios 
GROUP BY email 
HAVING count(*) > 1; -- verifica se a 2 emails repetidos 

-- restrição para que não tenha email duplicado 
ALTER TABLE usuarios ADD CONSTRAINT unique_email UNIQUE(email); 




CREATE TABLE avaliacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurante VARCHAR(50),
    cliente VARCHAR(100),
    nota_geral INT,
    nota_atendimento INT,
    nota_custo INT,
    nota_comida INT,
    comentario TEXT
);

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
    pratos TEXT
);
