import { Request, Response } from 'express';
import * as projectorService from '../services/projectorService';
import { asyncHandler } from '../middleware/asyncHandler';

export const getAll = asyncHandler(async (_req: Request, res: Response) => {
  res.json(await projectorService.getAll());
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const projector = await projectorService.getById(Number(req.params.id));
  if (!projector) return res.status(404).json({ message: 'Projector not found' });
  res.json(projector);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const id = await projectorService.create(req.body);
  res.status(201).json({ message: 'Projector created', id });
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  if (!await projectorService.update(Number(req.params.id), req.body)) {
    return res.status(404).json({ message: 'Projector not found' });
  }
  res.json({ message: 'Projector updated' });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  if (!await projectorService.remove(Number(req.params.id))) {
    return res.status(404).json({ message: 'Projector not found' });
  }
  res.json({ message: 'Projector deleted' });
});
