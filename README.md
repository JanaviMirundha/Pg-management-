# 🏠 PG Management System

A modern, full-stack **Paying Guest (PG) Management System** built with **React.js**, **Spring Boot**, and **PostgreSQL**. This project is designed to be a final-year placement-portfolio level project with a premium UI and production-ready architecture.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, TailwindCSS 3, Axios, React Router DOM v6, Recharts, Lucide Icons |
| Backend | Spring Boot 3.2, Spring Security + JWT, Maven, Java 17 |
| Database | PostgreSQL 15+ |
| Auth | JWT (JJWT 0.11.5), BCrypt Password Encoding |

---

## 📁 Project Structure

```
hostel_management/
├── backend/          ← Spring Boot Maven project
└── frontend/         ← React + Vite project
```

---

## ⚙️ Prerequisites

- **Java 17+** (check: `java -version`)
- **Maven 3.6+** (check: `mvn -version`)
- **Node.js 18+** (check: `node -v`)
- **PostgreSQL 13+** running locally

---

## 🗄️ Database Setup

1. Open **pgAdmin** or **psql** and create the database:

```sql
CREATE DATABASE pg_management;
```

2. The database password is already configured as `Shri1902` in `application.properties`.

3. Tables are **auto-created** by Hibernate on first startup (`ddl-auto=create`).  
   ✅ Sample data (admin, customers, rooms, bookings) is auto-inserted on startup.

---

## 🔧 Backend Setup

```bash
# Navigate to backend
cd backend

# Build the project
mvn clean install -DskipTests

# Run the Spring Boot server
mvn spring-boot:run
```

✅ Backend starts at: `http://localhost:8080`

### Switch to update mode (after first run)

After the first successful run, open `backend/src/main/resources/application.properties` and change:

```properties
# Change this after first run to preserve data
spring.jpa.hibernate.ddl-auto=update
```

---

## 🖥️ Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend starts at: `http://localhost:5173`

---

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@pg.com | Admin@123 |
| **Customer** | rahul@example.com | password |
| **Customer** | priya@example.com | password |
| **Customer** | arjun@example.com | password |

> 💡 You can also use the **Quick Demo Login** buttons on the login page!

---

## 🌐 REST API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Customer registration |
| POST | `/api/auth/login` | Public | Login (Admin/Customer) |

### Rooms
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/rooms` | Public | Get available rooms |
| GET | `/api/rooms/{id}` | Public | Room details |
| GET | `/api/rooms/search` | Public | Search with filters |
| POST | `/api/admin/rooms` | ADMIN | Create room |
| PUT | `/api/admin/rooms/{id}` | ADMIN | Update room |
| DELETE | `/api/admin/rooms/{id}` | ADMIN | Delete room |

### Bookings
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/bookings` | CUSTOMER | Create booking |
| GET | `/api/bookings/my` | CUSTOMER | My bookings |
| GET | `/api/admin/bookings` | ADMIN | All bookings |
| PUT | `/api/admin/bookings/{id}/approve` | ADMIN | Approve booking |
| PUT | `/api/admin/bookings/{id}/reject` | ADMIN | Reject booking |

### Payments
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/payments/{bookingId}` | CUSTOMER | Process payment |
| GET | `/api/payments/my` | CUSTOMER | My payments |
| GET | `/api/admin/payments` | ADMIN | All payments |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/dashboard/stats` | ADMIN | Dashboard stats |
| GET | `/api/admin/tenants` | ADMIN | All tenants |
| DELETE | `/api/admin/tenants/{id}` | ADMIN | Remove tenant |

---

## 📱 Application Pages

### Public Pages
- `/` — Home with hero, features, and featured rooms
- `/listings` — All PG rooms with search & filter
- `/rooms/:id` — Room details with booking form
- `/about` — About the platform
- `/contact` — Contact form

### Auth Pages
- `/login` — Login with demo quick-login buttons
- `/register` — Customer registration

### Customer Pages
- `/customer/dashboard` — Booking stats & recent activity
- `/customer/bookings` — My bookings with status tracking
- `/customer/payment/:bookingId` — Simulated payment page
- `/customer/notifications` — Booking & payment notifications
- `/customer/profile` — Profile settings

### Admin Pages
- `/admin/dashboard` — Analytics & stats dashboard
- `/admin/rooms` — Room CRUD management
- `/admin/bookings` — Approve/reject booking requests
- `/admin/tenants` — Customer management
- `/admin/payments` — Payment transaction records
- `/admin/analytics` — Advanced analytics with charts

---

## 🔒 JWT Authentication Flow

```
1. User sends credentials → POST /api/auth/login
2. Spring validates credentials with BCrypt
3. JWT token generated (valid 24 hours)
4. Token stored in browser localStorage
5. Subsequent requests: Authorization: Bearer <token>
6. JwtAuthFilter validates every protected request
```

---

## 🏗️ Architecture

```
React SPA (localhost:5173)
    ↓ HTTP + JWT Bearer Token
Spring Boot (localhost:8080)
    ↓ JPA / Hibernate
PostgreSQL Database (pg_management)
```

---

## 🎨 Design System

- **Dark theme** with deep indigo/purple gradient
- **Glassmorphism cards** with backdrop blur
- **Primary color**: Indigo (#6366f1)
- **Accent colors**: Emerald, Amber, Rose, Violet
- **Font**: Inter (Google Fonts)
- **Icons**: Lucide React
- **Charts**: Recharts (Bar, Line, Area, Pie)

---

## 📝 Notes for Development

1. **First run**: Use `spring.jpa.hibernate.ddl-auto=create` to create tables
2. **Subsequent runs**: Change to `update` to preserve data
3. **CORS**: Already configured for `localhost:5173` and `localhost:3000`
4. The payment page is a **UI simulation** — no real payments are processed
5. Email notifications are **simulated** via the in-app notification system

---

## 👨‍💻 Built For

Final year college project demonstrating:
- Full-stack development with React + Spring Boot
- JWT authentication and role-based access control
- RESTful API design
- PostgreSQL database with JPA/Hibernate
- Modern responsive UI with TailwindCSS

---

*Developed with ❤️ — PG Management System 2024*
