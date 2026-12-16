import "./UserCard.css";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <img
        className="user-avatar"
        src={`https://robohash.org/${user.id}`}
        alt={user.name}
      />

      <div className="card-info">
        <p>Nome: {user.name}</p>
        <p>Email: {user.email}</p>
      </div>

      <div className="card-actions">
        <button type="button">Editar</button>
        <button type="button">Excluir</button>
      </div>
      
    </div>
  );
}

export default UserCard;
