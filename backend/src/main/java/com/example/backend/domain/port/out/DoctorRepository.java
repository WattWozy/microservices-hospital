package com.example.backend.domain.port.out;

import com.example.backend.domain.model.Doctor;

import java.util.List;
import java.util.Optional;

public interface DoctorRepository {

    Doctor save(Doctor doctor);

    Optional<Doctor> findById(Long id);

    List<Doctor> findAll();

    void deleteById(Long id);

    boolean existsById(Long id);
}
