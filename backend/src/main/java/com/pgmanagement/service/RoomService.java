package com.pgmanagement.service;

import com.pgmanagement.dto.RoomDto;
import com.pgmanagement.entity.GenderType;
import com.pgmanagement.entity.PgRoom;
import com.pgmanagement.entity.RoomType;
import com.pgmanagement.exception.ResourceNotFoundException;
import com.pgmanagement.repository.PgRoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final PgRoomRepository roomRepository;

    public List<PgRoom> getAllRooms() {
        return roomRepository.findAll();
    }

    public List<PgRoom> getAvailableRooms() {
        return roomRepository.findByIsAvailableTrue();
    }

    public PgRoom getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    public List<PgRoom> searchRooms(String location, BigDecimal minPrice, BigDecimal maxPrice,
                                     GenderType genderType, RoomType roomType) {
        return roomRepository.searchRooms(location, minPrice, maxPrice, genderType, roomType);
    }

    public PgRoom createRoom(RoomDto dto) {
        PgRoom room = PgRoom.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .location(dto.getLocation())
                .pricePerMonth(dto.getPricePerMonth())
                .genderType(dto.getGenderType())
                .roomType(dto.getRoomType())
                .totalBeds(dto.getTotalBeds())
                .availableBeds(dto.getAvailableBeds())
                .amenities(dto.getAmenities())
                .imageUrl(dto.getImageUrl())
                .isAvailable(dto.getIsAvailable() != null ? dto.getIsAvailable() : true)
                .build();
        return roomRepository.save(room);
    }

    public PgRoom updateRoom(Long id, RoomDto dto) {
        PgRoom room = getRoomById(id);
        room.setTitle(dto.getTitle());
        room.setDescription(dto.getDescription());
        room.setLocation(dto.getLocation());
        room.setPricePerMonth(dto.getPricePerMonth());
        room.setGenderType(dto.getGenderType());
        room.setRoomType(dto.getRoomType());
        room.setTotalBeds(dto.getTotalBeds());
        room.setAvailableBeds(dto.getAvailableBeds());
        room.setAmenities(dto.getAmenities());
        room.setImageUrl(dto.getImageUrl());
        if (dto.getIsAvailable() != null) room.setIsAvailable(dto.getIsAvailable());
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        PgRoom room = getRoomById(id);
        roomRepository.delete(room);
    }
}
