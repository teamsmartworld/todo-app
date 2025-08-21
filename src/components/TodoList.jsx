import { useState } from "react";
import TodoItem from "./TodoItem";
import PropTypes from "prop-types";

function TodoList({ tasks, onDeleteTask, onToggleComplete }) {
  return (
    <div className="task-box">
      <h5>Todos ({tasks.length})</h5>
      {tasks.length === 0 ? (
        <p className="text-muted">No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <TodoItem 
            key={task.id} 
            id={task.id}
            title={task.title}
            description={task.description}
            dueDate={task.dueDate}
            completed={task.completed}
            onDelete={onDeleteTask}
            onToggleComplete={onToggleComplete}
          />
        ))
      )}
    </div>
  );
}

TodoList.propTypes = {
  tasks: PropTypes.array.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
};

export default TodoList;