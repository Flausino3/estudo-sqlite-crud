import "./UserCard.css";

function UserCard({ user, onDelete }) {
  return (
    <div className="user-card">
      <div className="user-image">
        {user.name.charAt(0).toUpperCase()}
      </div>

      <div className="card-info">
        <p><strong>Nome:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div className="card-actions">
        <button type="button">Editar</button>
        <button type="button" onClick={() => onDelete(user.id)}>Excluir</button>
      </div>

    </div>
  );
}

export default UserCard;
