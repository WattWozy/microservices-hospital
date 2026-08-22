package com.example.backend.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SpringDataPatientRepository extends JpaRepository<PatientJpaEntity, Long> {
}
