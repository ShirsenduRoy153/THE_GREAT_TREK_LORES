package com.thegreattreklores.organizer.repository;

import com.thegreattreklores.organizer.entity.OrganizerCertification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface OrganizerCertificationRepository extends JpaRepository<OrganizerCertification, UUID> {
    List<OrganizerCertification> findByOrganizerIdOrderByIssuedYearDesc(UUID organizerId);
}
