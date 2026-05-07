package com.pgmanagement.repository;

import com.pgmanagement.entity.Booking;
import com.pgmanagement.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByStatus(BookingStatus status);
    List<Booking> findByRoomId(Long roomId);
    long countByStatus(BookingStatus status);
    boolean existsByUserIdAndRoomIdAndStatus(Long userId, Long roomId, BookingStatus status);
}
