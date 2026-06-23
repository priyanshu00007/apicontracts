import { Request, Response, NextFunction } from 'express';
import {
  CreateBunker,
  UpdateBunker,
} from '../types/shared';

const BUNKER_STATUSES = [
  'active',
  'inactive',
  'maintenance',
] as const;

const errors = (res: Response, msgs: string[]) => {
  return res.status(400).json({
    message: 'Validation error',
    errors: msgs,
  });
};

export const validateCreateBunker = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const msgs: string[] = [];
  const b = req.body || {};

  if (
    !b.name ||
    typeof b.name !== 'string' ||
    b.name.trim().length < 1 ||
    b.name.length > 255
  ) {
    msgs.push('name: Required, 1-255 characters');
  }

  if (b.location !== undefined && b.location !== null) {
    if (typeof b.location !== 'string') {
      msgs.push('location: Must be a string');
    } else if (b.location.length > 500) {
      msgs.push('location: Max 500 characters');
    }
  }

  if (b.capacity !== undefined) {
    if (!Number.isInteger(b.capacity) || b.capacity < 0) {
      msgs.push('capacity: Non-negative integer');
    }
  }

  if (
    b.status !== undefined &&
    !BUNKER_STATUSES.includes(b.status)
  ) {
    msgs.push(
      'status: Must be active, inactive, or maintenance'
    );
  }

  if (msgs.length > 0) {
    return errors(res, msgs);
  }

  req.body = {
    name: b.name.trim(),
    location: b.location ?? null,
    capacity: b.capacity ?? 0,
    status: b.status ?? 'active',
  } satisfies CreateBunker;

  next();
};

export const validateUpdateBunker = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return errors(res, ['No fields provided']);
  }

  const msgs: string[] = [];
  const b = req.body;

  if (b.name !== undefined) {
    if (
      typeof b.name !== 'string' ||
      b.name.trim().length < 1 ||
      b.name.length > 255
    ) {
      msgs.push('name: Must be 1-255 characters');
    } else {
      b.name = b.name.trim();
    }
  }

  if (b.location !== undefined && b.location !== null) {
    if (typeof b.location !== 'string') {
      msgs.push('location: Must be a string');
    } else if (b.location.length > 500) {
      msgs.push('location: Max 500 characters');
    }
  }

  if (b.capacity !== undefined) {
    if (!Number.isInteger(b.capacity) || b.capacity < 0) {
      msgs.push('capacity: Non-negative integer');
    }
  }

  if (
    b.status !== undefined &&
    !BUNKER_STATUSES.includes(b.status)
  ) {
    msgs.push(
      'status: Must be active, inactive, or maintenance'
    );
  }

  if (msgs.length > 0) {
    return errors(res, msgs);
  }

  const out: UpdateBunker = {};

  if (b.name !== undefined) out.name = b.name;
  if (b.location !== undefined) out.location = b.location;
  if (b.capacity !== undefined) out.capacity = b.capacity;
  if (b.status !== undefined) out.status = b.status;

  req.body = out;

  next();
};