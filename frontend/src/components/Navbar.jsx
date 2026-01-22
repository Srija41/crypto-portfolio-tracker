import { logout } from "../utils/auth";

export default function Navbar() {
  return (
    <div>
      <h3>Crypto Portfolio</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
