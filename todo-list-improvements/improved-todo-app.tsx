// Enhanced version with improvements and optional features

import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Text,
  Alert,
} from 'react-native';

// Enhanced Task interface
interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

// Filter types
type FilterType = 'all' | 'completed' | 'incomplete';

// Enhanced TaskItem component
const TaskItem: React.FC<{
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (newTitle: string) => void;
}> = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.title);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(editText.trim());
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  return (
    <View style={[
      styles.taskItem,
      task.completed && styles.completedTask
    ]}>
      {isEditing ? (
        <View style={styles.editContainer}>
          <TextInput
            style={styles.editInput}
            value={editText}
            onChangeText={setEditText}
            onSubmitEditing={handleEdit}
            autoFocus
          />
          <TouchableOpacity onPress={handleEdit} style={styles.saveButton}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setIsEditing(false)} 
            style={styles.cancelButton}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.taskTextContainer}>
            <Text style={[
              styles.taskText,
              task.completed && styles.completedText
            ]}>
              {task.title}
            </Text>
          </TouchableOpacity>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              onPress={onToggle} 
              style={[styles.button, task.completed ? styles.undoButton : styles.completeButton]}
            >
              <Text style={styles.buttonText}>
                {task.completed ? 'Undo' : 'Complete'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

// Filter buttons component
const FilterButtons: React.FC<{
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: { all: number; completed: number; incomplete: number };
}> = ({ currentFilter, onFilterChange, taskCounts }) => {
  return (
    <View style={styles.filterContainer}>
      <TouchableOpacity
        style={[styles.filterButton, currentFilter === 'all' && styles.activeFilter]}
        onPress={() => onFilterChange('all')}
      >
        <Text style={styles.filterText}>All ({taskCounts.all})</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.filterButton, currentFilter === 'incomplete' && styles.activeFilter]}
        onPress={() => onFilterChange('incomplete')}
      >
        <Text style={styles.filterText}>Active ({taskCounts.incomplete})</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.filterButton, currentFilter === 'completed' && styles.activeFilter]}
        onPress={() => onFilterChange('completed')}
      >
        <Text style={styles.filterText}>Completed ({taskCounts.completed})</Text>
      </TouchableOpacity>
    </View>
  );
};

// Main component
export default function EnhancedTodoApp() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTask = () => {
    if (taskText.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: taskText.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTasks(prev => [newTask, ...prev]);
      setTaskText('');
    }
  };

  const toggleComplete = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const editTask = (id: string, newTitle: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'incomplete':
        return !task.completed;
      default:
        return true;
    }
  });

  // Sort tasks by creation time (newest first)
  const sortedTasks = filteredTasks.sort((a, b) => 
    b.createdAt.getTime() - a.createdAt.getTime()
  );

  // Calculate task counts
  const taskCounts = {
    all: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    incomplete: tasks.filter(t => !t.completed).length,
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <Text style={styles.title}>Todo List</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Add a new task..."
            value={taskText}
            onChangeText={setTaskText}
            style={styles.input}
            onSubmitEditing={addTask}
            returnKeyType="done"
          />
          <TouchableOpacity onPress={addTask} style={styles.addButton}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <FilterButtons
          currentFilter={filter}
          onFilterChange={setFilter}
          taskCounts={taskCounts}
        />

        <FlatList
          data={sortedTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={() => toggleComplete(item.id)}
              onDelete={() => deleteTask(item.id)}
              onEdit={(newTitle) => editTask(item.id, newTitle)}
            />
          )}
          style={styles.taskList}
          showsVerticalScrollIndicator={false}
        />
        
        {tasks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Enhanced styles
const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#e9ecef',
    alignItems: 'center',
  },
  activeFilter: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  taskList: {
    flex: 1,
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  completedTask: {
    backgroundColor: '#f8f9fa',
    opacity: 0.8,
  },
  taskTextContainer: {
    flex: 1,
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: '#28a745',
  },
  undoButton: {
    backgroundColor: '#ffc107',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 14,
  },
  editContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  editInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#28a745',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
};
