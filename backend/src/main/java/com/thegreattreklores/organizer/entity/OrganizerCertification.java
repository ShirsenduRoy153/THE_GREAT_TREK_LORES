package com.thegreattreklores.organizer.entity;

import com.thegreattreklores.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "organizer_certifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerCertification extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organizer_id", nullable = false)
    private Organizer organizer;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "issuing_body", length = 100)
    private String issuingBody;

    @Column(name = "issued_year")
    private Integer issuedYear;

    @Column(name = "certificate_url", length = 500)
    private String certificateUrl;
}
