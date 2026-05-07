package com.pgmanagement.config;

import com.pgmanagement.entity.*;
import com.pgmanagement.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PgRoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Data already initialized, skipping...");
            return;
        }

        log.info("Initializing sample data...");

        // Create Admin
        User admin = User.builder()
                .name("Admin User")
                .email("admin@pg.com")
                .password(passwordEncoder.encode("Admin@123"))
                .phone("9876543210")
                .address("PG Management HQ, Delhi")
                .role(UserRole.ADMIN)
                .build();
        userRepository.save(admin);

        // Create Customers
        User c1 = User.builder()
                .name("Rahul Sharma")
                .email("rahul@example.com")
                .password(passwordEncoder.encode("password"))
                .phone("9811223344")
                .address("123, MG Road, Bangalore")
                .role(UserRole.CUSTOMER)
                .build();
        User c2 = User.builder()
                .name("Priya Patel")
                .email("priya@example.com")
                .password(passwordEncoder.encode("password"))
                .phone("9922334455")
                .address("45, Linking Road, Mumbai")
                .role(UserRole.CUSTOMER)
                .build();
        User c3 = User.builder()
                .name("Arjun Singh")
                .email("arjun@example.com")
                .password(passwordEncoder.encode("password"))
                .phone("9733445566")
                .address("78, Anna Nagar, Chennai")
                .role(UserRole.CUSTOMER)
                .build();
        userRepository.save(c1);
        userRepository.save(c2);
        userRepository.save(c3);

        // Create PG Rooms
        PgRoom r1 = PgRoom.builder()
                .title("Comfort Single Room - Koramangala")
                .description("A cozy single occupancy room with all modern amenities in the heart of Koramangala. Perfect for working professionals.")
                .location("Koramangala, Bangalore")
                .pricePerMonth(new BigDecimal("8500"))
                .genderType(GenderType.MALE)
                .roomType(RoomType.SINGLE)
                .totalBeds(1)
                .availableBeds(1)
                .amenities("WiFi,AC,Laundry,Meals,Hot Water,Power Backup")
                .imageUrl("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800")
                .isAvailable(true)
                .build();

        PgRoom r2 = PgRoom.builder()
                .title("Premium Double Sharing - Indiranagar")
                .description("Modern double sharing room with premium furnishings and great connectivity near Indiranagar metro.")
                .location("Indiranagar, Bangalore")
                .pricePerMonth(new BigDecimal("6500"))
                .genderType(GenderType.UNISEX)
                .roomType(RoomType.DOUBLE)
                .totalBeds(2)
                .availableBeds(2)
                .amenities("WiFi,Gym,Meals,CCTV,Housekeeping,Power Backup")
                .imageUrl("https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800")
                .isAvailable(true)
                .build();

        PgRoom r3 = PgRoom.builder()
                .title("Ladies Special - HSR Layout")
                .description("Safe and secure PG exclusively for ladies with 24/7 security and home-like environment.")
                .location("HSR Layout, Bangalore")
                .pricePerMonth(new BigDecimal("7200"))
                .genderType(GenderType.FEMALE)
                .roomType(RoomType.SINGLE)
                .totalBeds(1)
                .availableBeds(1)
                .amenities("WiFi,AC,Security,Meals,Parking,Hot Water")
                .imageUrl("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800")
                .isAvailable(true)
                .build();

        PgRoom r4 = PgRoom.builder()
                .title("Budget Triple Sharing - Electronic City")
                .description("Affordable triple sharing with excellent connectivity to IT parks in Electronic City.")
                .location("Electronic City, Bangalore")
                .pricePerMonth(new BigDecimal("4500"))
                .genderType(GenderType.MALE)
                .roomType(RoomType.TRIPLE)
                .totalBeds(3)
                .availableBeds(2)
                .amenities("WiFi,Meals,Laundry,Power Backup,Parking")
                .imageUrl("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800")
                .isAvailable(true)
                .build();

        PgRoom r5 = PgRoom.builder()
                .title("Executive Room - Whitefield")
                .description("Premium executive room in Whitefield with all luxury amenities for IT professionals.")
                .location("Whitefield, Bangalore")
                .pricePerMonth(new BigDecimal("12000"))
                .genderType(GenderType.UNISEX)
                .roomType(RoomType.SINGLE)
                .totalBeds(1)
                .availableBeds(1)
                .amenities("WiFi,AC,Gym,Pool,Meals,Housekeeping,CCTV,Parking")
                .imageUrl("https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800")
                .isAvailable(true)
                .build();

        PgRoom r6 = PgRoom.builder()
                .title("Girls Hostel - BTM Layout")
                .description("Peaceful and safe accommodation for women with home-cooked meals and strict security.")
                .location("BTM Layout, Bangalore")
                .pricePerMonth(new BigDecimal("5500"))
                .genderType(GenderType.FEMALE)
                .roomType(RoomType.DOUBLE)
                .totalBeds(2)
                .availableBeds(0)
                .amenities("WiFi,Meals,Security,Hot Water,Housekeeping")
                .imageUrl("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800")
                .isAvailable(false)
                .build();

        roomRepository.save(r1);
        roomRepository.save(r2);
        roomRepository.save(r3);
        roomRepository.save(r4);
        roomRepository.save(r5);
        roomRepository.save(r6);

        // Create Sample Bookings
        Booking b1 = Booking.builder()
                .user(c1)
                .room(r1)
                .checkInDate(LocalDate.now().plusDays(5))
                .checkOutDate(LocalDate.now().plusMonths(6))
                .status(BookingStatus.APPROVED)
                .adminRemark("Welcome! Room confirmed.")
                .build();
        bookingRepository.save(b1);

        Booking b2 = Booking.builder()
                .user(c2)
                .room(r3)
                .checkInDate(LocalDate.now().plusDays(2))
                .checkOutDate(LocalDate.now().plusMonths(3))
                .status(BookingStatus.PENDING)
                .build();
        bookingRepository.save(b2);

        Booking b3 = Booking.builder()
                .user(c3)
                .room(r2)
                .checkInDate(LocalDate.now().minusDays(10))
                .checkOutDate(LocalDate.now().plusMonths(5))
                .status(BookingStatus.APPROVED)
                .adminRemark("Approved. Enjoy your stay!")
                .build();
        bookingRepository.save(b3);

        // Create Sample Payment
        Payment p1 = Payment.builder()
                .booking(b1)
                .user(c1)
                .amount(r1.getPricePerMonth())
                .status(PaymentStatus.SUCCESS)
                .transactionId("TXN" + System.currentTimeMillis())
                .build();
        paymentRepository.save(p1);

        // Create Sample Notifications
        Notification n1 = Notification.builder()
                .user(c1)
                .title("Booking Approved! 🎉")
                .message("Your booking for " + r1.getTitle() + " has been approved. Welcome to PG!")
                .isRead(true)
                .build();
        notificationRepository.save(n1);

        Notification n2 = Notification.builder()
                .user(c1)
                .title("Payment Successful! 💳")
                .message("Payment of ₹" + r1.getPricePerMonth() + " received. TXN ID: " + p1.getTransactionId())
                .isRead(false)
                .build();
        notificationRepository.save(n2);

        Notification n3 = Notification.builder()
                .user(c2)
                .title("Booking Received 📋")
                .message("Your booking request has been submitted. Please wait for admin approval.")
                .isRead(false)
                .build();
        notificationRepository.save(n3);

        log.info("✅ Sample data initialized successfully!");
        log.info("👤 Admin: admin@pg.com / Admin@123");
        log.info("👤 Customer: rahul@example.com / password");
        log.info("👤 Customer: priya@example.com / password");
    }
}
