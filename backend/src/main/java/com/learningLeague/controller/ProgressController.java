package com.learningLeague.controller;

import com.learningLeague.dto.ProgressResponse;
import com.learningLeague.dto.ProgressUpdateRequest;
import com.learningLeague.service.ProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    @PutMapping
    public ResponseEntity<ProgressResponse> updateProgress(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ProgressUpdateRequest request) {
        return ResponseEntity.ok(progressService.updateProgress(userDetails.getUsername(), request));
    }

    @GetMapping("/leaderboard/{bookId}")
    public ResponseEntity<List<ProgressResponse>> getLeaderboard(@PathVariable Long bookId) {
        return ResponseEntity.ok(progressService.getLeaderboard(bookId));
    }

    @GetMapping("/me/{bookId}")
    public ResponseEntity<ProgressResponse> getMyProgress(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long bookId) {
        return ResponseEntity.ok(progressService.getMyProgress(userDetails.getUsername(), bookId));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleError(RuntimeException ex) {
        return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
    }
}
