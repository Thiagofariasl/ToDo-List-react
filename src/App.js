import React, { useState, useEffect} from "react";


function App() {
  const [input, setInput] = useState("");

  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));
  if (tarefasSalvas) {
    setTarefas(tarefasSalvas);
  }
}, []);

useEffect(() => {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}, [tarefas]);

  const adicionarTarefa = () => {
    if (input.trim() === "") return; //evita adicionar tarefas vazias
    const novaTarefa = { id: Date.now(), texto: input, concluido: false };
    setTarefas([...tarefas, novaTarefa]); // adiciona a nova tarefa na lista
    setInput(""); // limpa o campo de texto
  }
  
  const toggleConcluido = (id) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id == id
          ? { ...tarefa, concluido: !tarefa.concluido }
          : tarefa
      )
    );
  };

  const deletarTarefa = (id) => {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  };

  
  return (
    <div className="App">
      <h1>To-Do List</h1>

      {/*campo de texto */}
      <input
      type="text"
      value={input} // mostra o que esta digitando
      onChange={(e) => setInput(e.target.value)} // atualiza o valor de input
      placeholder="Digite sua Tarefa"
      />

      {/* Botão que vamos programar */}
      <button onClick={adicionarTarefa}>Adicionar</button>

      {/* Lista de tarefas - vamos adicionar depois */}
      <ul >
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            <span
              style={{ textDecoration: tarefa.concluido ? "line-through" : "none"}}
              onClick={() => toggleConcluido(tarefa.id)}
            >
              {tarefa.texto}
            </span>
            <button onClick={() => deletarTarefa(tarefa.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;