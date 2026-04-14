import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import useLocalStorage from "../hooks/useLocalStorage";
import { useState } from "react";

export default function Board() {
  const [tasks, setTasks] = useLocalStorage("tasks", {
    todo: [],
    doing: [],
    done: [],
  });

  const [modal, setModal] = useState({ show: false, column: "todo" });

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const source = result.source.droppableId;
    const dest = result.destination.droppableId;

    const sourceTasks = Array.from(tasks[source]);
    const destTasks = Array.from(tasks[dest]);

    const [moved] = sourceTasks.splice(result.source.index, 1);
    destTasks.splice(result.destination.index, 0, moved);

    setTasks({ ...tasks, [source]: sourceTasks, [dest]: destTasks });
  };

  const addTask = (data) => {
    setTasks({
      ...tasks,
      [modal.column]: [...tasks[modal.column], { id: Date.now(), ...data }],
    });
    setModal({ show: false });
  };

  return (
    <>
      <TaskModal
        show={modal.show}
        onClose={() => setModal({ show: false })}
        onSave={addTask}
      />

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="row">

          {["todo", "doing", "done"].map((col) => (
            <div className="col-md-4" key={col}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="text-capitalize">{col}</h5>
                <button className="btn btn-sm btn-primary"
                  onClick={() => setModal({ show: true, column: col })}>
                  + Add
                </button>
              </div>

              <Droppable droppableId={col}>
                {(provided) => (
                  <div 
                    className="p-2 bg-light rounded"
                    style={{ minHeight: "300px" }}
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {tasks[col].map((task, index) => (
                      <Draggable draggableId={String(task.id)} index={index} key={task.id}>
                        {(provided) => (
                          <div ref={provided.innerRef}
                               {...provided.draggableProps}
                               {...provided.dragHandleProps}>
                            <TaskCard task={task} />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}

        </div>
      </DragDropContext>
    </>
  );
}
