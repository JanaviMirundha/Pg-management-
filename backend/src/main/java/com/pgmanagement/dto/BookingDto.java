package com.pgmanagement.dto;

import com.pgmanagement.entity.BookingStatus;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingDto {
    private Long id;

    @NotNull(message = "Room ID is required")
    private Long roomId;

    private String roomTitle;
    private String roomLocation;
    private BigDecimal roomPrice;
    private String roomImageUrl;

    private Long userId;
    private String userName;
    private String userEmail;
    private String userPhone;

    @NotNull(message = "Check-in date is required")
    private LocalDate checkInDate;

    @NotNull(message = "Check-out date is required")
    private LocalDate checkOutDate;

    private BookingStatus status;
    private LocalDateTime bookingDate;
    private String adminRemark;
}
