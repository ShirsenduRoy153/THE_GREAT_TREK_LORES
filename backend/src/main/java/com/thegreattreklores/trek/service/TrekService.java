package com.thegreattreklores.trek.service;

import com.thegreattreklores.group.entity.TripGroup;
import com.thegreattreklores.group.repository.TripGroupRepository;
import com.thegreattreklores.organizer.entity.Organizer;
import com.thegreattreklores.organizer.entity.OrganizerCertification;
import com.thegreattreklores.organizer.entity.OrganizerGearItem;
import com.thegreattreklores.organizer.entity.OrganizerGuide;
import com.thegreattreklores.organizer.enums.VerificationStatus;
import com.thegreattreklores.organizer.repository.OrganizerCertificationRepository;
import com.thegreattreklores.organizer.repository.OrganizerGearItemRepository;
import com.thegreattreklores.organizer.repository.OrganizerGuideRepository;
import com.thegreattreklores.organizer.repository.OrganizerRepository;
import com.thegreattreklores.trek.dto.OrganizerTrekDtos.*;
import com.thegreattreklores.trek.entity.TrekDeparture;
import com.thegreattreklores.trek.entity.TrekListing;
import com.thegreattreklores.trek.enums.DepartureStatus;
import com.thegreattreklores.trek.enums.ListingStatus;
import com.thegreattreklores.trek.repository.TrekDepartureRepository;
import com.thegreattreklores.trek.repository.TrekListingRepository;
import com.thegreattreklores.user.entity.User;
import com.thegreattreklores.user.enums.UserRole;
import com.thegreattreklores.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TrekService {

    private final OrganizerRepository organizerRepository;
    private final OrganizerGuideRepository organizerGuideRepository;
    private final OrganizerGearItemRepository organizerGearItemRepository;
    private final OrganizerCertificationRepository organizerCertificationRepository;
    private final TrekListingRepository listingRepository;
    private final TrekDepartureRepository departureRepository;
    private final TripGroupRepository groupRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrganizerDto registerOrUpdateOrganizer(UUID userId, CreateOrganizerRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        user.setRole(UserRole.ORGANIZER);
        userRepository.save(user);

        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseGet(() -> Organizer.builder().ownerUser(user).build());

        organizer.setOrganizerName(request.getOrganizerName().trim());
        if (request.getTagline() != null) organizer.setTagline(request.getTagline().trim());
        organizer.setDescription(request.getDescription());
        organizer.setLogoUrl(request.getLogoUrl());
        if (request.getBannerUrl() != null) organizer.setBannerUrl(request.getBannerUrl());
        organizer.setLocation(request.getLocation());
        organizer.setWebsiteUrl(request.getWebsiteUrl());
        if (request.getContactPhone() != null) organizer.setContactPhone(request.getContactPhone());
        if (request.getContactEmail() != null) organizer.setContactEmail(request.getContactEmail());
        if (request.getLicenseNumber() != null) organizer.setLicenseNumber(request.getLicenseNumber());
        if (request.getYearsInOperation() != null) organizer.setYearsInOperation(request.getYearsInOperation());
        if (request.getSuccessfulSummits() != null) organizer.setSuccessfulSummits(request.getSuccessfulSummits());
        organizer.setVerificationStatus(VerificationStatus.VERIFIED); // Auto-verify for demo MVP

        organizer = organizerRepository.save(organizer);

        return mapToOrganizerDto(organizer);
    }

    @Transactional(readOnly = true)
    public OrganizerDto getOrganizerByOwner(UUID userId) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalArgumentException("Organizer profile not found"));
        return mapToOrganizerDto(organizer);
    }

    @Transactional(readOnly = true)
    public OrganizerProfileDetailDto getOrganizerPublicProfile(UUID organizerId) {
        Organizer organizer = organizerRepository.findById(organizerId)
                .orElseThrow(() -> new IllegalArgumentException("Organizer not found"));

        List<OrganizerGuideDto> guides = organizerGuideRepository.findByOrganizerIdOrderByCreatedAtAsc(organizerId)
                .stream().map(g -> OrganizerGuideDto.builder()
                        .id(g.getId())
                        .name(g.getName())
                        .roleTitle(g.getRoleTitle())
                        .certificationDetails(g.getCertificationDetails())
                        .experienceYears(g.getExperienceYears())
                        .photoUrl(g.getPhotoUrl())
                        .build())
                .collect(Collectors.toList());

        List<OrganizerGearItemDto> gearItems = organizerGearItemRepository.findByOrganizerIdOrderByCreatedAtAsc(organizerId)
                .stream().map(gi -> OrganizerGearItemDto.builder()
                        .id(gi.getId())
                        .gearName(gi.getGearName())
                        .category(gi.getCategory())
                        .description(gi.getDescription())
                        .isIncluded(gi.getIsIncluded())
                        .build())
                .collect(Collectors.toList());

        List<OrganizerCertificationDto> certifications = organizerCertificationRepository.findByOrganizerIdOrderByIssuedYearDesc(organizerId)
                .stream().map(c -> OrganizerCertificationDto.builder()
                        .id(c.getId())
                        .name(c.getName())
                        .issuingBody(c.getIssuingBody())
                        .issuedYear(c.getIssuedYear())
                        .certificateUrl(c.getCertificateUrl())
                        .build())
                .collect(Collectors.toList());

        List<TrekListingSummaryDto> activeTreks = listingRepository.findByOrganizerIdOrderByCreatedAtDesc(organizerId)
                .stream()
                .map(t -> mapToSummary(t, (int) departureRepository.countByTrekListingIdAndDepartureStatus(t.getId(), DepartureStatus.OPEN)))
                .collect(Collectors.toList());

        return OrganizerProfileDetailDto.builder()
                .id(organizer.getId())
                .ownerUserId(organizer.getOwnerUser().getId())
                .organizerName(organizer.getOrganizerName())
                .tagline(organizer.getTagline())
                .description(organizer.getDescription())
                .logoUrl(organizer.getLogoUrl())
                .bannerUrl(organizer.getBannerUrl())
                .location(organizer.getLocation())
                .websiteUrl(organizer.getWebsiteUrl())
                .contactPhone(organizer.getContactPhone())
                .contactEmail(organizer.getContactEmail())
                .licenseNumber(organizer.getLicenseNumber())
                .yearsInOperation(organizer.getYearsInOperation())
                .successfulSummits(organizer.getSuccessfulSummits())
                .rating(organizer.getRating())
                .reviewCount(organizer.getReviewCount())
                .verificationStatus(organizer.getVerificationStatus())
                .guides(guides)
                .gearItems(gearItems)
                .certifications(certifications)
                .activeTreks(activeTreks)
                .build();
    }

    @Transactional
    public OrganizerGuideDto addGuide(UUID userId, CreateGuideRequest request) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage guides"));

        OrganizerGuide guide = OrganizerGuide.builder()
                .organizer(organizer)
                .name(request.getName().trim())
                .roleTitle(request.getRoleTitle())
                .certificationDetails(request.getCertificationDetails())
                .experienceYears(request.getExperienceYears() != null ? request.getExperienceYears() : 1)
                .photoUrl(request.getPhotoUrl())
                .build();

        guide = organizerGuideRepository.save(guide);

        return OrganizerGuideDto.builder()
                .id(guide.getId())
                .name(guide.getName())
                .roleTitle(guide.getRoleTitle())
                .certificationDetails(guide.getCertificationDetails())
                .experienceYears(guide.getExperienceYears())
                .photoUrl(guide.getPhotoUrl())
                .build();
    }

    @Transactional
    public void deleteGuide(UUID userId, UUID guideId) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage guides"));

        OrganizerGuide guide = organizerGuideRepository.findById(guideId)
                .orElseThrow(() -> new IllegalArgumentException("Guide not found"));

        if (!guide.getOrganizer().getId().equals(organizer.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("Unauthorized to delete this guide");
        }

        organizerGuideRepository.delete(guide);
    }

    @Transactional
    public OrganizerGearItemDto addGearItem(UUID userId, CreateGearItemRequest request) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage gear"));

        OrganizerGearItem item = OrganizerGearItem.builder()
                .organizer(organizer)
                .gearName(request.getGearName().trim())
                .category(request.getCategory() != null ? request.getCategory() : "SAFETY")
                .description(request.getDescription())
                .isIncluded(request.getIsIncluded() != null ? request.getIsIncluded() : true)
                .build();

        item = organizerGearItemRepository.save(item);

        return OrganizerGearItemDto.builder()
                .id(item.getId())
                .gearName(item.getGearName())
                .category(item.getCategory())
                .description(item.getDescription())
                .isIncluded(item.getIsIncluded())
                .build();
    }

    @Transactional
    public void deleteGearItem(UUID userId, UUID gearId) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage gear"));

        OrganizerGearItem item = organizerGearItemRepository.findById(gearId)
                .orElseThrow(() -> new IllegalArgumentException("Gear item not found"));

        if (!item.getOrganizer().getId().equals(organizer.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("Unauthorized to delete this gear");
        }

        organizerGearItemRepository.delete(item);
    }

    @Transactional
    public OrganizerCertificationDto addCertification(UUID userId, CreateCertificationRequest request) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage certifications"));

        OrganizerCertification cert = OrganizerCertification.builder()
                .organizer(organizer)
                .name(request.getName().trim())
                .issuingBody(request.getIssuingBody())
                .issuedYear(request.getIssuedYear())
                .certificateUrl(request.getCertificateUrl())
                .build();

        cert = organizerCertificationRepository.save(cert);

        return OrganizerCertificationDto.builder()
                .id(cert.getId())
                .name(cert.getName())
                .issuingBody(cert.getIssuingBody())
                .issuedYear(cert.getIssuedYear())
                .certificateUrl(cert.getCertificateUrl())
                .build();
    }

    @Transactional
    public void deleteCertification(UUID userId, UUID certId) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can manage certifications"));

        OrganizerCertification cert = organizerCertificationRepository.findById(certId)
                .orElseThrow(() -> new IllegalArgumentException("Certification not found"));

        if (!cert.getOrganizer().getId().equals(organizer.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("Unauthorized to delete this certification");
        }

        organizerCertificationRepository.delete(cert);
    }

    @Transactional
    public TrekListingSummaryDto createTrekListing(UUID userId, CreateTrekListingRequest request) {
        Organizer organizer = organizerRepository.findByOwnerUserId(userId)
                .orElseThrow(() -> new IllegalStateException("Only registered organizers can publish treks"));

        TrekListing listing = TrekListing.builder()
                .organizer(organizer)
                .title(request.getTitle().trim())
                .destination(request.getDestination().trim())
                .description(request.getDescription())
                .difficulty(request.getDifficulty())
                .durationDays(request.getDurationDays())
                .startingPrice(request.getStartingPrice())
                .coverImageUrl(request.getCoverImageUrl())
                .listingStatus(ListingStatus.PUBLISHED)
                .build();

        listing = listingRepository.save(listing);
        return mapToSummary(listing, 0);
    }

    @Transactional(readOnly = true)
    public List<TrekListingSummaryDto> searchTreks(String destination) {
        List<TrekListing> listings;
        if (destination != null && !destination.isBlank()) {
            listings = listingRepository.findByDestinationContainingIgnoreCaseAndListingStatusOrderByCreatedAtDesc(
                    destination.trim(), ListingStatus.PUBLISHED);
        } else {
            listings = listingRepository.findByListingStatusOrderByCreatedAtDesc(ListingStatus.PUBLISHED);
        }

        return listings.stream().map(l -> {
            int departures = departureRepository.findByTrekListingIdAndDepartureStatusOrderByStartDateAsc(
                    l.getId(), DepartureStatus.OPEN).size();
            return mapToSummary(l, departures);
        }).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TrekListingDetailDto getTrekDetails(UUID trekId) {
        TrekListing listing = listingRepository.findById(trekId)
                .orElseThrow(() -> new IllegalArgumentException("Trek listing not found"));

        List<DepartureDto> departures = departureRepository.findByTrekListingIdOrderByStartDateAsc(trekId)
                .stream()
                .map(this::mapToDepartureDto)
                .collect(Collectors.toList());

        return TrekListingDetailDto.builder()
                .id(listing.getId())
                .organizer(mapToOrganizerDto(listing.getOrganizer()))
                .title(listing.getTitle())
                .destination(listing.getDestination())
                .description(listing.getDescription())
                .difficulty(listing.getDifficulty())
                .durationDays(listing.getDurationDays())
                .startingPrice(listing.getStartingPrice())
                .coverImageUrl(listing.getCoverImageUrl())
                .listingStatus(listing.getListingStatus())
                .departures(departures)
                .build();
    }

    @Transactional
    public DepartureDto createDeparture(UUID userId, UUID trekListingId, CreateDepartureRequest request) {
        TrekListing listing = listingRepository.findById(trekListingId)
                .orElseThrow(() -> new IllegalArgumentException("Trek listing not found"));

        if (!listing.getOrganizer().getOwnerUser().getId().equals(userId)) {
            throw new SecurityException("Unauthorized to add departures for this trek");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }

        TrekDeparture departure = TrekDeparture.builder()
                .trekListing(listing)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .price(request.getPrice())
                .capacity(request.getCapacity())
                .availableSlots(request.getCapacity())
                .departureStatus(DepartureStatus.OPEN)
                .build();

        departure = departureRepository.save(departure);
        return mapToDepartureDto(departure);
    }

    @Transactional(readOnly = true)
    public List<DepartureDto> findMatchingDeparturesForGroup(UUID groupId) {
        TripGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new IllegalArgumentException("Group not found"));

        if (group.getPreferredStartDate() == null || group.getPreferredEndDate() == null) {
            return List.of();
        }

        // Match overlap query
        return departureRepository.findOverlappingDepartures(
                group.getDestination(),
                group.getPreferredStartDate(),
                group.getPreferredEndDate())
                .stream()
                .map(this::mapToDepartureDto)
                .collect(Collectors.toList());
    }

    private OrganizerDto mapToOrganizerDto(Organizer o) {
        return OrganizerDto.builder()
                .id(o.getId())
                .ownerUserId(o.getOwnerUser().getId())
                .organizerName(o.getOrganizerName())
                .tagline(o.getTagline())
                .description(o.getDescription())
                .logoUrl(o.getLogoUrl())
                .bannerUrl(o.getBannerUrl())
                .location(o.getLocation())
                .websiteUrl(o.getWebsiteUrl())
                .contactPhone(o.getContactPhone())
                .contactEmail(o.getContactEmail())
                .licenseNumber(o.getLicenseNumber())
                .yearsInOperation(o.getYearsInOperation())
                .successfulSummits(o.getSuccessfulSummits())
                .rating(o.getRating())
                .reviewCount(o.getReviewCount())
                .verificationStatus(o.getVerificationStatus())
                .build();
    }

    private TrekListingSummaryDto mapToSummary(TrekListing l, int count) {
        return TrekListingSummaryDto.builder()
                .id(l.getId())
                .organizerId(l.getOrganizer().getId())
                .organizerName(l.getOrganizer().getOrganizerName())
                .title(l.getTitle())
                .destination(l.getDestination())
                .description(l.getDescription())
                .difficulty(l.getDifficulty())
                .durationDays(l.getDurationDays())
                .startingPrice(l.getStartingPrice())
                .coverImageUrl(l.getCoverImageUrl())
                .listingStatus(l.getListingStatus())
                .upcomingDepartureCount(count)
                .build();
    }

    private DepartureDto mapToDepartureDto(TrekDeparture d) {
        return DepartureDto.builder()
                .id(d.getId())
                .trekListingId(d.getTrekListing().getId())
                .trekTitle(d.getTrekListing().getTitle())
                .destination(d.getTrekListing().getDestination())
                .organizerName(d.getTrekListing().getOrganizer().getOrganizerName())
                .startDate(d.getStartDate())
                .endDate(d.getEndDate())
                .price(d.getPrice())
                .capacity(d.getCapacity())
                .availableSlots(d.getAvailableSlots())
                .departureStatus(d.getDepartureStatus())
                .build();
    }
}
