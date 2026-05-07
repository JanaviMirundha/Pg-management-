package com.pgmanagement.service;

import com.pgmanagement.dto.PaymentDto;
import com.pgmanagement.entity.*;
import com.pgmanagement.exception.ResourceNotFoundException;
import com.pgmanagement.repository.BookingRepository;
import com.pgmanagement.repository.PaymentRepository;
import com.pgmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Payment processPayment(Long bookingId, Long userId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getStatus() != BookingStatus.APPROVED) {
            throw new IllegalStateException("Booking must be approved before payment");
        }

        if (paymentRepository.findByBookingId(bookingId).isPresent()) {
            throw new IllegalStateException("Payment already made for this booking");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Payment payment = Payment.builder()
                .booking(booking)
                .user(user)
                .amount(booking.getRoom().getPricePerMonth())
                .status(PaymentStatus.SUCCESS)
                .build();

        Payment saved = paymentRepository.save(payment);

        notificationService.sendNotification(user,
                "Payment Successful! 💳",
                "Payment of ₹" + booking.getRoom().getPricePerMonth() + " for " +
                        booking.getRoom().getTitle() + " received successfully. TXN ID: " + saved.getTransactionId()
        );

        return saved;
    }

    public List<Payment> getMyPayments(Long userId) {
        return paymentRepository.findByUserId(userId);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public BigDecimal getTotalRevenue() {
        return paymentRepository.getTotalRevenue();
    }

    public PaymentDto toDto(Payment p) {
        return PaymentDto.builder()
                .id(p.getId())
                .bookingId(p.getBooking().getId())
                .userId(p.getUser().getId())
                .userName(p.getUser().getName())
                .roomTitle(p.getBooking().getRoom().getTitle())
                .amount(p.getAmount())
                .status(p.getStatus())
                .transactionId(p.getTransactionId())
                .paymentDate(p.getPaymentDate())
                .build();
    }
}
