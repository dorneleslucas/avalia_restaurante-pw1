<?php
session_start();

try {
    $pdo = new PDO( // new PDO → cria uma conexão com o banco
        "mysql:host=localhost;dbname=avalia_restaurante;charset=utf8mb4",  // charset=utf8mb4 caracteres especiais e acentos
        "root",
        ""
    );
} catch (PDOException $erro) {
    $erro = "erro na conexao com o banco";
    echo json_encode($erro);
    return;
}
$inputJSON = file_get_contents('php://input'); // recebe o json do js 

$metodo = $_SERVER["REQUEST_METHOD"];  // armazena na variável $metodo o tipo de requisição HTTP  
if ($metodo === "POST") {
    $dados = json_decode($inputJSON); // JSON -> PHP
    $email = $dados->email;
    $password = $dados->password;
    //stmt = statement (declaração, instrução, extrato ou demonstrativo).

    $stmt = $pdo->prepare( //  O prepare monta e valida a estrutura da consulta SQL deixando espaços reservados para os valores
        'SELECT * FROM usuarios WHERE email = :email '
    );

    $stmt->execute([ // execute preenche esses espaços com os dados reais e roda o comando no banco com segurança e eficiência.
        ':email' => $email
    ]);

    $usuario = $stmt->fetch();  // busca a resposta da consulta anterior

    if (!$usuario) {
        echo json_encode("E-mail ou senha incorretos");
        return;
    }

    $pass = password_verify($password, $usuario['password']); // password_verify() compara o password com um hash gerado por password_hash()

    if (!$pass) {
        echo json_encode("E-mail ou senha incorretos");
        return;
    }

    session_regenerate_id(true);
    $_SESSION['usuario_id'] = $usuario['id'];
    $_SESSION['perfil'] = $usuario['perfil'];


    $newDados = [
        'id' =>  $usuario['id'],
        'name' => $usuario['name'],
        'email' => $usuario['email'],
        'perfil' => $usuario['perfil'],
        'mensagem' => "Login realizado com sucesso"
    ];

    echo json_encode($newDados);
}
