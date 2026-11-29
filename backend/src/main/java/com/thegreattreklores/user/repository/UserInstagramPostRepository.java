package com.thegreattreklores.user.repository;

import com.thegreattreklores.user.entity.UserInstagramPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface UserInstagramPostRepository extends JpaRepository<UserInstagramPost, UUID> {
    List<UserInstagramPost> findByUserIdOrderByCreatedAtDesc(UUID userId);
    long countByUserId(UUID userId);
}
