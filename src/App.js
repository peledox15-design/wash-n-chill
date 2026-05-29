import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Wash 'N Chill Login</h1>

        <input type="email" placeholder="Email" style={styles.input} />
        <input type="password" placeholder="Password" style={styles.input} />

        <button
          style={styles.button}
          onClick={() => navigate("/dashboard")}
        >
          Login
        </button>

        <p>
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Register</h1>

        <input type="email" placeholder="Email" style={styles.input} />
        <input type="password" placeholder="Password" style={styles.input} />

        <button
          style={styles.button}
          onClick={() => navigate("/")}
        >
          Create Account
        </button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40 }}>
      <h1>Wash 'N Chill Dashboard</h1>

      <div style={styles.grid}>
        <button
          style={styles.dashboardCard}
          onClick={() => navigate("/customers")}
        >
          Customers
        </button>

        <button
          style={styles.dashboardCard}
          onClick={() => navigate("/daily-income")}
        >
          Daily Income
        </button>

        <button
          style={styles.dashboardCard}
          onClick={() => navigate("/monthly-income")}
        >
          Monthly Income
        </button>
      </div>
    </div>
  );
}

function Customers({ records, setRecords }) {
  const [date, setDate] = React.useState("");
  const [name, setName] = React.useState("");
  const [service, setService] = React.useState("");
  const [cost, setCost] = React.useState("");

  const addRecord = () => {
    if (!date || !name || !service || !cost) {
      alert("Fill all fields");
      return;
    }

    const newRecord = {
      date,
      name,
      service,
      cost: Number(cost)
    };

    setRecords([...records, newRecord]);

    setDate("");
    setName("");
    setService("");
    setCost("");

    alert("Record Added");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Customers Page</h1>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={styles.input}
      />

      <input
        type="text"
        placeholder="Customer Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <input
        type="text"
        placeholder="Service"
        value={service}
        onChange={(e) => setService(e.target.value)}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="Cost"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
        style={styles.input}
      />

      <button
        style={styles.button}
        onClick={addRecord}
      >
        Add Record
      </button>

      <div style={{ marginTop: 30 }}>
        {records.map((record, index) => (
          <div
            key={index}
            style={styles.dashboardCard}
          >
            <p>Date: {record.date}</p>
            <p>Name: {record.name}</p>
            <p>Service: {record.service}</p>
            <p>Cost: ₱{record.cost}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyIncome({ records }) {
  const total = records.reduce(
    (sum, record) => sum + record.cost,
    0
  );

  return (
    <div style={{ padding: 40 }}>
      <h1>Daily Income</h1>

      <div style={styles.dashboardCard}>
        ₱{total}
      </div>
    </div>
  );
}

function MonthlyIncome({ records }) {
  const total = records.reduce(
    (sum, record) => sum + record.cost,
    0
  );

  return (
    <div style={{ padding: 40 }}>
      <h1>Monthly Income</h1>

      <div style={styles.dashboardCard}>
        ₱{total}
      </div>
    </div>
  );
}

function App() {
  const [records, setRecords] = React.useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/customers"
          element={
            <Customers
              records={records}
              setRecords={setRecords}
            />
          }
        />

        <Route
          path="/daily-income"
          element={<DailyIncome records={records} />}
        />

        <Route
          path="/monthly-income"
          element={<MonthlyIncome records={records} />}
        />
      </Routes>
    </BrowserRouter>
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
    padding: 40,
    borderRadius: 15,
    width: 350,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  title: {
    marginBottom: 20,
    color: "#1565c0"
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: 12,
    border: "none",
    borderRadius: 8,
    background: "#1565c0",
    color: "white",
    cursor: "pointer"
  },

  grid: {
    display: "flex",
    gap: 20,
    marginTop: 30,
    flexWrap: "wrap"
  },

  dashboardCard: {
    background: "white",
    padding: 25,
    borderRadius: 15,
    width: 250,
    border: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginTop: 15
  },

  modernCard: {
    background: "white",
    border: "none",
    borderRadius: 20,
    padding: 30,
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontSize: 18
  }
};


export default App;