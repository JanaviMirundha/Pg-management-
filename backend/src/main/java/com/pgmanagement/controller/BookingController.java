package com.pgmanagement.controller;

import com.pgmanagement.dto.BookingDto;
import com.pgmanagement.entity.Booking;
import com.pgmanagement.entity.BookingStatus;
import com.pgmanagement.entity.User;
import com.pgmanagement.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<BookingDto> createBooking(
            @Valid @RequestBody BookingDto dto,
            @AuthenticationPrincipal User user) {
        Booking booking = bookingService.createBooking(dto, user.getId());
        return ResponseEntity.ok(bookingService.toDto(booking));
    }

    @GetMapping("/my")
    public ResponseEntity<List<BookingDto>> getMyBookings(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                bookingService.getMyBookings(user.getId())
                        .stream().map(bookingService::toDto).collect(Collectors.toList())
        );
    }
}
