package com.example.ems.service;

import com.example.ems.entity.Employee;
import com.example.ems.entity.Task;
import com.example.ems.entity.TaskStatus;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.repository.EmployeeRepository;
import com.example.ems.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public Task createTask(Task task, Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found for this id :: " + employeeId));

        task.setEmployee(employee);
        task.setStatus(TaskStatus.PENDING); // Default status
        return taskRepository.save(task);
    }

    public List<Task> getTasksByEmployeeId(Long employeeId) {
        // Verify employee exists? Not strictly necessary if query returns empty, but
        // good practice.
        return taskRepository.findByEmployee_Id(employeeId);
    }

    public Task updateTaskStatus(Long taskId, TaskStatus status) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found for this id :: " + taskId));

        task.setStatus(status);
        return taskRepository.save(task);
    }
}
