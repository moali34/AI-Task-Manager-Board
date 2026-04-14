export default function TaskCard({ task }) {
  return (
    <div className="card mb-2 shadow-sm">
      <div className="card-body">
        <h6 className="mb-1">{task.title}</h6>
        <span className={`badge bg-${task.priority === "High" ? "danger" : task.priority === "Medium" ? "warning" : "secondary"}`}>
          {task.priority}
        </span>
        {task.due && <p className="mt-2 text-muted small">Due: {task.due}</p>}
      </div>
    </div>
  );
}
