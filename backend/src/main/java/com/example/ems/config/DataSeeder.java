package com.example.ems.config;

import com.example.ems.entity.Employee;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    public DataSeeder(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (employeeRepository.count() == 0) {
            Employee admin = new Employee();
            admin.setName("Admin User");
            admin.setEmail("admin@test.com");
            admin.setDepartment("IT");
            admin.setPassword("admin123");
            employeeRepository.save(admin);
            System.out.println("Seeded default user: admin@test.com / admin123");
        }
    }
}
