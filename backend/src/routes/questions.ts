import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import prisma from '../lib/prisma';

const router = Router();

// PUT /questions/:id - Update question
router.put('/:id',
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

      // Delete existing options
      await prisma.questionOption.deleteMany({
        where: { questionId: parseInt(id) }
      });

      // Update question with new options
      const question = await prisma.question.update({
        where: { id: parseInt(id) },
        data: {
          questionText,
          questionType,
          correctAnswer,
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

      res.json(question);
    } catch (error) {
      console.error('Error updating question:', error);
      res.status(500).json({ error: 'Failed to update question' });
    }
  }
);

// DELETE /questions/:id - Delete question
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.question.delete({
      where: { id: parseInt(id) }
    });
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({ error: 'Failed to delete question' });
  }
});

export default router;
