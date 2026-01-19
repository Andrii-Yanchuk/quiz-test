# Quiz Builder Backend

Express.js API with Prisma ORM for the Quiz Builder application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Edit `.env` with your PostgreSQL database URL

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Start development server:
```bash
npm run dev
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:studio` - Open Prisma Studio to view/edit data

## API Endpoints

### Quizzes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /quizzes | List all quizzes |
| POST | /quizzes | Create a quiz |
| GET | /quizzes/:id | Get quiz with questions |
| PUT | /quizzes/:id | Update quiz |
| DELETE | /quizzes/:id | Delete quiz |
| POST | /quizzes/:id/questions | Add question to quiz |

### Questions

| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | /questions/:id | Update question |
| DELETE | /questions/:id | Delete question |

## Request/Response Examples

### Create Quiz
```bash
POST /quizzes
Content-Type: application/json

{
  "title": "My Quiz",
  "description": "Optional description"
}
```

### Add Question
```bash
POST /quizzes/1/questions
Content-Type: application/json

{
  "questionText": "What is 2 + 2?",
  "questionType": "checkbox",
  "options": [
    { "optionText": "3", "isCorrect": false },
    { "optionText": "4", "isCorrect": true },
    { "optionText": "5", "isCorrect": false }
  ]
}
```
