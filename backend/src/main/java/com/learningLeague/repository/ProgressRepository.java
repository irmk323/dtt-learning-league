package com.learningLeague.repository;

import com.learningLeague.model.Progress;
import com.learningLeague.model.User;
import com.learningLeague.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ProgressRepository extends JpaRepository<Progress, Long> {

    Optional<Progress> findByUserAndBook(User user, Book book);

    @Query("SELECT p FROM Progress p JOIN FETCH p.user WHERE p.book.id = :bookId ORDER BY p.currentChapter DESC")
    List<Progress> findAllByBookIdOrderByChapterDesc(Long bookId);
}
