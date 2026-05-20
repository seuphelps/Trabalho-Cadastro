<?php

namespace App\Http\Controllers;

use App\Models\Questionario;
use Illuminate\Http\Request;

class QuestionarioController extends Controller
{
    // Lista os questionários
    public function index()
    {
        $questionarios = Questionario::all();
        return view('questionarios.index', compact('questionarios'));
    }

    // Mostra o formulário de cadastro
    public function create()
    {
        return view('questionarios.create');
    }

    // Salva no banco e cria um modelo de exemplo testando os inputs
    public function store(Request $request)
    {
        // Valida se o usuário preencheu o título
        $request->validate([
            'titulo' => 'required|string|max:255'
        ]);

        // 1. Cria o Questionário pegando o input da tela
        $questionario = Questionario::create([
            'titulo' => $request->titulo
        ]);

        // 2. Exemplo: Criando uma pergunta atrelada a esse questionário
        $pergunta = $questionario->perguntas()->create([
            'texto' => 'Qual a capital do Brasil?'
        ]);

        // 3. Exemplo: Criando alternativas para essa pergunta
        $pergunta->alternativas()->create(['texto' => 'São Paulo', 'correta' => false]);
        $pergunta->alternativas()->create(['texto' => 'Brasília', 'correta' => true]);

        return redirect('/questionarios')->with('sucesso', 'Questionário de exemplo criado com sucesso!');
    }
}
