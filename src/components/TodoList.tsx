import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, Edit3, X, Pin, Hash, Filter } from 'lucide-react';
import { Todo, UserStats } from '../types';
import { saveTodos, loadTodos, saveUserStats, updateAchievements } from '../utils/storage';
import { isToday } from '../utils/dateUtils';

interface TodoListProps {
  userStats: UserStats;
  onStatsUpdate: (stats: UserStats) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ userStats, onStatsUpdate }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [newTodoTags, setNewTodoTags] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editTags, setEditTags] = useState('');
  const [filterTag, setFilterTag] = useState<string>('');
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const parseTags = (tagString: string): string[] => {
    return tagString
      .split(/[,\s]+/)
      .map(tag => tag.replace(/^#/, '').trim())
      .filter(tag => tag.length > 0);
  };

  const addTodo = () => {
    if (newTodoText.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: newTodoText.trim(),
        completed: false,
        createdAt: new Date(),
        pinned: false,
        tags: parseTags(newTodoTags),
      };
      setTodos([newTodo, ...todos]);
      setNewTodoText('');
      setNewTodoTags('');
    }
  };

  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        const wasCompleted = todo.completed;
        const newCompleted = !wasCompleted;
        
        if (newCompleted && !wasCompleted) {
          // Task completed
          const newStats = {
            ...userStats,
            totalTasksCompleted: userStats.totalTasksCompleted + 1,
            todayCompleted: isToday(new Date()) ? userStats.todayCompleted + 1 : userStats.todayCompleted,
          };
          
          // Update streak logic would go here
          const updatedStats = updateAchievements(newStats);
          onStatsUpdate(updatedStats);
          saveUserStats(updatedStats);
          
          return { ...todo, completed: true, completedAt: new Date() };
        } else if (!newCompleted && wasCompleted) {
          // Task uncompleted
          const newStats = {
            ...userStats,
            totalTasksCompleted: Math.max(0, userStats.totalTasksCompleted - 1),
            todayCompleted: isToday(todo.completedAt || new Date()) ? Math.max(0, userStats.todayCompleted - 1) : userStats.todayCompleted,
          };
          
          const updatedStats = updateAchievements(newStats);
          onStatsUpdate(updatedStats);
          saveUserStats(updatedStats);
          
          return { ...todo, completed: false, completedAt: undefined };
        }
      }
      return todo;
    });
    
    setTodos(updatedTodos);
  };

  const deleteTodo = (id: string) => {
    const todoToDelete = todos.find(t => t.id === id);
    if (todoToDelete?.completed) {
      // Adjust stats if deleting a completed task
      const newStats = {
        ...userStats,
        totalTasksCompleted: Math.max(0, userStats.totalTasksCompleted - 1),
        todayCompleted: isToday(todoToDelete.completedAt || new Date()) ? Math.max(0, userStats.todayCompleted - 1) : userStats.todayCompleted,
      };
      
      const updatedStats = updateAchievements(newStats);
      onStatsUpdate(updatedStats);
      saveUserStats(updatedStats);
    }
    
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const togglePin = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, pinned: !todo.pinned } : todo
    ));
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditTags(todo.tags.join(', '));
  };

  const saveEdit = () => {
    if (editText.trim() && editingId) {
      setTodos(todos.map(todo =>
        todo.id === editingId 
          ? { ...todo, text: editText.trim(), tags: parseTags(editTags) } 
          : todo
      ));
      setEditingId(null);
      setEditText('');
      setEditTags('');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditTags('');
  };

  const allTags = Array.from(new Set(todos.flatMap(todo => todo.tags))).sort();
  
  const filteredTodos = todos.filter(todo => {
    if (filterTag && !todo.tags.includes(filterTag)) return false;
    if (!showCompleted && todo.completed) return false;
    return true;
  });

  const pinnedTodos = filteredTodos.filter(todo => todo.pinned && !todo.completed);
  const activeTodos = filteredTodos.filter(todo => !todo.pinned && !todo.completed);
  const completedTodos = filteredTodos.filter(todo => todo.completed);

  return (
    <div className="min-h-screen bg-gray-900 pb-24">
      <div className="p-6 pt-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">Tasks</h1>
          <p className="text-gray-400 text-lg">Stay organized and productive</p>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-3">
          <div className="flex gap-3 items-center">
            <Filter className="text-gray-400" size={20} />
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none"
            >
              <option value="">All tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>#{tag}</option>
              ))}
            </select>
            <button
              onClick={() => setShowCompleted(!showCompleted)}
              className={`px-4 py-2 rounded-xl transition-all ${
                showCompleted 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-700 text-gray-300'
              }`}
            >
              {showCompleted ? 'Hide' : 'Show'} Completed
            </button>
          </div>
        </div>

        <div className="mb-8">
          <div className="space-y-3">
            <input
              type="text"
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && addTodo()}
              placeholder="Add a new task..."
              className="w-full bg-gray-800 text-white px-5 py-4 rounded-2xl border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors text-lg"
            />
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Hash className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={newTodoTags}
                  onChange={(e) => setNewTodoTags(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  placeholder="Tags (e.g., work, personal)"
                  className="w-full bg-gray-800 text-white pl-12 pr-5 py-3 rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors"
                />
              </div>
              <button
                onClick={addTodo}
                className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-6 py-3 rounded-xl transition-all duration-200 transform active:scale-95 flex items-center gap-2 font-medium shadow-lg"
              >
                <Plus size={20} />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {pinnedTodos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-5 flex items-center gap-3">
              <Pin className="text-yellow-400" size={24} />
              Pinned Tasks
              <span className="bg-yellow-600 text-white text-sm px-3 py-1 rounded-full font-medium">
                {pinnedTodos.length}
              </span>
            </h2>
            <div className="space-y-4">
              {pinnedTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isEditing={editingId === todo.id}
                  editText={editText}
                  editTags={editTags}
                  onEditTextChange={setEditText}
                  onEditTagsChange={setEditTags}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onTogglePin={togglePin}
                  onStartEdit={startEditing}
                  onSaveEdit={saveEdit}
                  onCancelEdit={cancelEdit}
                />
              ))}
            </div>
          </div>
        )}

        {activeTodos.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-white mb-5 flex items-center gap-3">
              Active Tasks
              <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full font-medium">
                {activeTodos.length}
              </span>
            </h2>
            <div className="space-y-4">
              {activeTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isEditing={editingId === todo.id}
                  editText={editText}
                  editTags={editTags}
                  onEditTextChange={setEditText}
                  onEditTagsChange={setEditTags}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onTogglePin={togglePin}
                  onStartEdit={startEditing}
                  onSaveEdit={saveEdit}
                  onCancelEdit={cancelEdit}
                />
              ))}
            </div>
          </div>
        )}

        {showCompleted && completedTodos.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold text-white mb-5 flex items-center gap-3">
              Completed
              <span className="bg-green-600 text-white text-sm px-3 py-1 rounded-full font-medium">
                {completedTodos.length}
              </span>
            </h2>
            <div className="space-y-4">
              {completedTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isEditing={editingId === todo.id}
                  editText={editText}
                  editTags={editTags}
                  onEditTextChange={setEditText}
                  onEditTagsChange={setEditTags}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onTogglePin={togglePin}
                  onStartEdit={startEditing}
                  onSaveEdit={saveEdit}
                  onCancelEdit={cancelEdit}
                />
              ))}
            </div>
          </div>
        )}

        {filteredTodos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-500 text-xl mb-3">
              {filterTag ? `No tasks with #${filterTag}` : 'No tasks yet'}
            </div>
            <div className="text-gray-600 text-lg">
              {filterTag ? 'Try a different filter' : 'Add your first task to get started!'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  editText: string;
  editTags: string;
  onEditTextChange: (text: string) => void;
  onEditTagsChange: (tags: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onStartEdit: (todo: Todo) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  isEditing,
  editText,
  editTags,
  onEditTextChange,
  onEditTagsChange,
  onToggle,
  onDelete,
  onTogglePin,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}) => {
  return (
    <div className={`bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-5 transition-all duration-200 border ${
      todo.completed 
        ? 'opacity-75 border-gray-700/50' 
        : todo.pinned 
          ? 'border-yellow-500/30 shadow-lg shadow-yellow-500/10' 
          : 'border-gray-700/30 hover:border-gray-600/50'
    }`}>
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editText}
            onChange={(e) => onEditTextChange(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') onSaveEdit();
              if (e.key === 'Escape') onCancelEdit();
            }}
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none text-lg"
            autoFocus
          />
          <div className="relative">
            <Hash className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              value={editTags}
              onChange={(e) => onEditTagsChange(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') onSaveEdit();
                if (e.key === 'Escape') onCancelEdit();
              }}
              placeholder="Tags"
              className="w-full bg-gray-700 text-white pl-12 pr-4 py-2 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              onClick={onCancelEdit}
              className="bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-white px-4 py-2 rounded-xl transition-all duration-200 transform active:scale-95"
            >
              <X size={18} />
            </button>
            <button
              onClick={onSaveEdit}
              className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-4 py-2 rounded-xl transition-all duration-200 transform active:scale-95"
            >
              <Check size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <button
                onClick={() => onToggle(todo.id)}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 transform active:scale-95 ${
                  todo.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-500 hover:border-purple-400'
                }`}
              >
                {todo.completed && <Check size={14} />}
              </button>
              <div className="flex-1">
                <span className={`text-white transition-all text-lg block ${
                  todo.completed ? 'line-through text-gray-400' : ''
                }`}>
                  {todo.text}
                </span>
                {todo.tags.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {todo.tags.map(tag => (
                      <span
                        key={tag}
                        className="bg-purple-600/20 text-purple-300 px-2 py-1 rounded-lg text-xs border border-purple-500/30"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onTogglePin(todo.id)}
                className={`transition-all duration-200 transform active:scale-95 p-2 rounded-lg ${
                  todo.pinned 
                    ? 'text-yellow-400 bg-yellow-400/10' 
                    : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10'
                }`}
              >
                <Pin size={18} />
              </button>
              {!todo.completed && (
                <button
                  onClick={() => onStartEdit(todo)}
                  className="text-gray-400 hover:text-purple-400 hover:bg-purple-400/10 transition-all duration-200 transform active:scale-95 p-2 rounded-lg"
                >
                  <Edit3 size={18} />
                </button>
              )}
              <button
                onClick={() => onDelete(todo.id)}
                className="text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 transform active:scale-95 p-2 rounded-lg"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};