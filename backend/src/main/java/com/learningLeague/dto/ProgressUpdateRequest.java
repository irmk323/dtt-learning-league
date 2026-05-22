package com.learningLeague.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProgressUpdateRequest {

    @NotNull
    private Long bookId;

    @NotNull
    @Min(0)
    @Max(12)
    private Integer currentChapter;
}
