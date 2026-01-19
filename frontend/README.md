# Quiz Builder Frontend

Next.js frontend for the Quiz Builder application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Make sure the backend is running on http://localhost:3001

4. Start development server:
```bash
npm run dev
```

Frontend runs on http://localhost:3000

## Pages

| Route | Description |
|-------|-------------|
| / | Redirects to /quizzes |
| /quizzes | List all quizzes |
| /create | Create a new quiz |
| /quizzes/:id | View and edit quiz questions |

## Question Types

- **Multiple Choice (checkbox)** - Multiple options with checkboxes for correct answers
- **True/False (boolean)** - True or False question
- **Short Answer (input)** - Free text answer

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
