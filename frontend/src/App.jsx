import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Cadastro de usuários</h1>

      <form action="">
        <input placeholder="Nome" type="text" />

        <input placeholder="Email" type="email" />

        <input placeholder="Idade" type="number" />

        <button type="submit">Cadastrar</button>
      </form>

      <div className="user-list">
        <p>Usuários Cadastrados:</p>
      </div>
    </div>
  );
}

export default App;
