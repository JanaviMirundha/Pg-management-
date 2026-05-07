package com.pgmanagement.controller;

import com.pgmanagement.entity.Feedback;
import com.pgmanagement.entity.User;
import com.pgmanagement.repository.FeedbackRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackRepository feedbackRepository;

    @PostMapping
    public ResponseEntity<Feedback> submitFeedback(
            @RequestBody Map<String, Object> body,
            @AuthenticationPrincipal User user) {
        Feedback feedback = Feedback.builder()
                .user(user)
                .message((String) body.get("message"))
                .rating(body.get("rating") != null ? Integer.parseInt(body.get("rating").toString()) : 5)
                .build();
        return ResponseEntity.ok(feedbackRepository.save(feedback));
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        return ResponseEntity.ok(feedbackRepository.findAllByOrderBySubmittedAtDesc());
    }
}
