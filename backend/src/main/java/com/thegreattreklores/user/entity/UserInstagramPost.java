package com.thegreattreklores.user.entity;

import com.thegreattreklores.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "user_instagram_posts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserInstagramPost extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "post_url", nullable = false, length = 500)
    private String postUrl;

    @Column(length = 200)
    private String caption;

    @Column(name = "is_reel", nullable = false)
    @Builder.Default
    private Boolean isReel = true;
}
