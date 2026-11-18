<?php 

$inputJSON = file_get_contents("php://input"); // recebe o json do js 

$dados = json_decode($inputJSON);// interpreta e cria uma estrutura que o php entenda 

$nome = $dados->nome; //-> acessa propriedade do obj
$email= $dados->email; //-> acessa propriedade do obj
$password = $dados->password; //-> acessa propriedade do obj
$perfil = $dados->perfil; //-> acessa propriedade do obj



?> 