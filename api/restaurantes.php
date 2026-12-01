<?php
session_start();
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

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmt = $pdo->query(
            "SELECT r.id, r.nome, r.tipo, r.valor, r.descricao, r.horario, r.endereco,
                    r.telefone, r.localizacao, r.site, r.pratos, r.imagem_capa,
                    (SELECT ROUND(AVG(a.nota_geral), 1) FROM avaliacoes a
                     WHERE a.restaurante = CONCAT('restaurante-', r.id)) AS nota_media,
                    (SELECT COUNT(*) FROM avaliacoes a
                     WHERE a.restaurante = CONCAT('restaurante-', r.id)) AS total_avaliacoes
             FROM restaurantes r
             ORDER BY r.id DESC"
        );
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } catch (PDOException $erro) {
        http_response_code(500);
        echo json_encode(['erro' => 'Erro ao buscar restaurantes.']);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['erro' => 'Método não permitido.']);
    exit;
}

if (($_SESSION['perfil'] ?? '') !== 'restaurante') {
    http_response_code(403);
    echo json_encode(['erro' => 'Apenas contas de restaurante podem cadastrar restaurantes.']);
    exit;
}

$nome = trim($_POST['nome'] ?? '');
$tipo = trim($_POST['tipo'] ?? '');
$valor = $_POST['valor'] ?? '';
$tipos = ['brasileira', 'pizzaria', 'hamburgueria', 'a-la-carte', 'vegetariana', 'outra'];

if ($nome === '' || !in_array($tipo, $tipos, true) || ($valor !== '' && !is_numeric($valor))) {
    http_response_code(400);
    echo json_encode(['erro' => 'Preencha o nome, o tipo de cozinha e um preço válido.']);
    exit;
}

$imagemCapa = null;
if (isset($_FILES['imagemCapa']) && $_FILES['imagemCapa']['error'] !== UPLOAD_ERR_NO_FILE) {
    if ($_FILES['imagemCapa']['error'] !== UPLOAD_ERR_OK || $_FILES['imagemCapa']['size'] > 5 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['erro' => 'A foto de capa deve ter até 5 MB.']);
        exit;
    }

    $tipoImagem = mime_content_type($_FILES['imagemCapa']['tmp_name']);
    $extensoes = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp'
    ];
    if (!isset($extensoes[$tipoImagem])) {
        http_response_code(400);
        echo json_encode(['erro' => 'Use uma foto JPG, PNG ou WEBP.']);
        exit;
    }

    $pastaImagens = __DIR__ . '/../uploads/restaurantes';
    if (!is_dir($pastaImagens) && !mkdir($pastaImagens, 0755, true)) {
        http_response_code(500);
        echo json_encode(['erro' => 'Não foi possível preparar o envio da foto.']);
        exit;
    }

    $arquivoImagem = bin2hex(random_bytes(16)) . '.' . $extensoes[$tipoImagem];
    if (!move_uploaded_file($_FILES['imagemCapa']['tmp_name'], $pastaImagens . '/' . $arquivoImagem)) {
        http_response_code(500);
        echo json_encode(['erro' => 'Não foi possível salvar a foto de capa.']);
        exit;
    }
    $imagemCapa = 'uploads/restaurantes/' . $arquivoImagem;
}

try {
    $valores = [
        ':usuario_id' => $_SESSION['usuario_id'],
        ':nome' => $nome,
        ':tipo' => $tipo,
        ':valor' => $valor === '' ? null : $valor,
        ':telefone' => trim($_POST['telefone'] ?? ''),
        ':descricao' => trim($_POST['descricao'] ?? ''),
        ':endereco' => trim($_POST['endereco'] ?? ''),
        ':horario' => trim($_POST['horario'] ?? ''),
        ':localizacao' => trim($_POST['localizacao'] ?? ''),
        ':site' => trim($_POST['site'] ?? ''),
        ':pratos' => trim($_POST['pratos'] ?? '')
    ];

    $buscar = $pdo->prepare(
        'SELECT id, imagem_capa FROM restaurantes
         WHERE usuario_id = :usuario_id AND nome = :nome
         ORDER BY id DESC LIMIT 1'
    );
    $buscar->execute([':usuario_id' => $_SESSION['usuario_id'], ':nome' => $nome]);
    $existente = $buscar->fetch(PDO::FETCH_ASSOC);

    if ($existente) {
        $stmt = $pdo->prepare(
            'UPDATE restaurantes SET tipo = :tipo, valor = :valor, telefone = :telefone,
                descricao = :descricao, endereco = :endereco, horario = :horario,
                localizacao = :localizacao, site = :site, pratos = :pratos,
                imagem_capa = :imagem_capa
             WHERE id = :id'
        );
        $valores[':imagem_capa'] = $imagemCapa ?: $existente['imagem_capa'];
        $valores[':id'] = $existente['id'];
        unset($valores[':usuario_id'], $valores[':nome']);
        $stmt->execute($valores);

        if ($imagemCapa && $existente['imagem_capa']) {
            $imagemAntiga = __DIR__ . '/../' . $existente['imagem_capa'];
            if (file_exists($imagemAntiga)) unlink($imagemAntiga);
        }
    } else {
        $stmt = $pdo->prepare(
            'INSERT INTO restaurantes
                (usuario_id, nome, tipo, valor, telefone, descricao, endereco, horario,
                 localizacao, site, pratos, imagem_capa)
             VALUES
                (:usuario_id, :nome, :tipo, :valor, :telefone, :descricao, :endereco,
                 :horario, :localizacao, :site, :pratos, :imagem_capa)'
        );
        $valores[':imagem_capa'] = $imagemCapa;
        $stmt->execute($valores);
    }

    http_response_code(201);
    echo json_encode(['mensagem' => 'Restaurante cadastrado com sucesso.']);
} catch (PDOException $erro) {
    if ($imagemCapa && file_exists(__DIR__ . '/../' . $imagemCapa)) {
        unlink(__DIR__ . '/../' . $imagemCapa);
    }
    http_response_code(500);
    echo json_encode(['erro' => 'Erro ao salvar o restaurante.']);
}
