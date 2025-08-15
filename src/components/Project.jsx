import { useRef } from "react";

export default function Project({ project, handleOperation }) {
  const inputValue = useRef();

  function handleSubmit(event) {
    event.preventDefault()
    const newTask = inputValue.current.value; 
    const newTaskId = Date.now().toString();
    
    newTask.trim() === ""
      ? undefined
      : handleOperation(project.projectId, [newTask, newTaskId], "addTask");

    inputValue.current.value = "";
  }

  return (
    project && (
      <>
        <section className="flex flex-col">
          <div>
            <button
              className="bg-gray-400"
              onClick={() =>
                handleOperation(project.projectId, null, "removeProject")
              }
            >
              Delete Project
            </button>
            <h2>{project.projectTitle}</h2>
            <p>{project.projectDesc}</p>
            <p>{project.projectDueDate}</p>
          </div>
          <div>
            <h2>Tasks</h2>
            <form onSubmit={(e) => handleSubmit(e)}>
              <label htmlFor="task"></label>
              <input
                type="text"
                id="task"
                className="bg-slate-200"
                ref={inputValue}
              />
              <button type="submit" className="bg-slate-300">
                Add Task
              </button>
            </form>
          </div>
        </section>

        {/* tasks */}
        <section>
          {project.projectTasks &&
            project.projectTasks.map((task, index) => (
              <div key={index}>
                <p>{task[0]}</p>
                <button
                  className="bg-slate-400"
                  onClick={() =>
                    handleOperation(project.projectId, task, "removeTask")
                  }
                >
                  Clear
                </button>
              </div>
            ))}
        </section>
      </>
    )
  );
}
