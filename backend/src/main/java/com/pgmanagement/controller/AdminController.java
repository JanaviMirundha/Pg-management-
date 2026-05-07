package com.pgmanagement.controller;

import com.pgmanagement.dto.BookingDto;
import com.pgmanagement.dto.PaymentDto;
import com.pgmanagement.dto.RoomDto;
import com.pgmanagement.entity.Booking;
import com.pgmanagement.entity.BookingStatus;
import com.pgmanagement.entity.User;
import com.pgmanagement.entity.UserRole;
import com.pgmanagement.repository.BookingRepository;
import com.pgmanagement.repository.PgRoomRepository;
import com.pgmanagement.repository.UserRepository;
import com.pgmanagement.service.BookingService;
import com.pgmanagement.service.PaymentService;
import com.pgmanagement.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final BookingService bookingService;
    private final RoomService roomService;
    private final PaymentService paymentService;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final PgRoomRepository roomRepository;

    // ===== DASHBOARD =====
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRooms", roomRepository.count());
        stats.put("availableRooms", roomRepository.countByIsAvailableTrue());
        stats.put("occupiedRooms", roomRepository.countByIsAvailableFalse());
        stats.put("totalCustomers", userRepository.countByRole(UserRole.CUSTOMER));
        stats.put("pendingBookings", bookingRepository.countByStatus(BookingStatus.PENDING));
        stats.put("approvedBookings", bookingRepository.countByStatus(BookingStatus.APPROVED));
        stats.put("totalRevenue", paymentService.getTotalRevenue());
        return ResponseEntity.ok(stats);
    }

    // ===== ROOMS =====
    @PostMapping("/rooms")
    public ResponseEntity<Object> createRoom(@Valid @RequestBody RoomDto dto) {
        return ResponseEntity.ok(roomService.createRoom(dto));
    }

    @PutMapping("/rooms/{id}")
    public ResponseEntity<Object> updateRoom(@PathVariable Long id, @Valid @RequestBody RoomDto dto) {
        return ResponseEntity.ok(roomService.updateRoom(id, dto));
    }

    @DeleteMapping("/rooms/{id}")
    public ResponseEntity<Map<String, String>> deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ResponseEntity.ok(Map.of("message", "Room deleted successfully"));
    }

    // ===== BOOKINGS =====
    @GetMapping("/bookings")
    public ResponseEntity<List<BookingDto>> getAllBookings(
            @RequestParam(required = false) BookingStatus status) {
        List<Booking> bookings = (status != null)
                ? bookingService.getBookingsByStatus(status)
                : bookingService.getAllBookings();
        return ResponseEntity.ok(bookings.stream().map(bookingService::toDto).collect(Collectors.toList()));
    }

    @PutMapping("/bookings/{id}/approve")
    public ResponseEntity<BookingDto> approveBooking(
            @PathVariable Long id,
            @RequestParam(required = false) String remark) {
        return ResponseEntity.ok(bookingService.toDto(bookingService.approveBooking(id, remark)));
    }

    @PutMapping("/bookings/{id}/reject")
    public ResponseEntity<BookingDto> rejectBooking(
            @PathVariable Long id,
            @RequestParam(required = false) String remark) {
        return ResponseEntity.ok(bookingService.toDto(bookingService.rejectBooking(id, remark)));
    }

    // ===== TENANTS =====
    @GetMapping("/tenants")
    public ResponseEntity<List<User>> getAllTenants() {
        return ResponseEntity.ok(userRepository.findByRole(UserRole.CUSTOMER));
    }

    @DeleteMapping("/tenants/{id}")
    public ResponseEntity<Map<String, String>> deleteTenant(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Tenant removed successfully"));
    }

    // ===== PAYMENTS =====
    @GetMapping("/payments")
    public ResponseEntity<List<PaymentDto>> getAllPayments() {
        return ResponseEntity.ok(
                paymentService.getAllPayments().stream().map(paymentService::toDto).collect(Collectors.toList())
        );
    }
}
