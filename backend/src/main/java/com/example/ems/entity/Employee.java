package com.example.ems.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String department;

    // VERY BASIC password for "simple login" requirement
    @Column(nullable = false)
    private String password;

    // One Employee -> Many Tasks
    // mappedBy refers to the "employee" field in Task class
    // CascadeType.ALL helps in persisting tasks if employee is persisted, though
    // requirements say NO update employee.
    // fetch = FetchType.LAZY is standard.
    @OneToMany(mappedBy = "employee", fetch = FetchType.LAZY)
    private List<Task> tasks;

    public Employee() {
    }

    public Employee(String name, String email, String department, String password) {
        this.name = name;
        this.email = email;
        this.department = department;
        this.password = password;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Task> getTasks() {
        return tasks;
    }

    public void setTasks(List<Task> tasks) {
        this.tasks = tasks;
    }
}
