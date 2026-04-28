# Learning Management System (LMS) Platform

A full-stack Learning Management System built with React (frontend) and Spring Boot (backend) that supports multiple user roles with role-based dashboards.

## 🏗️ Project Architecture

### **Frontend (React + Vite)**
- **Location**: `/src` directory
- **Technology**: React 18, Vite, React Router v6
- **Port**: 5173 (http://localhost:5173)
- **Features**: Role-based dashboards, authentication, course management

### **Backend (Spring Boot)**
- **Location**: `/backend` directory
- **Technology**: Spring Boot 3.3.5, Java 21, Spring Security
- **Port**: 8080 (http://localhost:8080)
- **Database**: MySQL 8.0

## 📊 Database Schema & Data Storage

### **Database Configuration**
```properties
Database: MySQL
Host: localhost:3306
Database Name: project
Username: root
Password: Klu@31239
JPA: Hibernate with ddl-auto=update
```

### **Core Entities & Tables**

#### **1. Users Table (`users`)**
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,  -- BCrypt hashed
    role ENUM('STUDENT', 'INSTRUCTOR', 'ADMIN', 'CONTENT_CREATOR'),
    active BOOLEAN DEFAULT TRUE,
    login_count INT DEFAULT 0
);
```
**How it works:**
- Passwords are encrypted using BCryptPasswordEncoder
- Role determines which dashboard user sees
- Login count tracks user activity
- Email is unique identifier

#### **2. Courses Table (`courses`)**
```sql
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    instructor_id BIGINT,
    status ENUM('PENDING_REVIEW', 'PUBLISHED') DEFAULT 'PENDING_REVIEW',
    student_count INT DEFAULT 0,
    FOREIGN KEY (instructor_id) REFERENCES users(id)
);
```
**How it works:**
- Courses need approval before publishing
- Student count updated when enrollments change
- Instructor creates and manages courses

#### **3. Assignments Table (`assignments`)**
```sql
CREATE TABLE assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    course_id BIGINT,
    due_date DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

#### **4. Submissions Table (`submissions`)**
```sql
CREATE TABLE submissions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    assignment_id BIGINT,
    student_id BIGINT,
    content TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    grade DECIMAL(5,2),
    feedback TEXT,
    FOREIGN KEY (assignment_id) REFERENCES assignments(id),
    FOREIGN KEY (student_id) REFERENCES users(id)
);
```

#### **5. Materials Table (`materials`)**
```sql
CREATE TABLE materials (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    course_id BIGINT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

#### **6. Enrollments Table (`enrollments`)**
```sql
CREATE TABLE enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT,
    course_id BIGINT,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    UNIQUE KEY unique_enrollment (student_id, course_id)
);
```

## 🔐 Authentication & Authorization Flow

### **How Login Works:**

1. **User selects role** in login dropdown (STUDENT, INSTRUCTOR, CONTENT_CREATOR, ADMIN)
2. **Frontend sends** POST to `/api/users/login` with `{email, password, role}`
3. **Backend validates** password using BCrypt
4. **Backend updates** user's role in database to match selected role
5. **Backend returns** User object with updated role
6. **Frontend stores** role in React Context (AuthContext)
7. **Router navigates** to `/${role.toLowerCase()}` (e.g., `/content_creator`)
8. **ProtectedRoute** component checks if user.role matches required role

### **Role-Based Access:**
- **STUDENT**: Can view enrolled courses, submit assignments, access materials
- **INSTRUCTOR**: Can create/manage courses, assignments, grade submissions
- **CONTENT_CREATOR**: Can create course content, manage materials, review content
- **ADMIN**: Full system access, user management, content approval

## 🚀 How to Run the Project

### **Prerequisites:**
- Java 21 (JDK)
- Node.js 18+
- MySQL 8.0
- Maven 3.6+

### **Backend Setup:**
```bash
cd backend
mvn clean package
mvn spring-boot:run
# Or in Eclipse: Right-click project → Run As → Spring Boot App
```

### **Frontend Setup:**
```bash
npm install
npm run dev
```

### **Database Setup:**
1. Install MySQL 8.0
2. Create database: `CREATE DATABASE project;`
3. Update credentials in `backend/src/main/resources/application.properties`

## 📡 API Endpoints

### **Authentication:**
- `POST /api/users/login` - Login with role selection

### **User Management:**
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user

### **Course Management:**
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course
- `POST /api/courses/{id}/approve` - Approve course
- `POST /api/courses/{courseId}/enroll/{studentId}` - Enroll student

### **Assignments & Submissions:**
- `GET /api/assignments` - Get assignments
- `POST /api/assignments` - Create assignment
- `POST /api/submissions` - Submit assignment
- `POST /api/submissions/{id}/grade` - Grade submission

### **Materials:**
- `GET /api/materials` - Get course materials
- `POST /api/materials` - Upload material

## 🔄 Data Flow Examples

### **Creating a Course:**
1. Content Creator logs in → Role stored as CONTENT_CREATOR
2. Frontend navigates to `/content_creator`
3. CreatorDashboard loads with course creation form
4. Form submits to `POST /api/courses`
5. Backend creates Course entity with status=PENDING_REVIEW
6. Admin must approve via `POST /api/courses/{id}/approve`

### **Student Enrollment:**
1. Student views available courses
2. Clicks "Enroll" → `POST /api/courses/{courseId}/enroll/{studentId}`
3. Backend creates Enrollment record
4. Updates course.student_count
5. Student gains access to course materials/assignments

### **Assignment Submission:**
1. Student submits assignment → `POST /api/submissions`
2. Backend creates Submission record
3. Instructor grades → `POST /api/submissions/{id}/grade`
4. Grade and feedback stored in database

## 🛠️ Technologies Used

### **Backend:**
- **Spring Boot 3.3.5** - Framework
- **Spring Data JPA** - Database access
- **Spring Security** - Authentication
- **MySQL 8.0** - Database
- **BCrypt** - Password hashing
- **Hibernate** - ORM

### **Frontend:**
- **React 18** - UI framework
- **Vite** - Build tool
- **React Router v6** - Routing
- **Lucide React** - Icons
- **CSS Modules** - Styling

## 🐛 Troubleshooting

### **Common Issues:**

1. **"mvn command not found"**
   - Install Maven and add to PATH
   - Or use Eclipse: Right-click project → Run As → Maven Build

2. **Database connection failed**
   - Ensure MySQL is running on port 3306
   - Check credentials in application.properties
   - Create database: `CREATE DATABASE project;`

3. **Role not updating on login**
   - Check backend logs for role update messages
   - Verify UserService.login() method updates role
   - Check frontend console for AuthContext updates

4. **Dashboard shows wrong role**
   - Clear browser cache
   - Check ProtectedRoute component logs
   - Verify user.role in AuthContext state

## 📝 Development Notes

- **Database**: Uses `ddl-auto=update` for automatic schema updates
- **Security**: Passwords hashed with BCrypt, roles enforced via ProtectedRoute
- **State Management**: React Context for authentication state
- **CORS**: Configured for localhost:5173 frontend
- **Validation**: Jakarta Bean Validation on entities

## 🎯 Key Features

- ✅ Multi-role authentication (4 user types)
- ✅ Role-based dashboards with tabbed navigation
- ✅ Course creation and management
- ✅ Assignment submission and grading
- ✅ Material upload and access
- ✅ Student enrollment system
- ✅ Content approval workflow
- ✅ Responsive React UI
- ✅ RESTful API design
"# LMS-project" 
"# lms-frontend-" 
