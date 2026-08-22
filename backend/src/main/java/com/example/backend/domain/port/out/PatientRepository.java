package com.example.backend.domain.port.out;

import com.example.backend.domain.model.Patient;

import java.util.List;
import java.util.Optional;

/**
 * Outbound port – the domain defines what it needs from persistence.
 * Implementation lives in the adapter layer.
 */
public interface PatientRepository {

    Patient save(Patient patient);

    Optional<Patient> findById(Long id);

    List<Patient> findAll();

    void deleteById(Long id);

    boolean existsById(Long id);
}
