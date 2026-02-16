import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUserEmail(null);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        setUserEmail(user.email);
      } else {
        setUserEmail(null);
      }
    });
    return unsubscribe;
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

        {userEmail ? (
          <>
            <h3>Logged in as: {userEmail}</h3>
            <button className="btn-primary" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <input
              placeholder="Email"
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            />

            <button className="btn-primary" onClick={handleLogin}>
              {loading ? "Loading..." : "Login"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
