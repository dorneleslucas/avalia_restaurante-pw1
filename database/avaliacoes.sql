USE avalia_restaurante;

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
