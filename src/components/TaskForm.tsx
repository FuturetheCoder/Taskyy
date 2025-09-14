import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Input } from './Input';
import { Button } from './Button';
import { Task, TaskPriority, TaskStatus } from '../types/task';

interface TaskFormProps {
  initialValues?: Partial<Task>;
  onSubmit: (values: Partial<Task>) => Promise<void>;
  submitButtonTitle: string;
}

interface FormErrors {
  title?: string;
  description?: string;
  dueDate?: string;
}

export const TaskForm = ({ initialValues, onSubmit, submitButtonTitle }: TaskFormProps) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || new Date());
  const [priority, setPriority] = useState(initialValues?.priority || TaskPriority.MEDIUM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (values: { title: string; description: string; dueDate: Date; priority: TaskPriority }) => {
    const errors: FormErrors = {};
    if (!values.title.trim()) errors.title = 'Title is required';
    if (!values.description.trim()) errors.description = 'Description is required';
    return errors;
  };

  const handleSubmit = async () => {
    const values = { title, description, dueDate, priority };
    const formErrors = validateForm(values);

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      setLoading(true);
      await onSubmit({
        ...values,
        status: initialValues?.status || TaskStatus.TODO,
      });
    } finally {
      setLoading(false);
    }
  };

  const addDays = (days: number) => {
    const newDate = new Date(dueDate);
    newDate.setDate(newDate.getDate() + days);
    setDueDate(newDate);
  };

  const addHours = (hours: number) => {
    const newDate = new Date(dueDate);
    newDate.setHours(newDate.getHours() + hours);
    setDueDate(newDate);
  };

  return (
    <View style={styles.container}>
      <Input
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        error={errors.title}
      />
      <Input
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
        error={errors.description}
      />
      
      <View style={styles.dateSection}>
        <Text style={styles.dateLabel}>Due Date:</Text>
        <Text style={styles.currentDate}>
          {dueDate.toLocaleDateString()} {dueDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
        
        <View style={styles.dateButtons}>
          <TouchableOpacity style={styles.quickDateButton} onPress={() => addHours(1)}>
            <Text style={styles.quickDateText}>+1 Hour</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickDateButton} onPress={() => addHours(3)}>
            <Text style={styles.quickDateText}>+3 Hours</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickDateButton} onPress={() => addDays(1)}>
            <Text style={styles.quickDateText}>Tomorrow</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickDateButton} onPress={() => addDays(7)}>
            <Text style={styles.quickDateText}>Next Week</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.priorityContainer}>
        <Text style={styles.priorityLabel}>Priority:</Text>
        <View style={styles.priorityButtons}>
          {Object.values(TaskPriority).map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityButton,
                priority === p && styles.priorityButtonActive
              ]}
              onPress={() => setPriority(p)}
            >
              <Text style={[
                styles.priorityButtonText,
                priority === p && styles.priorityButtonTextActive
              ]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Button
        title={submitButtonTitle}
        onPress={handleSubmit}
        loading={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  dateSection: {
    gap: 12,
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  currentDate: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    textAlign: 'center',
  },
  dateButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickDateButton: {
    flex: 1,
    minWidth: '45%',
    padding: 10,
    backgroundColor: '#e9ecef',
    borderRadius: 6,
    alignItems: 'center',
  },
  quickDateText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  dateButton: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  priorityContainer: {
    gap: 8,
  },
  priorityLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  priorityButtonText: {
    fontSize: 14,
    color: '#333',
  },
  priorityButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
});