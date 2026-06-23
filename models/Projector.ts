import pool from '../config/db';
import { ResultSetHeader } from 'mysql2';
import {
  Projector,
  CreateProjector,
  UpdateProjector,
} from '../types/shared';

const SELECT_BASE = `
  SELECT
    id,
    name,
    model,
    serial_number,
    status,
    bunker_id,
    ip_address,
    lamp_hours,
    created_at,
    updated_at
  FROM projectors
`;

export const findAll = async (): Promise<Projector[]> => {
  const [rows] = await pool.query(
    `${SELECT_BASE} ORDER BY name`
  );

  return rows as Projector[];
};

export const findById = async (
  id: number
): Promise<Projector | null> => {
  const [rows] = await pool.query(
    `${SELECT_BASE} WHERE id = ?`,
    [id]
  );

  const result = rows as Projector[];

  return result[0] ?? null;
};

export const create = async (
  data: CreateProjector
): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    `
      INSERT INTO projectors
      (
        name,
        model,
        serial_number,
        status,
        bunker_id,
        ip_address,
        lamp_hours
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      data.name,
      data.model ?? null,
      data.serial_number ?? null,
      'offline',
      data.bunker_id ?? null,
      data.ip_address ?? null,
      data.lamp_hours ?? 0,
    ]
  );

  return result.insertId;
};

export const update = async (
  id: number,
  fields: UpdateProjector
): Promise<boolean> => {
  const allowed: (keyof UpdateProjector)[] = [
    'name',
    'model',
    'serial_number',
    'status',
    'bunker_id',
    'ip_address',
    'lamp_hours',
  ];

  const entries = Object.entries(fields).filter(
    ([key]) =>
      allowed.includes(key as keyof UpdateProjector)
  );

  if (entries.length === 0) {
    return false;
  }

  const setClause = entries
    .map(([key]) => `${key} = ?`)
    .join(', ');

  const values = entries.map(([, value]) => value);

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE projectors SET ${setClause} WHERE id = ?`,
    [...values, id]
  );

  return result.affectedRows > 0;
};

export const remove = async (
  id: number
): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM projectors WHERE id = ?',
    [id]
  );

  return result.affectedRows > 0;
};
