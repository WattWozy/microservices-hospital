package com.example.backend.domain.port.in;

import com.example.backend.domain.model.Doctor;

import java.util.List;

public interface DoctorUseCase {

    Doctor create(Doctor doctor);

    Doctor update(Long id, Doctor doctor);

    void delete(Long id);

    Doctor getById(Long id);

    List<Doctor> getAll();
}
