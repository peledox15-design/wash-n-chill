import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Wash 'N Chill Register</h1>

        <input type="email" placeholder="Email" style={styles.input} />

        <input type="password" placeholder="Password" style={styles.input} />

        <button
          style={styles.button}
          onClick={() => navigate("/")}
        >
          Register
        </button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef4ff"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    width: "320px"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#1565c0",
    color: "white",
    border: "none"
  }
};

export default Register;