# CourseHub – Online Course Management System

## Project Overview

CourseHub is a responsive online course management website developed as part of my Frontend Development Internship. It provides a user-friendly platform where users can explore courses, view course details, register, log in, and access a dashboard.

The project is developed using React.js and modern CSS with a clean and responsive user interface.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite
- REST API
- Visual Studio Code
- Git & GitHub

## Features Implemented

### 1. Home Page
- Modern landing page.
- Hero section with Explore Courses and View Details buttons.
- Featured Courses section.
- Why Choose Us section.
- Testimonials section.

### 2. Courses Page
- Display all 12 available courses.
- Individual course cards with images.
- Course instructor details.
- Course duration and fees.
- Course ratings.
- Search functionality.
- Category filtering.
- Course sorting.
- View Details navigation.

### 3. Course Details Page
- Individual course information.
- Course image.
- Instructor name.
- Duration and course fee.
- Course rating and category.
- Enroll Now button.
- Back to Courses navigation.

### 4. User Registration
- Registration form.
- Name and email fields.
- Password and confirm password.
- Form validation.
- Gender and course selection.
- Terms and conditions checkbox.

### 5. User Login
- Email and password fields.
- Remember Me option.
- Basic form validation.
- Login page navigation.

### 6. Dashboard
- Total courses overview.
- Enrolled courses.
- Completed courses.
- Learning progress.
- Recent activity section.

### 7. API Integration
- Integrated FakeStore API.
- Fetching course-related product data.
- Displaying API data dynamically.
- Used React useEffect and useState hooks.

### 8. Dark Mode
- Theme toggle functionality.
- Dark and light theme styling.
- Updated page elements for dark mode.

### 9. Additional Features
- Responsive CSS styling.
- Reusable React components.
- React Router navigation.
- Course images managed using local assets.
- 404 Not Found page.
- Navbar and Footer components.

## Project Pages

- Home
- Courses
- Course Details
- Register
- Login
- Dashboard
- API Courses
- 404 Not Found

## Project Structure

```text
CourseHub/
│
├── public/
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── styles/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── CourseCard.jsx
│   │   ├── FeaturedCourses.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Testimonials.jsx
│   │   └── ThemeToggle.jsx
│   │
│   ├── data/
│   │   └── courses.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ApiCourses.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project Folder

```bash
cd CourseHub
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run the Development Server

```bash
npm run dev
```

Open the localhost URL displayed in the terminal to view the application.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable components using React.js.
- Managing component state using React Hooks.
- Implementing page navigation using React Router.
- Designing responsive user interfaces using CSS.
- Handling forms and basic validation.
- Fetching and displaying data from REST APIs.
- Organizing a React project structure.
- Using Git and GitHub for project management.

## Future Enhancements

- Backend development.
- Database integration.
- User authentication.
- Persistent course enrollment.
- Student profile management.
- Admin course management.

## Acknowledgement

This project was developed as part of my Frontend Development Internship to strengthen my practical knowledge of frontend technologies and modern web development.

---

**Project Name:** CourseHub – Online Course Management System

**Domain:** Frontend Development

**Status:** Frontend Development Completed – Further Enhancements Planned
