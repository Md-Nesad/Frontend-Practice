import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-center mt-10 text-3xl font-bold">Dashboard Page</h1>

      <nav>
        <Link to="/dashboard/home">Home</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <Outlet />
    </div>
  );
}
