<!DOCTYPE html>
<html>
<head>
    <title>Criar Questionário</title>
</head>
<body>
    <h1>Novo Questionário</h1>

    <form action="/questionarios" method="POST">
        @csrf 

        <label for="titulo">Título do Questionário:</label><br>
        <input type="text" id="titulo" name="titulo" required placeholder="Ex: Prova de Matemática">
        <br><br>

        <button type="submit">Salvar e Gerar Exemplo</button>
    </form>
    
    <br>
    <a href="/questionarios">Voltar</a>
</body>
</html>
