package com.example.backend.adapter.out.persistence;

import com.example.backend.domain.model.Doctor;
import com.example.backend.domain.port.out.DoctorRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class DoctorRepositoryAdapter implements DoctorRepository {

    private final SpringDataDoctorRepository jpaRepository;

    public DoctorRepositoryAdapter(SpringDataDoctorRepository jpaRepository) {
        this.jpaRepository = jpaRepository;
    }

    @Override
    public Doctor save(Doctor doctor) {
        DoctorJpaEntity entity = toEntity(doctor);
        DoctorJpaEntity saved = jpaRepository.save(entity);
        return toDomain(saved);
    }

    @Override
    public Optional<Doctor> findById(Long id) {
        return jpaRepository.findById(id).map(this::toDomain);
    }

    @Override
    public List<Doctor> findAll() {
        return jpaRepository.findAll().stream()
                .map(this::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }

    @Override
    public boolean existsById(Long id) {
        return jpaRepository.existsById(id);
    }

    private DoctorJpaEntity toEntity(Doctor domain) {
        DoctorJpaEntity entity = new DoctorJpaEntity();
        entity.setId(domain.getId());
        entity.setFirstName(domain.getFirstName());
        entity.setLastName(domain.getLastName());
        entity.setSpecialty(domain.getSpecialty());
        entity.setEmail(domain.getEmail());
        entity.setPhone(domain.getPhone());
        return entity;
    }

    private Doctor toDomain(DoctorJpaEntity entity) {
        return new Doctor(
                entity.getId(),
                entity.getFirstName(),
                entity.getLastName(),
                entity.getSpecialty(),
                entity.getEmail(),
                entity.getPhone()
        );
    }
}
