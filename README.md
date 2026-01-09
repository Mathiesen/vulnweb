# VulnShop - Intentionally Vulnerable E-Commerce Application

<p align="center">
  <strong>⚠️ WARNING: This application is INTENTIONALLY VULNERABLE ⚠️</strong><br>
  <em>For educational and penetration testing training purposes ONLY</em><br>
  <strong>DO NOT deploy to production or expose to the internet!</strong>
</p>

## About

VulnShop is a deliberately vulnerable e-commerce web application designed for penetration testing training and education. It contains multiple security vulnerabilities across different difficulty levels, allowing students to practice identifying and exploiting common web application security flaws in a safe, controlled environment.

## Features

- **Realistic E-Commerce Platform**: Full-featured online store with products, cart, checkout, and order management
- **User Authentication System**: Login, registration, and password reset functionality
- **User Dashboard**: Profile management, order history, and reviews
- **Admin Panel**: Product management, user management, order management, and system tools
- **RESTful API**: JSON API endpoints for mobile app simulation
- **Multiple Databases**: SQLite for users/orders, MongoDB for products/reviews

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: EJS templates + Bootstrap 5
- **Databases**: 
  - SQLite (for user accounts and orders)
  - MongoDB (for products and reviews)
- **Session Management**: express-session
- **Authentication**: JWT + bcrypt
- **File Upload**: express-fileupload

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   cd /home/ib/Documents/git/VulnWeb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   ```bash
   # On Linux
   sudo systemctl start mongodb
   
   # On macOS with Homebrew
   brew services start mongodb-community
   
   # Or run manually
   mongod
   ```

4. **Initialize the SQLite database**
   ```bash
   npm run init-db
   ```

5. **Seed MongoDB with product data**
   ```bash
   npm run seed-data
   ```

6. **Start the application**
   ```bash
   npm start
   ```

7. **Access the application**
   
   Open your browser and navigate to: `http://localhost:3000`

## Default Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`

### User Accounts
- **Username**: `john` / **Password**: `password123`
- **Username**: `alice` / **Password**: `alice2024`
- **Username**: `bob` / **Password**: `bob123`

## Project Structure

```
VulnWeb/
├── config/           # Database configuration
├── models/           # MongoDB models
├── routes/           # Express route handlers
│   ├── auth.js      # Authentication routes
│   ├── shop.js      # Shop/product routes
│   ├── user.js      # User dashboard routes
│   ├── admin.js     # Admin panel routes
│   └── api.js       # API endpoints
├── views/            # EJS templates
│   ├── auth/        # Login/register pages
│   ├── shop/        # Store pages
│   ├── user/        # User dashboard
│   ├── admin/       # Admin panel
│   └── partials/    # Reusable components
├── public/           # Static assets
│   ├── css/
│   ├── js/
│   └── images/
├── scripts/          # Database initialization scripts
├── uploads/          # User-uploaded files
├── logs/             # Application logs
├── invoices/         # Order invoices
└── server.js         # Main application file
```

## Vulnerability Categories

This application contains vulnerabilities across multiple categories:

- **Injection Flaws** (SQL, NoSQL, Command)
- **Broken Authentication**
- **Sensitive Data Exposure**
- **XML External Entities (XXE)**
- **Broken Access Control** (IDOR, Privilege Escalation)
- **Security Misconfiguration**
- **Cross-Site Scripting (XSS)**
- **Insecure Deserialization**
- **Using Components with Known Vulnerabilities**
- **Insufficient Logging & Monitoring**

## Learning Objectives

Students will learn to:

1. Identify and exploit SQL injection vulnerabilities
2. Bypass authentication mechanisms
3. Escalate privileges from user to admin
4. Exploit Cross-Site Scripting (XSS) flaws
5. Perform Insecure Direct Object Reference (IDOR) attacks
6. Execute command injection attacks
7. Exploit file upload vulnerabilities
8. Perform XML External Entity (XXE) attacks
9. Manipulate JWT tokens
10. Exploit CSRF vulnerabilities

## Documentation

- **[VULNERABILITIES.md](./VULNERABILITIES.md)** - Complete list of vulnerabilities with locations
- **[HINTS.md](./HINTS.md)** - Progressive hints for finding vulnerabilities
- **[SOLUTIONS.md](./SOLUTIONS.md)** - Detailed exploitation guides and solutions

## Usage for Training

### For Instructors

1. Set up the application in an isolated lab environment
2. Review the vulnerability documentation
3. Create custom challenges based on specific vulnerabilities
4. Monitor student progress and provide hints as needed
5. Discuss findings and remediation strategies

### For Students

1. Start with reconnaissance - explore the application
2. Use your penetration testing tools (Burp Suite, OWASP ZAP, etc.)
3. Document all findings
4. Attempt to chain vulnerabilities for maximum impact
5. Practice writing professional penetration testing reports

## Security Recommendations

When teaching with this application:

- ✅ Use in isolated virtual machines or containers
- ✅ Deploy only on private networks
- ✅ Use network segmentation
- ✅ Monitor for unexpected behavior
- ✅ Reset the application between training sessions

**Never:**
- ❌ Deploy on public internet
- ❌ Use real user data
- ❌ Connect to production systems
- ❌ Use in production environments

## Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongodb

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

### Port Already in Use
```bash
# Change the PORT in .env file
PORT=3001
```

### Database Reset
```bash
# Reset SQLite database
npm run init-db

# Reset MongoDB products
npm run seed-data
```

## Contributing

This is an educational project. If you'd like to add new vulnerabilities or improve the application, please ensure:

- Vulnerabilities are realistic and educational
- Documentation is updated accordingly
- The application remains functional
- New vulnerabilities are properly categorized

## License

MIT License - For educational purposes only

## Disclaimer

This application is intentionally insecure and should only be used for educational purposes in controlled environments. The developers are not responsible for any misuse of this application. Use at your own risk.

## Acknowledgments

Created for penetration testing training and education. Based on OWASP Top 10 vulnerabilities and common web application security flaws.

**Note**: This project was created using AI assistance to accelerate development and ensure comprehensive coverage of common web vulnerabilities for educational purposes.

---

**Remember**: The goal is to learn how to identify and fix these vulnerabilities, not to use them maliciously!
