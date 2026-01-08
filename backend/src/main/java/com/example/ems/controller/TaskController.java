package com.example.ems.controller;

import com.example.ems.entity.Task;
import com.example.ems.entity.TaskStatus;
import com.example.ems.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    // Payload: { "title": "...", "description": "...", "employeeId": 1 }
    @PostMapping
    public Task createTask(@RequestBody CreateTaskRequest request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        return taskService.createTask(task, request.getEmployeeId());
    }

    @GetMapping("/employee/{employeeId}")
    public List<Task> getTasksByEmployeeId(@PathVariable Long employeeId) {
        return taskService.getTasksByEmployeeId(employeeId);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(@PathVariable Long id, @RequestBody Map<String, String> statusMap) {
        String statusStr = statusMap.get("status");
        TaskStatus status = TaskStatus.valueOf(statusStr);
        Task updatedTask = taskService.updateTaskStatus(id, status);
        return ResponseEntity.ok(updatedTask);
    }

    // Inner class for Request DTO to avoid complexity of separate file
    public static class CreateTaskRequest {
        private String title;
        private String description;
        private Long employeeId;

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }

        public Long getEmployeeId() {
            return employeeId;
        }

        public void setEmployeeId(Long employeeId) {
            this.employeeId = employeeId;
        }
    }
}
