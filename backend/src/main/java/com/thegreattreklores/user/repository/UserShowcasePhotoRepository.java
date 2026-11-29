package com.thegreattreklores.user.repository;

import com.thegreattreklores.user.entity.UserShowcasePhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface UserShowcasePhotoRepository extends JpaRepository<UserShowcasePhoto, UUID> {
    List<UserShowcasePhoto> findByUserIdOrderByDisplayOrderAsc(UUID userId);
    long countByUserId(UUID userId);
}
