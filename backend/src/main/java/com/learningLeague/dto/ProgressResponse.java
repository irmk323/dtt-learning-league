package com.learningLeague.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProgressResponse {
    private Long userId;
    private String username;
    private String displayName;
    private String avatarUrl;
    private Long bookId;
    private String bookTitle;
    private Integer currentChapter;
    private Integer totalChapters;
    private Double percentage;
}
