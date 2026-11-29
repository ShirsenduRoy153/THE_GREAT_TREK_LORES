package com.thegreattreklores.organizer.entity;

import com.thegreattreklores.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "organizer_gear_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerGearItem extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organizer_id", nullable = false)
    private Organizer organizer;

    @Column(name = "gear_name", nullable = false, length = 150)
    private String gearName;

    @Column(length = 50)
    @Builder.Default
    private String category = "SAFETY"; // SHELTER, SAFETY, TECHNICAL, COOKING

    @Column(length = 255)
    private String description;

    @Column(name = "is_included")
    @Builder.Default
    private Boolean isIncluded = true;
}
