package com.example.backend.domain.port.in;

import com.example.backend.domain.model.Patient;

import java.util.List;

/**
 * Inbound port – what the application can do with patients.
 */
public interface PatientUseCase {

    Patient create(Patient patient);

    Patient update(Long id, Patient patient);

    void delete(Long id);

    Patient getById(Long id);

    List<Patient> getAll();
}
