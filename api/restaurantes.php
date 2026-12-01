<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

if (($_SESSION['perfil'] ?? '') !== 'restaurante') {
    http_response_code(403);
    echo json_encode(['erro' => 'Apenas contas de restaurante podem cadastrar restaurantes.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['erro' => 'Método não permitido.']);
    exit;
}

try {
    $pdo = new PDO(
        'mysql:host=localhost;dbname=avalia_restaurante;charset=utf8mb4',
        'root',
        '',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $erro) {
    http_response_code(500);
    echo json_encode(['erro' => 'Erro na conexão com o banco de dados.']);
    exit;
}

$dados = json_decode(file_get_contents('php://input'), true);
if (!is_array($dados)) {
    http_response_code(400);
    echo json_encode(['erro' => 'Dados inválidos.']);
    exit;
}

$nome = trim($dados['nome'] ?? '');
$tipo = trim($dados['tipo'] ?? '');
$valor = $dados['valor'] ?? '';
$tipos = ['brasileira', 'pizzaria', 'hamburgueria', 'a-la-carte', 'vegetariana', 'outra'];

if ($nome === '' || !in_array($tipo, $tipos, true) || ($valor !== '' && !is_numeric($valor))) {
    http_response_code(400);
    echo json_encode(['erro' => 'Preencha o nome, o tipo de cozinha e um preço válido.']);
    exit;
}

try {
    $stmt = $pdo->prepare(
        'INSERT INTO restaurantes
            (usuario_id, nome, tipo, valor, telefone, descricao, endereco, horario, localizacao, site, pratos)
         VALUES
            (:usuario_id, :nome, :tipo, :valor, :telefone, :descricao, :endereco, :horario, :localizacao, :site, :pratos)'
    );
    $stmt->execute([
        ':usuario_id' => $_SESSION['usuario_id'],
        ':nome' => $nome,
        ':tipo' => $tipo,
        ':valor' => $valor === '' ? null : $valor,
        ':telefone' => trim($dados['telefone'] ?? ''),
        ':descricao' => trim($dados['descricao'] ?? ''),
        ':endereco' => trim($dados['endereco'] ?? ''),
        ':horario' => trim($dados['horario'] ?? ''),
        ':localizacao' => trim($dados['localizacao'] ?? ''),
        ':site' => trim($dados['site'] ?? ''),
        ':pratos' => trim($dados['pratos'] ?? '')
    ]);

    http_response_code(201);
    echo json_encode(['mensagem' => 'Restaurante cadastrado com sucesso.']);
} catch (PDOException $erro) {
    http_response_code(500);
    echo json_encode(['erro' => 'Erro ao salvar o restaurante.']);
}
