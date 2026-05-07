package com.pgmanagement.controller;

import com.pgmanagement.dto.RoomDto;
import com.pgmanagement.entity.GenderType;
import com.pgmanagement.entity.PgRoom;
import com.pgmanagement.entity.RoomType;
import com.pgmanagement.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;

    @GetMapping
    public ResponseEntity<List<PgRoom>> getAllRooms() {
        return ResponseEntity.ok(roomService.getAvailableRooms());
    }

    @GetMapping("/all")
    public ResponseEntity<List<PgRoom>> getAllRoomsAdmin() {
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PgRoom> getRoomById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<PgRoom>> searchRooms(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) GenderType genderType,
            @RequestParam(required = false) RoomType roomType) {
        return ResponseEntity.ok(roomService.searchRooms(location, minPrice, maxPrice, genderType, roomType));
    }
}
