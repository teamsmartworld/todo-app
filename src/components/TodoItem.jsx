import PropTypes from "prop-types";

function TodoItem({ id, title = '', description = '', dueDate = '', completed = false, onDelete, onToggleComplete }) {
  return (
    <div className={`todo-item d-flex justify-content-between align-items-start p-3 mb-2 border rounded ${completed ? 'bg-light text-muted' : ''}`}>
      <div className="flex-grow-1">
        <div className="d-flex align-items-center mb-2">
          <input 
            type="checkbox" 
            className="form-check-input me-2"
            checked={completed}
            onChange={() => onToggleComplete(id)}
          />
          <h6 className={`mb-0 ${completed ? 'text-decoration-line-through' : ''}`}>
            {title || 'Untitled Task'}
          </h6>
        </div>
        <p className={`mb-1 ${completed ? 'text-decoration-line-through' : ''}`}>
          {description || 'No description'}
        </p>
        <small className="text-muted">Due: {dueDate || 'No due date'}</small>
      </div>
      <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => onDelete(id)}>
        ×
      </button>
    </div>
  );
}

TodoItem.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string,
  description: PropTypes.string,
  dueDate: PropTypes.string,
  completed: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
};

export default TodoItem;