import { useState, useEffect } from "react";

export default function TaskModal({ show, onClose, onSave, task }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [due, setDue] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setPriority(task.priority);
      setDue(task.due || "");
    }
  }, [task]);

  if (!show) return null;

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">{task ? "Edit Task" : "New Task"}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <input 
              className="form-control mb-3"
              placeholder="Task title..."
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <select className="form-control mb-3" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input type="date" className="form-control" value={due} onChange={(e) => setDue(e.target.value)} />
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={() => onSave({ title, priority, due })}>
              Save
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
