import { Request, Response, NextFunction } from 'express';

export const validateIdParam = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      message: 'Validation error',
      errors: ['id: Must be a positive integer'],
    });
  }

  req.params.id = String(id);

  next();
};