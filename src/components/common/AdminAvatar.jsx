export default function AdminAvatar({ user, small = false, large = false }) {
  const name = user.displayName || user.name || user.email || "A";
  return (
    <div className={`avatar${small ? " small" : ""}${large ? " large" : ""}`}>
      {user.avatar ? (
        <img src={user.avatar} alt={`${name} profile`} />
      ) : (
        name.slice(0, 1).toUpperCase()
      )}
    </div>
  );
}
