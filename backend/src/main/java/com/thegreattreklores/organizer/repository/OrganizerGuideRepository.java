package com.thegreattreklores.organizer.repository;

import com.thegreattreklores.organizer.entity.OrganizerGuide;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface OrganizerGuideRepository extends JpaRepository<OrganizerGuide, UUID> {
    List<OrganizerGuide> findByOrganizerIdOrderByCreatedAtAsc(UUID organizerId);
}
