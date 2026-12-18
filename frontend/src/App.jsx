import "./App.css";
import UserCard from "./components/UserCard";
import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
  async function loadUsers() {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  }

  loadUsers();
}, []);


  function handleSubmit(event) {
    event.preventDefault();

    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    setUsers([...users, newUser]);
  }

  function handleDelete(id){
    setUsers(users.filter((user)=> user.id !== id));
  }

  return (
    <div className="app">
      <h1>Cadastro de usuários</h1>
      <h3>Preencha os dados para adicionar um novo usuário</h3>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>

      <div className="user-list">
        {users.map ((user)=> (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))}
        
      </div>
    </div>
  );
}

export default App;
