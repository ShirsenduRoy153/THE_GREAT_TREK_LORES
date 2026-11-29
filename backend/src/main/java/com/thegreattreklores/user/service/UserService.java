package com.thegreattreklores.user.service;

import com.thegreattreklores.user.dto.UserDtos.*;
import com.thegreattreklores.user.entity.User;
import com.thegreattreklores.user.entity.UserProfile;
import com.thegreattreklores.user.entity.UserShowcasePhoto;
import com.thegreattreklores.user.entity.UserInstagramPost;
import com.thegreattreklores.user.entity.UserSocialLink;
import com.thegreattreklores.user.entity.UserTrekHistory;
import com.thegreattreklores.user.enums.VisibilityLevel;
import com.thegreattreklores.user.repository.UserProfileRepository;
import com.thegreattreklores.user.repository.UserRepository;
import com.thegreattreklores.user.repository.UserShowcasePhotoRepository;
import com.thegreattreklores.user.repository.UserInstagramPostRepository;
import com.thegreattreklores.user.repository.UserSocialLinkRepository;
import com.thegreattreklores.user.repository.UserTrekHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final UserSocialLinkRepository socialLinkRepository;
    private final UserTrekHistoryRepository trekHistoryRepository;
    private final UserShowcasePhotoRepository showcasePhotoRepository;
    private final UserInstagramPostRepository instagramPostRepository;

    @Transactional(readOnly = true)
    public ProfileResponse getProfile(UUID targetUserId, UUID viewerUserId) {
        User user = userRepository.findById(targetUserId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserProfile profile = userProfileRepository.findByUserId(targetUserId)
                .orElseGet(() -> UserProfile.builder()
                        .user(user)
                        .displayName(user.getEmail())
                        .build());

        boolean isSelf = viewerUserId != null && viewerUserId.equals(targetUserId);

        // Filter social links based on visibility
        List<SocialLinkDto> visibleLinks = socialLinkRepository.findByUserId(targetUserId).stream()
                .filter(link -> {
                    if (isSelf) return true;
                    if (link.getVisibility() == VisibilityLevel.PUBLIC) return true;
                    // For GROUP_MEMBERS: visible to logged-in users or group companions
                    if (link.getVisibility() == VisibilityLevel.GROUP_MEMBERS && viewerUserId != null) return true;
                    return false;
                })
                .map(link -> SocialLinkDto.builder()
                        .id(link.getId())
                        .platform(link.getPlatform())
                        .url(link.getUrl())
                        .visibility(link.getVisibility())
                        .build())
                .collect(Collectors.toList());

        List<TrekHistoryDto> trekHistory = trekHistoryRepository.findByUserIdOrderByStartDateDesc(targetUserId).stream()
                .map(t -> TrekHistoryDto.builder()
                        .id(t.getId())
                        .trekName(t.getTrekName())
                        .location(t.getLocation())
                        .startDate(t.getStartDate())
                        .endDate(t.getEndDate())
                        .altitudeFt(t.getAltitudeFt())
                        .highlightPhotoUrl(t.getHighlightPhotoUrl())
                        .instagramUrl(t.getInstagramUrl())
                        .description(t.getDescription())
                        .build())
                .collect(Collectors.toList());

        List<ShowcasePhotoDto> showcasePhotos = showcasePhotoRepository.findByUserIdOrderByDisplayOrderAsc(targetUserId).stream()
                .map(p -> ShowcasePhotoDto.builder()
                        .id(p.getId())
                        .photoUrl(p.getPhotoUrl())
                        .caption(p.getCaption())
                        .displayOrder(p.getDisplayOrder())
                        .build())
                .collect(Collectors.toList());

        List<InstagramPostDto> instagramPosts = instagramPostRepository.findByUserIdOrderByCreatedAtDesc(targetUserId).stream()
                .map(i -> InstagramPostDto.builder()
                        .id(i.getId())
                        .postUrl(i.getPostUrl())
                        .caption(i.getCaption())
                        .isReel(i.getIsReel())
                        .createdAt(i.getCreatedAt())
                        .build())
                .collect(Collectors.toList());

        return ProfileResponse.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .displayName(profile.getDisplayName())
                .profilePhotoUrl(profile.getProfilePhotoUrl())
                .coverPhotoUrl(profile.getCoverPhotoUrl())
                .location(profile.getLocation())
                .occupation(profile.getOccupation())
                .bio(profile.getBio())
                .trekkingExperienceLevel(profile.getTrekkingExperienceLevel())
                .socialLinks(visibleLinks)
                .trekHistory(trekHistory)
                .showcasePhotos(showcasePhotos)
                .instagramPosts(instagramPosts)
                .build();
    }

    @Transactional
    public ProfileResponse updateProfile(UUID userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserProfile profile = userProfileRepository.findByUserId(userId)
                .orElseGet(() -> UserProfile.builder().user(user).displayName(user.getEmail()).build());

        if (request.getDisplayName() != null && !request.getDisplayName().isBlank()) {
            profile.setDisplayName(request.getDisplayName().trim());
        }
        if (request.getProfilePhotoUrl() != null) {
            profile.setProfilePhotoUrl(request.getProfilePhotoUrl());
        }
        if (request.getCoverPhotoUrl() != null) {
            profile.setCoverPhotoUrl(request.getCoverPhotoUrl());
        }
        if (request.getLocation() != null) {
            profile.setLocation(request.getLocation());
        }
        if (request.getOccupation() != null) {
            profile.setOccupation(request.getOccupation());
        }
        if (request.getBio() != null) {
            profile.setBio(request.getBio());
        }
        if (request.getTrekkingExperienceLevel() != null) {
            profile.setTrekkingExperienceLevel(request.getTrekkingExperienceLevel());
        }

        userProfileRepository.save(profile);
        return getProfile(userId, userId);
    }

    @Transactional
    public SocialLinkDto addSocialLink(UUID userId, CreateSocialLinkRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserSocialLink link = UserSocialLink.builder()
                .user(user)
                .platform(request.getPlatform())
                .url(request.getUrl())
                .visibility(request.getVisibility() != null ? request.getVisibility() : VisibilityLevel.PUBLIC)
                .build();

        link = socialLinkRepository.save(link);

        return SocialLinkDto.builder()
                .id(link.getId())
                .platform(link.getPlatform())
                .url(link.getUrl())
                .visibility(link.getVisibility())
                .build();
    }

    @Transactional
    public void deleteSocialLink(UUID userId, UUID linkId) {
        UserSocialLink link = socialLinkRepository.findById(linkId)
                .orElseThrow(() -> new IllegalArgumentException("Social link not found"));

        if (!link.getUser().getId().equals(userId)) {
            throw new SecurityException("Unauthorized to delete this link");
        }

        socialLinkRepository.delete(link);
    }

    @Transactional
    public TrekHistoryDto addTrekHistory(UUID userId, CreateTrekHistoryRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserTrekHistory trek = UserTrekHistory.builder()
                .user(user)
                .trekName(request.getTrekName())
                .location(request.getLocation())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .altitudeFt(request.getAltitudeFt())
                .highlightPhotoUrl(request.getHighlightPhotoUrl())
                .instagramUrl(request.getInstagramUrl())
                .description(request.getDescription())
                .build();

        trek = trekHistoryRepository.save(trek);

        return TrekHistoryDto.builder()
                .id(trek.getId())
                .trekName(trek.getTrekName())
                .location(trek.getLocation())
                .startDate(trek.getStartDate())
                .endDate(trek.getEndDate())
                .altitudeFt(trek.getAltitudeFt())
                .highlightPhotoUrl(trek.getHighlightPhotoUrl())
                .instagramUrl(trek.getInstagramUrl())
                .description(trek.getDescription())
                .build();
    }

    @Transactional
    public void deleteTrekHistory(UUID userId, UUID trekId) {
        UserTrekHistory trek = trekHistoryRepository.findById(trekId)
                .orElseThrow(() -> new IllegalArgumentException("Trek history entry not found"));

        if (!trek.getUser().getId().equals(userId)) {
            throw new SecurityException("Unauthorized to delete this trek record");
        }

        trekHistoryRepository.delete(trek);
    }

    @Transactional
    public ShowcasePhotoDto addShowcasePhoto(UUID userId, CreateShowcasePhotoRequest request) {
        if (request.getPhotoUrl() == null || request.getPhotoUrl().isBlank()) {
            throw new IllegalArgumentException("Photo URL is required");
        }

        long currentCount = showcasePhotoRepository.countByUserId(userId);
        if (currentCount >= 6) {
            throw new IllegalStateException("Maximum of 6 showcase photos allowed. Please delete one before adding another.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserShowcasePhoto photo = UserShowcasePhoto.builder()
                .user(user)
                .photoUrl(request.getPhotoUrl().trim())
                .caption(request.getCaption())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : (int) currentCount + 1)
                .build();

        photo = showcasePhotoRepository.save(photo);

        return ShowcasePhotoDto.builder()
                .id(photo.getId())
                .photoUrl(photo.getPhotoUrl())
                .caption(photo.getCaption())
                .displayOrder(photo.getDisplayOrder())
                .build();
    }

    @Transactional
    public void deleteShowcasePhoto(UUID userId, UUID photoId) {
        UserShowcasePhoto photo = showcasePhotoRepository.findById(photoId)
                .orElseThrow(() -> new IllegalArgumentException("Showcase photo not found"));

        if (!photo.getUser().getId().equals(userId)) {
            throw new SecurityException("Unauthorized to delete this photo");
        }

        showcasePhotoRepository.delete(photo);
    }

    @Transactional
    public InstagramPostDto addInstagramPost(UUID userId, CreateInstagramPostRequest request) {
        if (request.getPostUrl() == null || request.getPostUrl().isBlank()) {
            throw new IllegalArgumentException("Instagram URL is required");
        }

        String url = request.getPostUrl().trim();
        boolean isReel = request.getIsReel() != null ? request.getIsReel() : (url.contains("/reel/") || url.contains("/reels/"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        UserInstagramPost post = UserInstagramPost.builder()
                .user(user)
                .postUrl(url)
                .caption(request.getCaption())
                .isReel(isReel)
                .build();

        post = instagramPostRepository.save(post);

        return InstagramPostDto.builder()
                .id(post.getId())
                .postUrl(post.getPostUrl())
                .caption(post.getCaption())
                .isReel(post.getIsReel())
                .createdAt(post.getCreatedAt())
                .build();
    }

    @Transactional
    public void deleteInstagramPost(UUID userId, UUID postId) {
        UserInstagramPost post = instagramPostRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("Instagram post not found"));

        if (!post.getUser().getId().equals(userId)) {
            throw new SecurityException("Unauthorized to delete this Instagram link");
        }

        instagramPostRepository.delete(post);
    }
}
