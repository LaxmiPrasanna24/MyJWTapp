export default function Dashboard() {
  const token = localStorage.getItem("token");

  return (
    <div>
      <h2>Dashboard Page</h2>
      <p>Token:</p>
      <p>{token}</p>
    </div>
  );
}