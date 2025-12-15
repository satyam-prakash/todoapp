export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const isOverdue = (dateString) => {
        if (!dateString) return false;
        return new Date(dateString) < new Date() && task.status !== 'done';
    };

    const getStatusBadgeClass = (status) => {
        const statusMap = {
            'todo': 'badge-todo',
            'in-progress': 'badge-in-progress',
            'done': 'badge-done'
        };
        return `badge ${statusMap[status] || 'badge-todo'}`;
    };

    const getPriorityBadgeClass = (priority) => {
        const priorityMap = {
            'low': 'badge-low',
            'medium': 'badge-medium',
            'high': 'badge-high'
        };
        return `badge ${priorityMap[priority] || 'badge-medium'}`;
    };

    const handleQuickStatusChange = () => {
        const statusFlow = {
            'todo': 'in-progress',
            'in-progress': 'done',
            'done': 'todo'
        };
        onStatusChange(task._id, statusFlow[task.status]);
    };

    return (
        <div className="card slide-in" style={{ marginBottom: '1rem' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '0.75rem' }}>
                <div className="flex gap-sm">
                    <span className={getStatusBadgeClass(task.status)}>
                        {task.status === 'in-progress' ? 'In Progress' : task.status}
                    </span>
                    <span className={getPriorityBadgeClass(task.priority)}>
                        {task.priority}
                    </span>
                </div>
                {task.dueDate && (
                    <span
                        className="text-small"
                        style={{
                            color: isOverdue(task.dueDate) ? 'var(--priority-high)' : 'var(--text-muted)'
                        }}
                    >
                        {isOverdue(task.dueDate) ? '⚠️ ' : '📅 '}
                        {formatDate(task.dueDate)}
                    </span>
                )}
            </div>

            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                {task.title}
            </h3>

            {task.description && (
                <p className="text-muted text-small" style={{ marginBottom: '1rem' }}>
                    {task.description}
                </p>
            )}

            <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
                <button
                    onClick={handleQuickStatusChange}
                    className="btn btn-primary btn-small"
                    title="Change status"
                >
                    {task.status === 'done' ? '🔄 Reopen' : task.status === 'in-progress' ? '✅ Complete' : '▶️ Start'}
                </button>
                <button
                    onClick={() => onEdit(task)}
                    className="btn btn-secondary btn-small"
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this task?')) {
                            onDelete(task._id);
                        }
                    }}
                    className="btn btn-danger btn-small"
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
}
