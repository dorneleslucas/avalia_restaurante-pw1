<?php

// json_decode() → JSON → PHP
//  json_encode() → PHP → JSON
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


//strlen() serve para descobrir quantos caracteres uma string possui.
$inputJSON = file_get_contents('php://input'); // recebe o json do js 


$metodo = $_SERVER['REQUEST_METHOD']; // armazena na variável $metodo o tipo de requisição HTTP  
if ($metodo === 'POST') {
    $dados = json_decode($inputJSON); // interpreta e cria uma estrutura que o php entenda 
    $name = $dados->name; //-> acessa propriedade do obj
    $email = $dados->email; //-> acessa propriedade do obj
    $password = $dados->password; //-> acessa propriedade do obj
    $perfil = $dados->perfil; //-> acessa propriedade do obj

    if (empty($name) || empty($email) || empty($password) || empty($perfil)) {   // se uma variável não existe ou se o valor dela é considerado vazio 
        $erro = "Todos os campos são obrigatórios";
        echo json_encode($erro); //converte dados(arrays/listas) em json 1 
        return;
    }

    if (strlen($name)  < 3) {
        $erro = "Nome precisa de no minimo 3 letras";
        echo json_encode($erro);
        return;
    }

    if (strlen($password) <  8) {
        $erro =  "Senha precisa de no minimo 8 caracteres ";
        echo json_encode($erro);
        return;
    }    // se tudo estiver certo aqui, vai para: 

    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        $erro =  "Email invalido";
        echo json_encode($erro);
        return;
    }

    if ($perfil !== 'cliente' && $perfil !== 'restaurante') {
        $erro  = "Perfil invalido";
        echo json_encode($erro);
        return;
    }

    $stmt = $pdo->prepare(
        'SELECT id FROM usuarios WHERE email = :email'
    );

    $stmt->execute([
        ':email' => $email
    ]);

    $usuario = $stmt->fetch();
    if ($usuario) {
        $erro = "E-mail já cadastrado"; 
        echo json_encode($erro); 
        return; 
    }

    $stmt = $pdo->prepare(
        'INSERT INTO usuarios (name, email, password, perfil)
        VALUES(:name, :email, :password, :perfil)'
    );

    $pass =  password_hash($password, PASSWORD_DEFAULT); //Gera um hash de senha em vez da original
    $result =   $stmt->execute( // retornar true ou false 
        [
            ':name' => $name,
            ':email' => $email,
            ':password' => $pass,
            ':perfil' => $perfil
        ]
    );

    if (!$result) {
        $erro = "erro no envio dos dados ao banco";
        echo json_encode($erro);
        return;
    }

    $res = "Cadastro recebido!";
    echo json_encode($res); // devolve para o js 


}
