package com.example.backend.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SpringDataDoctorRepository extends JpaRepository<DoctorJpaEntity, Long> {
}
