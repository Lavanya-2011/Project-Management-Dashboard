const Dashboard = ({ projects }) => {
  const total = projects.length;
  const completed = projects.filter((p) => p.status === "Completed").length;
  const pending = projects.filter((p) => p.status === "Pending").length;
  const ongoing = projects.filter((p) => p.status === "Ongoing").length;

  return (
    <div className="dashboard">
      <div>Total: {total}</div>
      <div>✅ Completed: {completed}</div>
      <div>⏳ Pending: {pending}</div>
      <div>🚀 Ongoing: {ongoing}</div>
    </div>
  );
};

export default Dashboard;
