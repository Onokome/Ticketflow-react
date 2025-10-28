**TicketFlow - React Implementation**
A robust ticket management web application built with React, featuring authentication, dashboard analytics, and full CRUD ticket operations.

# Features
- Landing Page: Beautiful hero section with wave background and decorative circles

- Authentication: Login and Signup with form validation

- Dashboard: Summary statistics and quick navigation

- Ticket Management: Full CRUD operations with real-time validation

- Responsive Design: Mobile-first approach with tablet and desktop adaptations

- Protected Routes: Session-based authentication

- Error Handling: Comprehensive validation and user feedback


# Technologies Used
- Frontend Framework: React 

- Build Tool: Vite

- Routing: React Router DOM v6

- State Management: React Context API + useState

- Storage: localStorage for session persistence

- Styling: Pure CSS with CSS Grid and Flexbox

- Icons: None (minimal dependencies)

**Prerequisites**
# Node.js (v18 or higher)

- npm or yarn

# Quick Start
- Installation
- Navigate to the React app:

- bash
- cd react-app
- Install dependencies:

- bash
- npm install
- Start the development server:

- bash
- npm run dev
- (Optional) Start mock API server (in a separate terminal):

- bash
- npm run server
- Access the Application
- Main Application: http://localhost:5173



# Test Credentials
- For demo purposes, use these pre-configured accounts:

- Demo User Account:

- Email: demo@example.com

- Password: password123

- Admin Account:

- Email: admin@ticketflow.com

- Password: admin123

**You can also create new accounts through the signup form, but note that these will only persist during the current session (data is stored in localStorage).**

# Project Structure

react-app/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Layout/        # Header, Footer, ProtectedRoute
│   │   ├── Auth/          # Login and Signup components
│   │   ├── Dashboard/     # Dashboard with statistics
│   │   ├── Tickets/       # Ticket management CRUD
│   │   └── Landing/       # Landing page components
│   ├── contexts/          # React Context for state management
│   │   └── AuthContext.jsx
│   ├── utils/             # Utility functions and constants
│   │   └── constants.js
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── db.json                # Mock data for json-server
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration

# Error Handling
`Form Validation: Inline error messages with field highlighting`

`Authentication: Redirect to login on session expiry`

`Network Errors: User-friendly error messages`

`Protected Routes: Automatic redirect for unauthorized access`

# Accessibility Features
- Semantic HTML structure

- Proper ARIA labels

- Keyboard navigation support

- Focus indicators

- Sufficient color contrast

- Alt text for images

**Known Issues**
- Data persistence is limited to localStorage (clears on browser data clear)

- No real backend integration (mock authentication only)

- No image upload support for tickets

 **State Management**
- Local State: useState for component-specific data

- Global State: useContext for authentication

- Persistence: localStorage for sessions and tickets