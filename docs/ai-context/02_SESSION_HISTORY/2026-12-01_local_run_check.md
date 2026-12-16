# Local run check, 1 December 2026

The React frontend passed its production build and Vite served the login route with HTTP 200. The Spring Boot backend passed its native HealthIT run using Corretto 21 and the private PostgreSQL 16 test cluster. All 372 unit tests passed during Maven verification. The default shell selected Java 8, so the check used a process-local JDK 21 override. Browser sign-in was outside this check.
