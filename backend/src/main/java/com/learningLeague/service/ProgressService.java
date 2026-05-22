package com.learningLeague.service;

import com.learningLeague.dto.ProgressResponse;
import com.learningLeague.dto.ProgressUpdateRequest;
import com.learningLeague.model.Book;
import com.learningLeague.model.Progress;
import com.learningLeague.model.User;
import com.learningLeague.repository.BookRepository;
import com.learningLeague.repository.ProgressRepository;
import com.learningLeague.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProgressService {

    private final ProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    @Transactional
    public ProgressResponse updateProgress(String username, ProgressUpdateRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new RuntimeException("Book not found"));

        Progress progress = progressRepository.findByUserAndBook(user, book)
                .orElse(new Progress(null, user, book, 0, LocalDateTime.now()));

        progress.setCurrentChapter(request.getCurrentChapter());
        progress.setUpdatedAt(LocalDateTime.now());
        Progress saved = progressRepository.save(progress);

        return toResponse(saved, book);
    }

    public List<ProgressResponse> getLeaderboard(Long bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        return progressRepository.findAllByBookIdOrderByChapterDesc(bookId)
                .stream()
                .map(p -> toResponse(p, book))
                .collect(Collectors.toList());
    }

    public ProgressResponse getMyProgress(String username, Long bookId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        Progress progress = progressRepository.findByUserAndBook(user, book)
                .orElse(new Progress(null, user, book, 0, LocalDateTime.now()));

        return toResponse(progress, book);
    }

    private ProgressResponse toResponse(Progress p, Book book) {
        double pct = book.getTotalChapters() > 0
                ? Math.round((double) p.getCurrentChapter() / book.getTotalChapters() * 1000.0) / 10.0
                : 0.0;
        return new ProgressResponse(
                p.getUser().getId(),
                p.getUser().getUsername(),
                p.getUser().getDisplayName(),
                p.getUser().getAvatarUrl(),
                book.getId(),
                book.getTitle(),
                p.getCurrentChapter(),
                book.getTotalChapters(),
                pct
        );
    }
}
