# Quiz Builder Application

A full-stack web application for creating, managing, and organizing quizzes with multiple question types. Built with Next.js for the frontend and Node.js/Express with Prisma ORM for the backend.

## Features

- **Create Quizzes**: Build custom quizzes with titles and descriptions
- **Multiple Question Types**:
  - Multiple Choice (checkbox)
  - True/False (boolean)
  - Short Answer (input)
- **Question Management**: Add, edit, and delete questions within quizzes
- **Quiz Management**: View, edit, and delete quizzes
- **Responsive UI**: Modern, user-friendly interface with Tailwind CSS
- **Real-time Updates**: Seamless data synchronization between frontend and backend

## Tech Stack

### Frontend

- **Framework**: Next.js 15.1.0 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI (headless components)
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: Prisma ORM with SQLite (or configured database)
- **Database Migrations**: Prisma migrations

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd quiz-test-task
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run database migrations
npx prisma migrate dev

# Start the development server
npm run dev
```

The backend server will run on `http://localhost:3001` by default.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`.

## Running the Application

### Development Mode

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

### Production Build

**Backend:**

```bash
cd backend
npm run build
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
npm start
```

## API Endpoints

### Quizzes

- **GET** `/quizzes` - Get all quizzes
- **GET** `/quizzes/:id` - Get a specific quiz with questions
- **POST** `/quizzes` - Create a new quiz
- **PUT** `/quizzes/:id` - Update a quiz
- **DELETE** `/quizzes/:id` - Delete a quiz

### Questions

- **POST** `/quizzes/:quizId/questions` - Add a question to a quiz
- **PUT** `/questions/:id` - Update a question
- **DELETE** `/questions/:id` - Delete a question

## Usage Guide

### Creating a Quiz

1. Navigate to the "Quizzes" page
2. Click "Create Quiz" button
3. Enter quiz title and optional description
4. Submit the form
5. You'll be redirected to the quiz detail page

### Adding Questions

1. On the quiz detail page, click "Add Question"
2. Fill in the question text
3. Select question type:
   - **Multiple Choice**: Add multiple options and mark correct ones
   - **True/False**: Select the correct answer
   - **Short Answer**: Enter the expected answer
4. Submit the form

### Managing Questions

- **Edit**: Click the pencil icon on a question card
- **Delete**: Click the trash icon on a question card

### Managing Quizzes

- **View**: Click "View" on a quiz card to see details and questions
- **Edit Title**: Click the pencil icon on the quiz title to edit
- **Delete**: Click the trash icon on a quiz card

## Database Schema

The application uses Prisma with the following main entities:

- **Quiz**: Contains quiz metadata (title, description)
- **Question**: Represents individual questions with type and content
- **QuestionOption**: Options for multiple choice questions
