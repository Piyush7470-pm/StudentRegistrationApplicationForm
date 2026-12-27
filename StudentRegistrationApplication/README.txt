STUDENT REGISTRATION APPLICATION - MINI PROJECT

Technology:
- Java 17
- Spring Boot 3.5.7
- Spring Web
- Spring Data JPA
- MySQL
- HTML, CSS, JavaScript

FEATURES:
1. Home page
2. Student registration
3. View all students
4. Search by name, email or course
5. Update student
6. Delete student

REQUIREMENTS:
- JDK 17 or newer
- IntelliJ IDEA
- MySQL Server
- Maven (IntelliJ can import Maven automatically)

HOW TO RUN:
1. Extract this ZIP file.
2. Open the extracted StudentRegistrationApplication folder in IntelliJ IDEA.
3. Wait for Maven dependencies to download.
4. Open src/main/resources/application.properties.
5. Change spring.datasource.password=YOUR_MYSQL_PASSWORD to your actual MySQL root password.
   If your MySQL username is not root, change spring.datasource.username too.
6. Make sure MySQL Server is running.
7. Run src/main/java/com/student/StudentApplication.java.
8. Open this URL in your browser:
   http://localhost:8080

The database student_registration is created automatically if the MySQL user has permission.
The students table is created/updated automatically by JPA.

IMPORTANT:
- Do not open index.html directly from the file system. Open the website through
  http://localhost:8080 so that the frontend can call the Spring Boot APIs.
- This is a simple educational mini project. It does not include login/authentication.
- Keep your database password private.
