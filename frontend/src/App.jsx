import "./App.css";
import UserCard from "./components/UserCard";
import { use, useState } from "react";

function App() {
  const [name, setName] = useState("felipe");
  const [email, setEmail] = useState("felipe@email.com");
  const [users, setUsers] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    console.log(users);

    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    setUsers([...users, newUser]);
  }

  return (
    <div className="app">
      <h1>Cadastro de usuários</h1>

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
          <UserCard key={user.id} user={user}/>

        ))}
        
      </div>
    </div>
  );
}

export default App;
