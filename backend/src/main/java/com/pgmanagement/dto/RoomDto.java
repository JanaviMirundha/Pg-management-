package com.pgmanagement.dto;

import com.pgmanagement.entity.GenderType;
import com.pgmanagement.entity.RoomType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class RoomDto {
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotBlank(message = "Location is required")
    private String location;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    private BigDecimal pricePerMonth;

    @NotNull
    private GenderType genderType;

    @NotNull
    private RoomType roomType;

    @NotNull
    @Positive
    private Integer totalBeds;

    @NotNull
    @Positive
    private Integer availableBeds;

    private String amenities;
    private String imageUrl;
    private Boolean isAvailable;
}
