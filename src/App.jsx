import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TodoList from "./components/TodoList";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [tasks, setTasks] = useState([]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.setAttribute('data-bs-theme', !isDarkMode ? 'dark' : 'light');
  };

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false
    };
    setTasks(prev => [...prev, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className={`container-fluid ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="row">
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div className="mobile-overlay d-md-none" onClick={closeSidebar}></div>
        )}

        {/* Sidebar */}
        <div className={`col-md-2 sidebar d-none d-md-flex flex-column ${isSidebarOpen ? 'sidebar-mobile-open' : ''}`}>
          <Sidebar onClose={closeSidebar} />
        </div>

        {/* Main Content */}
        <div className="col-12 col-md-10 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Tasks</h3>
            <div className="d-flex align-items-center gap-4">
              <Header />
              <div className="d-flex align-items-center">
                <button 
                  className="btn btn-outline-secondary me-3"
                  onClick={toggleDarkMode}
                >
                  {isDarkMode ? '☀️' : '🌙'}
                </button>
                <button 
                  className="btn btn-outline-secondary d-md-none"
                  onClick={toggleSidebar}
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
          <div>
            <TaskForm onAddTask={addTask} />
            <TodoList 
              tasks={tasks}
              onDeleteTask={deleteTask}
              onToggleComplete={toggleComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
