package com.pgmanagement.controller;

import com.pgmanagement.dto.PaymentDto;
import com.pgmanagement.entity.User;
import com.pgmanagement.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/{bookingId}")
    public ResponseEntity<PaymentDto> processPayment(
            @PathVariable Long bookingId,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(paymentService.toDto(paymentService.processPayment(bookingId, user.getId())));
    }

    @GetMapping("/my")
    public ResponseEntity<List<PaymentDto>> getMyPayments(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                paymentService.getMyPayments(user.getId())
                        .stream().map(paymentService::toDto).collect(Collectors.toList())
        );
    }
}
