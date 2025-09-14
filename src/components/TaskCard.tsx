import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task, TaskPriority, TaskStatus } from '../types/task';
import { useTasks } from '../context/TaskContext';

interface TaskCardProps {
  task: Task;
  onPress: (task: Task) => void;
}

export const TaskCard = ({ task, onPress }: TaskCardProps) => {
  const { updateTask, deleteTask } = useTasks();

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.HIGH:
        return '#ff4444';
      case TaskPriority.MEDIUM:
        return '#ffbb33';
      case TaskPriority.LOW:
        return '#00C851';
    }
  };

  const handleToggleComplete = async () => {
    const newStatus = task.status === TaskStatus.COMPLETED ? TaskStatus.TODO : TaskStatus.COMPLETED;
    await updateTask(task.id, { status: newStatus });
  };

  const handleDelete = async () => {
    await deleteTask(task.id);
  };

  const isCompleted = task.status === TaskStatus.COMPLETED;

  return (
    <View style={styles.card}>
      <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />
      <TouchableOpacity style={styles.content} onPress={() => onPress(task)}>
        <Text style={[styles.title, isCompleted && styles.completedText]}>{task.title}</Text>
        <Text style={[styles.description, isCompleted && styles.completedText]} numberOfLines={2}>
          {task.description}
        </Text>
        <Text style={styles.date}>
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </Text>
        <Text style={[styles.status, { color: isCompleted ? '#00C851' : '#ffbb33' }]}>
          {task.status}
        </Text>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.completeButton]} 
          onPress={handleToggleComplete}
        >
          <Text style={styles.actionButtonText}>
            {isCompleted ? '↶' : '✓'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]} 
          onPress={handleDelete}
        >
          <Text style={styles.actionButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priorityIndicator: {
    width: 4,
    borderRadius: 4,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  actions: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginLeft: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  completeButton: {
    backgroundColor: '#00C851',
  },
  deleteButton: {
    backgroundColor: '#ff4444',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 