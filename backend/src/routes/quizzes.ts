import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import prisma from '../lib/prisma';

const router = Router();

// GET /quizzes - List all quizzes
router.get('/', async (req: Request, res: Response) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: {
        _count: {
          select: { questions: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(quizzes);
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ error: 'Failed to fetch quizzes' });
  }
});

// POST /quizzes - Create a quiz
router.post('/',
  body('title').notEmpty().withMessage('Title is required'),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, description } = req.body;
      const quiz = await prisma.quiz.create({
        data: { title, description }
      });
      res.status(201).json(quiz);
    } catch (error) {
      console.error('Error creating quiz:', error);
      res.status(500).json({ error: 'Failed to create quiz' });
    }
  }
);

// GET /quizzes/:id - Get quiz with questions
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const quiz = await prisma.quiz.findUnique({
      where: { id: parseInt(id) },
      include: {
        questions: {
          include: {
            options: {
              orderBy: { orderIndex: 'asc' }
            }
          },
          orderBy: { orderIndex: 'asc' }
        }
      }
    });

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
});

// PUT /quizzes/:id - Update quiz
router.put('/:id',
  body('title').notEmpty().withMessage('Title is required'),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const { title, description } = req.body;
      const quiz = await prisma.quiz.update({
        where: { id: parseInt(id) },
        data: { title, description }
      });
      res.json(quiz);
    } catch (error) {
      console.error('Error updating quiz:', error);
      res.status(500).json({ error: 'Failed to update quiz' });
    }
  }
);

// DELETE /quizzes/:id - Delete quiz
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.quiz.delete({
      where: { id: parseInt(id) }
    });
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting quiz:', error);
    res.status(500).json({ error: 'Failed to delete quiz' });
  }
});

// POST /quizzes/:id/questions - Add question to quiz
router.post('/:id/questions',
  body('questionText').notEmpty().withMessage('Question text is required'),
  body('questionType').isIn(['boolean', 'input', 'checkbox']).withMessage('Invalid question type'),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const { questionText, questionType, correctAnswer, options } = req.body;

      // Get next order index
      const lastQuestion = await prisma.question.findFirst({
        where: { quizId: parseInt(id) },
        orderBy: { orderIndex: 'desc' }
      });
      const orderIndex = (lastQuestion?.orderIndex ?? -1) + 1;

      const question = await prisma.question.create({
        data: {
          quizId: parseInt(id),
          questionText,
          questionType,
          correctAnswer,
          orderIndex,
          options: options ? {
            create: options.map((opt: { optionText: string; isCorrect: boolean }, idx: number) => ({
              optionText: opt.optionText,
              isCorrect: opt.isCorrect,
              orderIndex: idx
            }))
          } : undefined
        },
        include: {
          options: true
        }
      });

      res.status(201).json(question);
    } catch (error) {
      console.error('Error creating question:', error);
      res.status(500).json({ error: 'Failed to create question' });
    }
  }
);

export default router;
