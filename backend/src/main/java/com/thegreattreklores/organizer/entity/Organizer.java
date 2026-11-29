package com.thegreattreklores.organizer.entity;

import com.thegreattreklores.common.entity.BaseEntity;
import com.thegreattreklores.organizer.enums.VerificationStatus;
import com.thegreattreklores.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "organizers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Organizer extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_user_id", nullable = false, unique = true)
    private User ownerUser;

    @Column(name = "organizer_name", nullable = false, length = 150)
    private String organizerName;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "banner_url", length = 500)
    private String bannerUrl;

    @Column(length = 255)
    private String tagline;

    @Column(length = 100)
    private String location;

    @Column(name = "website_url", length = 255)
    private String websiteUrl;

    @Column(name = "contact_phone", length = 50)
    private String contactPhone;

    @Column(name = "contact_email", length = 100)
    private String contactEmail;

    @Column(name = "license_number", length = 100)
    private String licenseNumber;

    @Column(name = "years_in_operation")
    @Builder.Default
    private Integer yearsInOperation = 1;

    @Column(name = "successful_summits")
    @Builder.Default
    private Integer successfulSummits = 0;

    @Column(name = "rating")
    @Builder.Default
    private Double rating = 4.8;

    @Column(name = "review_count")
    @Builder.Default
    private Integer reviewCount = 0;

    @Enumerated(EnumType.STRING)
    @Column(name = "verification_status", nullable = false, length = 30)
    @Builder.Default
    private VerificationStatus verificationStatus = VerificationStatus.PENDING;
}
