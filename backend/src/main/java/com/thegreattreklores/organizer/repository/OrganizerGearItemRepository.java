package com.thegreattreklores.organizer.repository;

import com.thegreattreklores.organizer.entity.OrganizerGearItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface OrganizerGearItemRepository extends JpaRepository<OrganizerGearItem, UUID> {
    List<OrganizerGearItem> findByOrganizerIdOrderByCreatedAtAsc(UUID organizerId);
}
