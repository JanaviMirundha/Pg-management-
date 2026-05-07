package com.pgmanagement.repository;

import com.pgmanagement.entity.GenderType;
import com.pgmanagement.entity.PgRoom;
import com.pgmanagement.entity.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface PgRoomRepository extends JpaRepository<PgRoom, Long> {

    List<PgRoom> findByIsAvailableTrue();

    @Query("SELECT r FROM PgRoom r WHERE " +
           "(:location IS NULL OR LOWER(r.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:minPrice IS NULL OR r.pricePerMonth >= :minPrice) AND " +
           "(:maxPrice IS NULL OR r.pricePerMonth <= :maxPrice) AND " +
           "(:genderType IS NULL OR r.genderType = :genderType) AND " +
           "(:roomType IS NULL OR r.roomType = :roomType) AND " +
           "r.isAvailable = true")
    List<PgRoom> searchRooms(
            @Param("location") String location,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("genderType") GenderType genderType,
            @Param("roomType") RoomType roomType
    );

    long countByIsAvailableTrue();
    long countByIsAvailableFalse();
}
