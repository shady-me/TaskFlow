
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  CircleAlert,
  Plus,
  Search,
  Bell,
  Trash2,
  CheckCircle2,
  LoaderCircle,
  Edit2,
  X,
  ListTodo,
} from "lucide-react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  // Fetch tasks from the backend
  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTasks();
      setTasks(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load tasks. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Reset the form
  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });

    setEditingId(null);
    setError("");
  };

  // Open create task modal
  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  // Open edit task modal
  const openEditForm = (task) => {
    setEditingId(task._id);

    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
    });

    setError("");
    setShowForm(true);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Create or update task
  const handleSubmitTask = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    const taskData = {
      ...form,
      title: form.title.trim(),
      dueDate: form.dueDate || null,
    };

    try {
      if (editingId) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      setShowForm(false);
      resetForm();
      await loadTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save task. Please try again."
      );
    }
  };

  // Change task status
  const handleStatusChange = async (task) => {
    const statusFlow = {
      Pending: "In Progress",
      "In Progress": "Completed",
      Completed: "Pending",
    };

    const newStatus = statusFlow[task.status];

    try {
      setUpdatingId(task._id);

      await updateTask(task._id, {
        status: newStatus,
      });

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === task._id
            ? { ...item, status: newStatus }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update task status."
      );

      await loadTasks();
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete task."
      );
    }
  };

  // Get status action label
  const getStatusAction = (status) => {
    if (status === "Pending") return "Start Task";
    if (status === "In Progress") return "Complete Task";
    return "Reopen Task";
  };

  // Filter and search tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Dashboard statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: <ListTodo size={22} />,
      color: "purple",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: <Clock size={22} />,
      color: "orange",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: <CircleAlert size={22} />,
      color: "blue",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: <CheckCircle2 size={22} />,
      color: "green",
    },
  ];

  // Format due date
  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Close modal and reset form
  const closeForm = () => {
    setShowForm(false);
    resetForm();
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <CheckSquare size={25} />
          </div>

          <h2>TaskFlow</h2>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <button
            className="nav-item active"
            onClick={() => setFilter("All")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="nav-item"
            onClick={() => setFilter("All")}
          >
            <CheckSquare size={19} />
            <span>All Tasks</span>
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">TASK STATUS</p>

          {["All", "Pending", "In Progress", "Completed"].map(
            (status) => (
              <button
                key={status}
                className={`nav-item ${
                  filter === status ? "active" : ""
                }`}
                onClick={() => setFilter(status)}
              >
                {status === "All" && <ListTodo size={19} />}
                {status === "Pending" && <Clock size={19} />}
                {status === "In Progress" && (
                  <CircleAlert size={19} />
                )}
                {status === "Completed" && (
                  <CheckCircle2 size={19} />
                )}

                <span>{status}</span>
              </button>
            )
          )}
        </div>

        <div className="sidebar-footer">
          <p>Stay organized.</p>
          <span>Make every day productive.</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div>
            <p className="topbar-subtitle">WORKSPACE</p>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-actions">
            <button
              className="icon-button"
              aria-label="Notifications"
              type="button"
            >
              <Bell size={20} />
            </button>

            <div className="profile-avatar">A</div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <p className="welcome-date">
              YOUR PERSONAL WORKSPACE
            </p>

            <h1>Welcome back!</h1>

            <p className="welcome-description">
              Here's what's happening with your tasks today.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={openCreateForm}
          >
            <Plus size={19} />
            Create New Task
          </button>
        </section>

        {/* Error Message */}
        {error && !showForm && (
          <div className="error-message">
            {error}
            <button onClick={() => setError("")} aria-label="Dismiss error">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </section>

        {/* Task Section */}
        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>

            <span className="task-count">
              {filteredTasks.length} Tasks
            </span>
          </div>

          {/* Search */}
          <div className="task-toolbar">
            <div className="search-box">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Task List */}
          {loading ? (
            <div className="loading-state">
              <LoaderCircle className="spinner" size={30} />
              <p>Loading tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <CheckSquare size={32} />
              </div>

              <h3>No tasks found</h3>

              <p>
                {search
                  ? "Try searching with another keyword."
                  : "Create your first task to get started."}
              </p>

              {!search && (
                <button
                  className="primary-button"
                  onClick={openCreateForm}
                >
                  <Plus size={18} />
                  Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-main">
                    <div className="task-check">
                      <CheckCircle2
                        size={22}
                        className={
                          task.status === "Completed"
                            ? "completed-check"
                            : ""
                        }
                      />
                    </div>

                    <div className="task-details">
                      <h3
                        className={
                          task.status === "Completed"
                            ? "completed-title"
                            : ""
                        }
                      >
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="task-description">
                          {task.description}
                        </p>
                      )}

                      <div className="task-meta">
                        <span
                          className={`status-badge ${task.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {task.status}
                        </span>

                        <span
                          className={`priority-badge ${task.priority.toLowerCase()}`}
                        >
                          {task.priority} Priority
                        </span>

                        <span className="task-date">
                          <Clock size={14} />
                          {formatDate(task.dueDate)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      className="status-change-button"
                      onClick={() => handleStatusChange(task)}
                      disabled={updatingId === task._id}
                    >
                      {updatingId === task._id
                        ? "Updating..."
                        : getStatusAction(task.status)}
                    </button>

                    <button
                      className="edit-button"
                      onClick={() => openEditForm(task)}
                      aria-label="Edit task"
                      title="Edit task"
                    >
                      <Edit2 size={18} />
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(task._id)}
                      aria-label="Delete task"
                      title="Delete task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Create / Edit Modal */}
      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeForm}
        >
          <form
            className="task-form"
            onSubmit={handleSubmitTask}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="form-header">
              <div>
                <p className="form-subtitle">
                  TASK MANAGEMENT
                </p>

                <h2>
                  {editingId ? "Edit Task" : "Create New Task"}
                </h2>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <label htmlFor="title">Task Title *</label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter task title"
              value={form.title}
              onChange={handleInputChange}
              required
              minLength={2}
              maxLength={100}
            />

            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              placeholder="Add task details..."
              value={form.description}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
            />

            <div className="form-row">
              <div>
                <label htmlFor="priority">Priority</label>

                <select
                  id="priority"
                  name="priority"
                  value={form.priority}
                  onChange={handleInputChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label htmlFor="status">Status</label>

                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleInputChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <label htmlFor="dueDate">Due Date</label>

            <input
              id="dueDate"
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={handleInputChange}
            />

            <div className="form-buttons">
              <button
                type="button"
                className="cancel-button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button
                className="primary-button submit-button"
                type="submit"
              >
                {editingId ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
