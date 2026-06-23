import { Request, Response } from 'express';
import * as bunkerService from '../services/bunkerService';
import { asyncHandler } from '../middleware/asyncHandler';

export const getAll = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await bunkerService.getAll());
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const bunker = await bunkerService.getById(Number(req.params.id));
  if (!bunker) return res.status(404).json({ message: 'Bunker not found' });
  res.json(bunker);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const id = await bunkerService.create(req.body);
  res.status(201).json({ message: 'Bunker created', id });
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  if (!await bunkerService.update(Number(req.params.id), req.body)) {
    return res.status(404).json({ message: 'Bunker not found' });
  }
  res.json({ message: 'Bunker updated' });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  if (!await bunkerService.remove(Number(req.params.id))) {
    return res.status(404).json({ message: 'Bunker not found' });
  }
  res.json({ message: 'Bunker deleted' });
});