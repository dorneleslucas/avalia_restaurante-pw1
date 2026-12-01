<?php
header('Content-Type: application/json; charset=utf-8');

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

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    try {
        if (isset($_GET['contagens']) || isset($_GET['estatisticas'])) {
            $stmt = $pdo->query(
                'SELECT restaurante, COUNT(*) AS total, ROUND(AVG(nota_geral), 1) AS media
                 FROM avaliacoes
                 GROUP BY restaurante'
            );
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
            exit;
        }

        $stmt = $pdo->query(
            'SELECT restaurante, cliente AS nome, nota_geral, comentario
             FROM avaliacoes
             ORDER BY id DESC
             LIMIT 20'
        );
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } catch (PDOException $erro) {
        http_response_code(500);
        echo json_encode(['erro' => 'Erro ao buscar avaliações.']);
    }
    exit;
}

if ($metodo !== 'POST') {
    http_response_code(405);
    echo json_encode(['erro' => 'Método não permitido.']);
    exit;
}

$dados = json_decode(file_get_contents('php://input'), true);
$restaurantesFixos = [
    'sabor-da-casa',
    'cantina-da-nonna',
    'verde-grill',
    'brasa-burger',
    'bistro-central'
];

if (!is_array($dados)) {
    http_response_code(400);
    echo json_encode(['erro' => 'Dados inválidos.']);
    exit;
}

$restaurante = $dados['restaurante'] ?? '';
$cliente = trim($dados['nome'] ?? '');
$comentario = trim($dados['comentario'] ?? '');
$notaGeral = filter_var($dados['nota_geral'] ?? null, FILTER_VALIDATE_INT);
$notaAtendimento = filter_var($dados['nota_atendimento'] ?? null, FILTER_VALIDATE_INT);
$notaCusto = filter_var($dados['nota_custo'] ?? null, FILTER_VALIDATE_INT);
$notaComida = filter_var($dados['nota_comida'] ?? null, FILTER_VALIDATE_INT);

$restauranteValido = in_array($restaurante, $restaurantesFixos, true);
if (!$restauranteValido && preg_match('/^restaurante-(\d+)$/', $restaurante, $partes)) {
    $verificarRestaurante = $pdo->prepare('SELECT id FROM restaurantes WHERE id = :id');
    $verificarRestaurante->execute([':id' => $partes[1]]);
    $restauranteValido = (bool) $verificarRestaurante->fetch();
}

if (!$restauranteValido || $cliente === '' || $comentario === '' ||
    strlen($cliente) > 100 ||
    $notaGeral === false || $notaGeral < 1 || $notaGeral > 5 ||
    $notaAtendimento === false || $notaAtendimento < 1 || $notaAtendimento > 5 ||
    $notaCusto === false || $notaCusto < 1 || $notaCusto > 5 ||
    $notaComida === false || $notaComida < 1 || $notaComida > 5) {
    http_response_code(400);
    echo json_encode(['erro' => 'Confira os dados da avaliação.']);
    exit;
}

try {
    $stmt = $pdo->prepare(
        'INSERT INTO avaliacoes
            (restaurante, cliente, nota_geral, nota_atendimento, nota_custo, nota_comida, comentario)
         VALUES
            (:restaurante, :cliente, :nota_geral, :nota_atendimento, :nota_custo, :nota_comida, :comentario)'
    );
    $stmt->execute([
        ':restaurante' => $restaurante,
        ':cliente' => $cliente,
        ':nota_geral' => $notaGeral,
        ':nota_atendimento' => $notaAtendimento,
        ':nota_custo' => $notaCusto,
        ':nota_comida' => $notaComida,
        ':comentario' => $comentario
    ]);

    http_response_code(201);
    echo json_encode(['mensagem' => 'Avaliação publicada com sucesso.']);
} catch (PDOException $erro) {
    http_response_code(500);
    echo json_encode(['erro' => 'Erro ao salvar a avaliação.']);
}
