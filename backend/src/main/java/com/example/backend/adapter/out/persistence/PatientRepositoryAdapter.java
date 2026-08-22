package com.example.backend.adapter.out.persistence;

import com.example.backend.domain.model.Patient;
import com.example.backend.domain.port.out.PatientRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class PatientRepositoryAdapter implements PatientRepository {

    private final SpringDataPatientRepository jpaRepository;

    public PatientRepositoryAdapter(SpringDataPatientRepository jpaRepository) {
        this.jpaRepository = jpaRepository;
    }

    @Override
    public Patient save(Patient patient) {
        PatientJpaEntity entity = toEntity(patient);
        PatientJpaEntity saved = jpaRepository.save(entity);
        return toDomain(saved);
    }

    @Override
    public Optional<Patient> findById(Long id) {
        return jpaRepository.findById(id).map(this::toDomain);
    }

    @Override
    public List<Patient> findAll() {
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

    private PatientJpaEntity toEntity(Patient domain) {
        PatientJpaEntity entity = new PatientJpaEntity();
        entity.setId(domain.getId());
        entity.setFirstName(domain.getFirstName());
        entity.setLastName(domain.getLastName());
        entity.setDateOfBirth(domain.getDateOfBirth());
        entity.setEmail(domain.getEmail());
        entity.setPhone(domain.getPhone());
        return entity;
    }

    private Patient toDomain(PatientJpaEntity entity) {
        return new Patient(
                entity.getId(),
                entity.getFirstName(),
                entity.getLastName(),
                entity.getDateOfBirth(),
                entity.getEmail(),
                entity.getPhone()
        );
    }
}
