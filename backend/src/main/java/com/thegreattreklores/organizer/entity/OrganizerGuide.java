package com.thegreattreklores.organizer.entity;

import com.thegreattreklores.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "organizer_guides")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerGuide extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organizer_id", nullable = false)
    private Organizer organizer;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "role_title", length = 100)
    private String roleTitle;

    @Column(name = "certification_details", length = 255)
    private String certificationDetails;

    @Column(name = "experience_years")
    @Builder.Default
    private Integer experienceYears = 1;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;
}
