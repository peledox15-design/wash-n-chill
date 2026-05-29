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