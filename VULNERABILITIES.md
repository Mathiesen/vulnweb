# VulnShop - Vulnerability List

This document provides a comprehensive list of all intentional vulnerabilities in the application, organized by difficulty level and OWASP category.

## 🟢 Easy Vulnerabilities (Entry Level)

### 1. SQL Injection in Login Form
- **Location**: `routes/auth.js:13-17`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: Login form concatenates user input directly into SQL query
- **Impact**: Authentication bypass, data extraction
- **Endpoint**: `POST /auth/login`

### 2. Stored XSS in Product Reviews
- **Location**: `views/shop/product-detail.ejs:70`
- **Type**: Cross-Site Scripting
- **OWASP**: A03:2021 - Injection
- **Description**: User-generated review comments are rendered without sanitization
- **Impact**: Session hijacking, cookie theft
- **Endpoint**: `POST /product/:id/review`

### 3. Plaintext Password Storage
- **Location**: `routes/auth.js:31-36`
- **Type**: Cryptographic Failure
- **OWASP**: A02:2021 - Cryptographic Failures
- **Description**: Passwords stored in plaintext in database
- **Impact**: Complete credential compromise
- **Endpoint**: `POST /auth/register`

### 4. Weak JWT Secret
- **Location**: `.env:4`
- **Type**: Security Misconfiguration
- **OWASP**: A05:2021 - Security Misconfiguration
- **Description**: JWT uses weak, predictable secret key
- **Impact**: Token forgery, authentication bypass
- **Endpoint**: All authenticated routes

### 5. Reflected XSS in Search
- **Location**: `views/shop/products.ejs:15`
- **Type**: Cross-Site Scripting
- **OWASP**: A03:2021 - Injection
- **Description**: Search query reflected in page without encoding
- **Impact**: Session hijacking
- **Endpoint**: `GET /products?search=<payload>`

## 🟡 Medium Vulnerabilities (Intermediate Level)

### 6. NoSQL Injection in Product Search
- **Location**: `routes/shop.js:27-29`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: MongoDB $where operator with unsanitized user input
- **Impact**: Data extraction, code execution in MongoDB context
- **Endpoint**: `GET /products?search=`

### 7. IDOR in User Profile
- **Location**: `routes/user.js:12-13`
- **Type**: Broken Access Control
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: Any user can view other users' profiles via user_id parameter
- **Impact**: Information disclosure
- **Endpoint**: `GET /user/profile?user_id=X`

### 8. IDOR in Order Details
- **Location**: `routes/user.js:51-53`
- **Type**: Broken Access Control
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: Orders can be accessed without ownership validation
- **Impact**: Access to other users' order information
- **Endpoint**: `GET /user/order/:id`

### 9. Path Traversal in Invoice Download
- **Location**: `routes/user.js:64-70`
- **Type**: Path Traversal
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: File parameter not validated, allows directory traversal
- **Impact**: Arbitrary file read
- **Endpoint**: `GET /user/download-invoice/:id?file=../../etc/passwd`

### 10. Unrestricted File Upload
- **Location**: `routes/user.js:35-47`
- **Type**: Unrestricted Upload
- **OWASP**: A04:2021 - Insecure Design
- **Description**: No file type validation on avatar upload
- **Impact**: Remote code execution via uploaded PHP/executable files
- **Endpoint**: `POST /user/profile/upload-avatar`

### 11. CSRF on Password Reset
- **Location**: `routes/auth.js:46-56`
- **Type**: Cross-Site Request Forgery
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: No CSRF token validation on password reset
- **Impact**: Account takeover
- **Endpoint**: `POST /auth/reset-password`

### 12. CSRF on Critical Actions
- **Location**: Various forms in views
- **Type**: Cross-Site Request Forgery
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: No CSRF protection on state-changing operations
- **Impact**: Unauthorized actions (add to cart, change profile, etc.)
- **Endpoints**: Multiple POST endpoints

### 13. Session Fixation
- **Location**: `server.js:29-37`
- **Type**: Broken Authentication
- **OWASP**: A07:2021 - Identification and Authentication Failures
- **Description**: Session ID not regenerated on login
- **Impact**: Session hijacking
- **Endpoint**: `POST /auth/login`

### 14. Insecure Session Configuration
- **Location**: `server.js:29-37`
- **Type**: Security Misconfiguration
- **OWASP**: A05:2021 - Security Misconfiguration
- **Description**: httpOnly set to false, secure flag disabled
- **Impact**: Session cookie accessible via JavaScript
- **Endpoint**: All routes

## 🔴 Hard Vulnerabilities (Advanced Level)

### 15. Privilege Escalation via Mass Assignment
- **Location**: `routes/auth.js:31-36`
- **Type**: Broken Access Control
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: Role parameter accepted during registration
- **Impact**: Direct admin access upon registration
- **Endpoint**: `POST /auth/register` with `role=admin`

### 16. Privilege Escalation via JWT Manipulation
- **Location**: `routes/admin.js:9-25`
- **Type**: Broken Access Control
- **OWASP**: A07:2021 - Identification and Authentication Failures
- **Description**: Weak JWT secret allows token forgery
- **Impact**: Escalate to admin by crafting JWT with role=admin
- **Endpoint**: All admin routes

### 17. SQL Injection in API Endpoint
- **Location**: `routes/api.js:27-33`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: User ID directly interpolated into query
- **Impact**: Database enumeration, data extraction
- **Endpoint**: `GET /api/user/:id`

### 18. Mass Assignment in User Update API
- **Location**: `routes/api.js:36-49`
- **Type**: Broken Access Control
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: All user fields can be updated including role
- **Impact**: Privilege escalation to admin
- **Endpoint**: `POST /api/user/update`

### 19. Command Injection in Admin Panel
- **Location**: `routes/admin.js:96-103`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: Host parameter passed directly to exec()
- **Impact**: Remote code execution on server
- **Endpoint**: `POST /admin/system/ping`

### 20. Path Traversal in Log Viewer
- **Location**: `routes/admin.js:105-116`
- **Type**: Path Traversal
- **OWASP**: A01:2021 - Broken Access Control
- **Description**: Log file path not validated
- **Impact**: Read arbitrary files on server
- **Endpoint**: `POST /admin/system/logs`

### 21. XXE in Product Import
- **Location**: `routes/api.js:51-66`
- **Type**: XML External Entity
- **OWASP**: A03:2021 - Injection
- **Description**: XML parser configured to resolve external entities
- **Impact**: File disclosure, SSRF, DoS
- **Endpoint**: `POST /api/import-products`

### 22. NoSQL Injection in API Search
- **Location**: `routes/api.js:17-25`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: Raw query string passed to MongoDB $where
- **Impact**: Code execution in MongoDB context
- **Endpoint**: `POST /api/search`

### 23. Second-Order SQL Injection
- **Location**: `routes/user.js:12-25` + `routes/user.js:51-62`
- **Type**: Injection
- **OWASP**: A03:2021 - Injection
- **Description**: Stored user data used in SQL queries without sanitization
- **Impact**: Delayed SQL injection execution
- **Chain**: Register with malicious username → view profile → trigger injection

### 24. Authentication Bypass via SQL Injection
- **Location**: `routes/auth.js:13-17`
- **Type**: Injection + Authentication Bypass
- **OWASP**: A03:2021 - Injection
- **Description**: SQL injection in login allows bypassing authentication
- **Impact**: Admin access without credentials
- **Payload**: `username: admin'--` or `username: ' OR '1'='1'--`

## 🔗 Vulnerability Chains (Expert Level)

### Chain 1: User to Admin Escalation
1. Register account with SQL injection in username
2. Trigger second-order injection via profile view
3. Extract admin JWT secret from database
4. Forge admin JWT token
5. Access admin panel

### Chain 2: RCE via Multiple Vectors
1. Upload PHP shell via unrestricted file upload
2. Use path traversal to locate uploaded file
3. Execute uploaded shell
4. Escalate to command injection in admin panel

### Chain 3: Complete System Compromise
1. SQL injection to extract user credentials
2. Login as admin using extracted credentials
3. Command injection in system tools
4. Establish reverse shell
5. Pivot to internal network

## Vulnerability Statistics

- **Total Vulnerabilities**: 24+
- **Critical**: 8
- **High**: 10
- **Medium**: 6

### OWASP Top 10 Coverage

- ✅ A01:2021 - Broken Access Control (9 vulnerabilities)
- ✅ A02:2021 - Cryptographic Failures (1 vulnerability)
- ✅ A03:2021 - Injection (10 vulnerabilities)
- ✅ A04:2021 - Insecure Design (1 vulnerability)
- ✅ A05:2021 - Security Misconfiguration (3 vulnerabilities)
- ✅ A07:2021 - Identification and Authentication Failures (3 vulnerabilities)

## Testing Tools Recommended

- **Burp Suite** - Web proxy for intercepting requests
- **OWASP ZAP** - Alternative web proxy
- **sqlmap** - Automated SQL injection testing
- **curl** - Command-line HTTP client
- **Postman** - API testing
- **jwt.io** - JWT token manipulation
- **Browser DevTools** - Inspect frontend code

## Remediation References

For each vulnerability type, refer to:
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

---

**Note**: This is not an exhaustive list. Students may discover additional vulnerabilities or vulnerability combinations not explicitly documented here.
