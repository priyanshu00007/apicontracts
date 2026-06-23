import { Request, Response, NextFunction } from 'express';
import { CreateProjector, UpdateProjector } from '../types/shared';

const PROJECTOR_STATUSES = ['online', 'offline', 'maintenance', 'error'] as const;

function errors(res: Response, msgs: string[]) {
  return res.status(400).json({ message: 'Validation error', errors: msgs });
}

export const validateCreateProjector = (req: Request, res: Response, next: NextFunction) => {
  const msgs: string[] = [];
  const b = req.body || {};

  if (!b.name || typeof b.name !== 'string' || b.name.trim().length < 1 || b.name.length > 255)
    msgs.push('name: Required, 1-255 characters');

  if (b.model !== undefined && b.model !== null) {
    if (typeof b.model !== 'string') msgs.push('model: Must be a string');
    else if (b.model.length > 255) msgs.push('model: Max 255 characters');
  }

  if (b.serial_number !== undefined && b.serial_number !== null) {
    if (typeof b.serial_number !== 'string') msgs.push('serial_number: Must be a string');
    else if (b.serial_number.length > 255) msgs.push('serial_number: Max 255 characters');
  }

  if (b.bunker_id !== undefined && b.bunker_id !== null) {
    if (!Number.isInteger(b.bunker_id) || b.bunker_id < 1) msgs.push('bunker_id: Must be a positive integer');
  }

  if (b.ip_address !== undefined && b.ip_address !== null) {
    if (typeof b.ip_address !== 'string') msgs.push('ip_address: Must be a string');
    else if (b.ip_address.length > 45) msgs.push('ip_address: Max 45 characters');
  }

  if (b.lamp_hours !== undefined) {
    if (!Number.isInteger(b.lamp_hours) || b.lamp_hours < 0) msgs.push('lamp_hours: Non-negative integer');
  }

  if (msgs.length) return errors(res, msgs);

  req.body = {
    name: b.name.trim(),
    model: b.model ?? null,
    serial_number: b.serial_number ?? null,
    bunker_id: b.bunker_id ?? null,
    ip_address: b.ip_address ?? null,
    lamp_hours: b.lamp_hours ?? 0,
  } satisfies CreateProjector;

  next();
};

export const validateUpdateProjector = (req: Request, res: Response, next: NextFunction) => {
  if (!req.body || Object.keys(req.body).length === 0)
    return errors(res, ['No fields provided']);

  const msgs: string[] = [];
  const b = req.body;

  if (b.name !== undefined) {
    if (typeof b.name !== 'string' || b.name.trim().length < 1 || b.name.length > 255)
      msgs.push('name: Must be 1-255 characters');
    else b.name = b.name.trim();
  }

  if (b.model !== undefined && b.model !== null) {
    if (typeof b.model !== 'string') msgs.push('model: Must be a string');
    else if (b.model.length > 255) msgs.push('model: Max 255 characters');
  }

  if (b.serial_number !== undefined && b.serial_number !== null) {
    if (typeof b.serial_number !== 'string') msgs.push('serial_number: Must be a string');
    else if (b.serial_number.length > 255) msgs.push('serial_number: Max 255 characters');
  }

  if (b.status !== undefined && !PROJECTOR_STATUSES.includes(b.status))
    msgs.push('status: Must be online, offline, maintenance, or error');

  if (b.bunker_id !== undefined && b.bunker_id !== null) {
    if (!Number.isInteger(b.bunker_id) || b.bunker_id < 1) msgs.push('bunker_id: Must be a positive integer');
  }

  if (b.ip_address !== undefined && b.ip_address !== null) {
    if (typeof b.ip_address !== 'string') msgs.push('ip_address: Must be a string');
    else if (b.ip_address.length > 45) msgs.push('ip_address: Max 45 characters');
  }

  if (b.lamp_hours !== undefined) {
    if (!Number.isInteger(b.lamp_hours) || b.lamp_hours < 0) msgs.push('lamp_hours: Non-negative integer');
  }

  if (msgs.length) return errors(res, msgs);

  const out: Record<string, any> = {};
  if (b.name !== undefined) out.name = b.name;
  if (b.model !== undefined) out.model = b.model;
  if (b.serial_number !== undefined) out.serial_number = b.serial_number;
  if (b.status !== undefined) out.status = b.status;
  if (b.bunker_id !== undefined) out.bunker_id = b.bunker_id;
  if (b.ip_address !== undefined) out.ip_address = b.ip_address;
  if (b.lamp_hours !== undefined) out.lamp_hours = b.lamp_hours;
  req.body = out satisfies UpdateProjector;

  next();
};
