# 🏎️ Velocity | Premium Car Rental Platform

Velocity is a high-end, full-stack car rental application built with **React**, **TypeScript**, and **Firebase**. It features a modern, responsive UI, a complete booking system, and a powerful administrative dashboard for fleet and location management.

![Velocity Banner](https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200)

## ✨ Key Features

### 🌐 User Interface
- **Modern & Responsive Design**: A stunning, premium aesthetic using Tailwind CSS and Motion/React.
- **Dynamic Fleet Display**: Browse vehicles by category (Economy, Luxury, SUV, Convertible) with real-time data from Firestore.
- **Interactive Booking Widget**: Search for availability by location and dates.
- **Detailed Booking System**: Real-time price calculation based on rental duration.
- **User Profiles**: Manage personal information and upload profile pictures to Firebase Storage.

### 🔐 Authentication
- **Secure Auth**: Powered by Firebase Authentication (Email/Password & Google Login).
- **Role-Based Access**: Specialized views for standard users and administrators.

### 🛠️ Admin Dashboard
- **Booking Management**: View, confirm, or cancel customer rental requests.
- **Fleet Management**: Full CRUD (Create, Read, Update, Delete) for vehicles.
- **Location Management**: Manage pickup and drop-off branches dynamically.
- **Real-Time Analytics**: Visualized stats using Recharts (Revenue Analysis, Fleet Mix).

## 🚀 Tech Stack
- **Frontend**: React 18, Vite, TypeScript.
- **Styling**: Tailwind CSS, Lucide React (Icons).
- **Animations**: Motion/React.
- **Backend**: Firebase (Firestore, Authentication, Storage, Analytics).
- **Notifications**: React Hot Toast.
- **Charts**: Recharts.

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ezzeddine-cloud/RentCar.git
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   Create a `.env` file or update `src/lib/firebase.ts` with your Firebase configuration.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📸 Screenshots

- **Home Page**: Premium hero section with search capabilities.
- **Fleet Grid**: Dynamic car cards with specifications.
- **Admin Panel**: Centralized control for all business operations.

---
Developed by **Ezzeddine** for a professional portfolio.
