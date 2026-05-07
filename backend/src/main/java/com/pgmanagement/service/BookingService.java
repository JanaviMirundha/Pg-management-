package com.pgmanagement.service;

import com.pgmanagement.dto.BookingDto;
import com.pgmanagement.entity.*;
import com.pgmanagement.exception.ResourceNotFoundException;
import com.pgmanagement.repository.BookingRepository;
import com.pgmanagement.repository.PgRoomRepository;
import com.pgmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final PgRoomRepository roomRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Booking createBooking(BookingDto dto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        PgRoom room = roomRepository.findById(dto.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));

        if (room.getAvailableBeds() <= 0) {
            throw new IllegalStateException("No available beds in this room");
        }

        Booking booking = Booking.builder()
                .user(user)
                .room(room)
                .checkInDate(dto.getCheckInDate())
                .checkOutDate(dto.getCheckOutDate())
                .status(BookingStatus.PENDING)
                .build();

        return bookingRepository.save(booking);
    }

    public List<Booking> getMyBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByStatus(BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }

    @Transactional
    public Booking approveBooking(Long bookingId, String remark) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        booking.setStatus(BookingStatus.APPROVED);
        booking.setAdminRemark(remark);

        PgRoom room = booking.getRoom();
        if (room.getAvailableBeds() > 0) {
            room.setAvailableBeds(room.getAvailableBeds() - 1);
            if (room.getAvailableBeds() == 0) room.setIsAvailable(false);
            roomRepository.save(room);
        }

        notificationService.sendNotification(
                booking.getUser(),
                "Booking Approved! 🎉",
                "Your booking for " + room.getTitle() + " has been approved. You can now proceed to payment."
        );

        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking rejectBooking(Long bookingId, String remark) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        booking.setStatus(BookingStatus.REJECTED);
        booking.setAdminRemark(remark);

        notificationService.sendNotification(
                booking.getUser(),
                "Booking Rejected ❌",
                "Your booking for " + booking.getRoom().getTitle() + " has been rejected. Reason: " +
                        (remark != null ? remark : "No reason provided.")
        );

        return bookingRepository.save(booking);
    }

    public BookingDto toDto(Booking booking) {
        return BookingDto.builder()
                .id(booking.getId())
                .roomId(booking.getRoom().getId())
                .roomTitle(booking.getRoom().getTitle())
                .roomLocation(booking.getRoom().getLocation())
                .roomPrice(booking.getRoom().getPricePerMonth())
                .roomImageUrl(booking.getRoom().getImageUrl())
                .userId(booking.getUser().getId())
                .userName(booking.getUser().getName())
                .userEmail(booking.getUser().getEmail())
                .userPhone(booking.getUser().getPhone())
                .checkInDate(booking.getCheckInDate())
                .checkOutDate(booking.getCheckOutDate())
                .status(booking.getStatus())
                .bookingDate(booking.getBookingDate())
                .adminRemark(booking.getAdminRemark())
                .build();
    }
}
