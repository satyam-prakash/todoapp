import { useState } from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('createdAt');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredTasks = tasks.filter(task => {
        // Filter by status
        if (filterStatus !== 'all' && task.status !== filterStatus) return false;

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            const titleMatch = task.title.toLowerCase().includes(query);
            const descMatch = task.description?.toLowerCase().includes(query);
            return titleMatch || descMatch;
        }

        return true;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        switch (sortBy) {
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            case 'dueDate':
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            case 'createdAt':
            default:
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });

    const taskCounts = {
        all: tasks.length,
        todo: tasks.filter(t => t.status === 'todo').length,
        'in-progress': tasks.filter(t => t.status === 'in-progress').length,
        done: tasks.filter(t => t.status === 'done').length
    };

    return (
        <div>
            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ marginBottom: '0.5rem' }}>Your Tasks</h2>
                    <p className="text-muted text-small">
                        {taskCounts.all} total • {taskCounts.todo} to do • {taskCounts['in-progress']} in progress • {taskCounts.done} done
                    </p>
                </div>

                {/* Search Bar */}
                <div style={{ marginBottom: '1rem' }}>
                    <input
                        type="text"
                        placeholder="🔍 Search tasks by title or description..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>

                    <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
                        <div>
                            <label htmlFor="filter" className="text-small" style={{ marginBottom: '0.25rem' }}>Filter:</label>
                            <select
                                id="filter"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                style={{ width: 'auto', minWidth: '140px' }}
                            >
                                <option value="all">All Tasks</option>
                                <option value="todo">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="sort" className="text-small" style={{ marginBottom: '0.25rem' }}>Sort by:</label>
                            <select
                                id="sort"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                style={{ width: 'auto', minWidth: '140px' }}
                            >
                                <option value="createdAt">Created Date</option>
                                <option value="dueDate">Due Date</option>
                                <option value="priority">Priority</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {sortedTasks.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        {searchQuery ? '🔍' : '📋'}
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>No tasks found</h3>
                    <p className="text-muted">
                        {searchQuery
                            ? `No tasks matching "${searchQuery}"`
                            : filterStatus === 'all'
                                ? 'Create your first task to get started!'
                                : `No tasks with status "${filterStatus}"`}
                    </p>
                </div>
            ) : (
                <div>
                    {sortedTasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onStatusChange={onStatusChange}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
