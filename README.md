# Service Connect – Full Stack Service Booking Platform

Service Connect is a full-stack web application built using the MERN stack that connects customers with service providers. It allows service providers to publish their services, while customers can explore available services, book appointments, make payments, and share reviews.

The platform aims to simplify the process of finding and booking everyday services through a user-friendly web application.

## 🚀 Features

### 👤 User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes and authenticated API requests.

### 🛠️ Service Management
- Service providers can publish their services.
- Add service descriptions, categories, and pricing.
- Browse available services.
- View individual service details.

### 📅 Booking Management
- Customers can book available services.
- Create and manage bookings.
- Retrieve bookings associated with authenticated users.
- Service providers can manage booking details.
- Providers can set the final price for a booking.

### 💳 Online Payment Integration
- Integrated Razorpay payment gateway.
- Backend payment order creation.
- Payment signature verification.
- Payment status handling.
- Booking payment confirmation.

### ⭐ Reviews and Ratings
- Customers can submit reviews for services.
- Review submission is associated with the relevant service.
- Service details can display customer feedback.

### ⚡ Data Fetching and State Management
- TanStack Query for server-state management.
- Efficient API data fetching and caching.
- Query invalidation and automatic data synchronization where appropriate.

### 📱 Responsive User Interface
- React-based component architecture.
- Tailwind CSS styling.
- Lucide React icons.
- React Router for navigation.

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data Fetching | TanStack Query |
| HTTP Requests | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| Payment Gateway | Razorpay |
| Icons | Lucide React |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

Service Connect follows a client-server architecture.

```text
              Customer / Service Provider
                         |
                         |
                  React Frontend
                         |
               React Router / Axios
                         |
                         |
                 Express REST API
                         |
             Authentication Middleware
                         |
                  Controllers
                         |
                   Mongoose
                         |
                    MongoDB
```

### Payment Workflow

1. Customer creates a service booking.
2. Service provider sets the final booking price.
3. Backend creates a Razorpay payment order.
4. Frontend opens the Razorpay checkout.
5. Customer completes the payment.
6. Backend verifies the payment signature.
7. Booking payment status is updated after successful verification.

## 📂 Project Structure

```text
Service-Connect/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── README.md
```

*The directory tree is an illustrative overview; adjust it to match the actual repository structure.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/akashsivak/service-connect
```

```bash
cd Service-Connect
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Use the exact environment variable names expected by your backend configuration.

### 4. Start the Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure the variable name matches the Axios configuration in your project.

### 7. Start the Frontend

```bash
npm run dev
```

The application should now be available at:

```text
http://localhost:5173
```

## 🔐 Security

- Passwords are hashed before being stored.
- JWT tokens are used for authentication.
- Protected backend routes validate authenticated requests.
- Payment verification is performed on the backend.
- Sensitive credentials are managed through environment variables.

**Important:** Never commit `.env` files, database credentials, JWT secrets, or payment gateway secrets to GitHub.

## 🎯 Project Objectives

- Build a practical full-stack web application using the MERN stack.
- Understand frontend and backend integration.
- Implement RESTful APIs and database operations.
- Manage authentication and protected routes.
- Integrate an online payment gateway.
- Practice debugging, application architecture, and deployment workflows.

## 👨‍💻 Developer

Developed as a full-stack web development project using the MERN stack.

**Technologies:** MongoDB | Express.js | React.js | Node.js

---

⭐ If you find this project interesting, feel free to explore the repository and its implementation.
