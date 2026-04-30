export default function UserList({ users }) {
  if (users.length === 0) {
    return <p className="message">sorry, no users found</p>;
  }

  return (
    <div className="user-list">
      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <p className="user-name">{user.name}</p>
          <span className="user-email">{user.email}</span>
        </div>
      ))}
      
    </div>
  );
}
