import { useState, useEffect } from 'react';

export default function App() {
  
  const [funcionarios, setFuncionarios] = useState([]);
  
  // formulario
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');
  const [dataAdmissao, setDataAdmissao] = useState('');

  // busca
  const [buscaCpf, setBuscaCpf] = useState('');
  const [encontrado, setEncontrado] = useState(null);

  // carrega os dados quando a página abre
  useEffect(() => {
    const dadosSalvos = localStorage.getItem('meusFuncionarios');
    if (dadosSalvos !== null) {
      const listaConvertida = JSON.parse(dadosSalvos);
      setFuncionarios(listaConvertida);
    }
  }, []);

  // salva os dados toaa vez que a lista de funcionario muda
  useEffect(() => {
    const textoParaSalvar = JSON.stringify(funcionarios);
    localStorage.setItem('meusFuncionarios', textoParaSalvar);
  }, [funcionarios]); 

  // funções 
  function cadastrar(evento) {
    evento.preventDefault(); 

    // verifica se o CPF existe
    let cpfJaExiste = false;
    for (let i = 0; i < funcionarios.length; i++) {
      if (funcionarios[i].cpf === cpf) {
        cpfJaExiste = true;
      }
    }

    if (cpfJaExiste === true) {
      alert('Atenção: Esse CPF já está cadastrado!');
      return; 
    }

    // cria funcionario novo
    const novoFuncionario = {
      nome: nome,
      cpf: cpf,
      cargo: cargo,
      salario: salario,
      dataAdmissao: dataAdmissao
    };

    // atualiza
    setFuncionarios([...funcionarios, novoFuncionario]);

    // limpa o formulario
    setNome('');
    setCpf('');
    setCargo('');
    setSalario('');
    setDataAdmissao('');
    
    alert('Cadastrado com sucesso!');
  }

  function buscarPorCpf() {
    let funcionarioAchado = null;

    // busca o funcionario com o CPF 
    for (let i = 0; i < funcionarios.length; i++) {
      if (funcionarios[i].cpf === buscaCpf) {
        funcionarioAchado = funcionarios[i];
      }
    }

    if (funcionarioAchado !== null) {
      setEncontrado(funcionarioAchado);
    } else {
      alert('Ninguém foi encontrado com esse CPF.');
      setEncontrado(null);
    }
  }

  function remover(cpfParaDeletar) {
    const certeza = window.confirm('Quer mesmo apagar este funcionário?');
    
    if (certeza === true) {
      const listaNova = [];

      // leva o funcinario para a lista nova se o CPF for difernte do CPF que quero deletar
      for (let i = 0; i < funcionarios.length; i++) {
        if (funcionarios[i].cpf !== cpfParaDeletar) {
          listaNova.push(funcionarios[i]);
        }
      }

      setFuncionarios(listaNova);
    }
  }

  //  TELA 
  return (
    <div>
      <h1>teste  trabalho de cadastro de funcionarios</h1>
      <hr />

      <div>
        <h3>cadastrar funcionários</h3>
        <form onSubmit={cadastrar}>
          <p>Nome: <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required /></p>
          <p>CPF: <input type="text" value={cpf} onChange={(e) => setCpf(e.target.value)} required /></p>
          <p>Cargo: <input type="text" value={cargo} onChange={(e) => setCargo(e.target.value)} required /></p>
          <p>Salário: <input type="number" value={salario} onChange={(e) => setSalario(e.target.value)} required /></p>
          <p>Data Admissão: <input type="date" value={dataAdmissao} onChange={(e) => setDataAdmissao(e.target.value)} required /></p>
          <button type="submit">Salvar</button>
        </form>
      </div>

      <hr />

      <div>
        <h3>buscar funcionário</h3>
        <input type="text" placeholder="Digite o CPF" value={buscaCpf} onChange={(e) => setBuscaCpf(e.target.value)} />
        <button onClick={buscarPorCpf}>Buscar</button>

        {encontrado !== null ? (
          <div>
            <p><strong>Nome:</strong> {encontrado.nome}</p>
            <p><strong>Cargo:</strong> {encontrado.cargo}</p>
            <p><strong>Salário:</strong> {encontrado.salario}</p>
            <button onClick={() => setEncontrado(null)}>Limpar Busca</button>
          </div>
        ) : null}
      </div>

      <hr />

      <div>
        <h3>lista de funcionários cadastrados ({funcionarios.length})</h3>
        <ul>
          {funcionarios.map((func) => (
            <li key={func.cpf}>
              {func.nome} - CPF: {func.cpf} - Cargo: {func.cargo}
              <button onClick={() => remover(func.cpf)}>Excluir</button>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}