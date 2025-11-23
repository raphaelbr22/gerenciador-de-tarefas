import React, { useState, useReducer, createContext, useContext } from "react";

// ---------------- CONTEXTO GLOBAL ----------------
const TarefasContext = createContext();

const initialState = {
  tarefas: [],
  filtro: "todas", // todas | concluidas | pendentes
};

function tarefasReducer(state, action) {
  switch (action.type) {
    case "ADICIONAR":
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          {
            id: Date.now(),
            nome: action.payload,
            concluida: false,
          },
        ],
      };

    case "TOGGLE":
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.payload
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };

    case "FILTRO":
      return { ...state, filtro: action.payload };

    default:
      return state;
  }
}

// ---------------- COMPONENTE TAREFA ----------------
function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <li style={{ marginBottom: 8 }}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch({ type: "TOGGLE", payload: tarefa.id })}
      />
      <span style={{ marginLeft: 8, textDecoration: tarefa.concluida ? "line-through" : "none" }}>
        {tarefa.nome}
      </span>
    </li>
  );
}

// ---------------- LISTA DE TAREFAS ----------------
function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);

  const tarefasFiltradas = state.tarefas.filter((t) => {
    if (state.filtro === "concluidas") return t.concluida;
    if (state.filtro === "pendentes") return !t.concluida;
    return true;
  });

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tarefasFiltradas.length === 0 && <p>Nenhuma tarefa encontrada</p>}
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

// ---------------- APP PRINCIPAL ----------------
export default function App() {
  const [state, dispatch] = useReducer(tarefasReducer, initialState);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim() === "") return;
    dispatch({ type: "ADICIONAR", payload: input });
    setInput("");
  }

  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      <div style={{ margin: "40px auto", width: 400 }}>
        <h1>Gerenciador de Tarefas</h1>

        {/* Campo para adicionar */}
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ width: 250, padding: 8 }}
        />
        <button onClick={adicionarTarefa} style={{ padding: "8px 12px", marginLeft: 10 }}>
          Adicionar
        </button>

        {/* Filtros */}
        <div style={{ marginTop: 20 }}>
          <button onClick={() => dispatch({ type: "FILTRO", payload: "todas" })}>
            Todas
          </button>
          <button
            onClick={() => dispatch({ type: "FILTRO", payload: "concluidas" })}
            style={{ marginLeft: 10 }}
          >
            Concluídas
          </button>
          <button
            onClick={() => dispatch({ type: "FILTRO", payload: "pendentes" })}
            style={{ marginLeft: 10 }}
          >
            Pendentes
          </button>
        </div>

        {/* Lista */}
        <div style={{ marginTop: 20 }}>
          <ListaDeTarefas />
        </div>
      </div>
    </TarefasContext.Provider>
  );
}