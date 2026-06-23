import pool from '../config/db';
import { ResultSetHeader } from 'mysql2';
import {
  Bunker,
  CreateBunker,
  UpdateBunker,
} from '../types/shared';

const SELECT_BASE = `
  SELECT
    id,
    name,
    location,
    capacity,
    status,
    created_at,
    updated_at
  FROM bunkers
`;

export const findAll = async (): Promise<Bunker[]> => {
  const [rows] = await pool.query(
    `${SELECT_BASE} ORDER BY name`
  );

  return rows as Bunker[];
};

export const findById = async (
  id: number
): Promise<Bunker | null> => {
  const [rows] = await pool.query(
    `${SELECT_BASE} WHERE id = ?`,
    [id]
  );

  const result = rows as Bunker[];

  return result[0] ?? null;
};

export const create = async (
  data: CreateBunker
): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    `
      INSERT INTO bunkers
      (name, location, capacity, status)
      VALUES (?, ?, ?, ?)
    `,
    [
      data.name,
      data.location ?? null,
      data.capacity ?? 0,
      data.status ?? 'active',
    ]
  );

  return result.insertId;
};

export const update = async (
  id: number,
  fields: UpdateBunker
): Promise<boolean> => {
  const allowed: (keyof UpdateBunker)[] = [
    'name',
    'location',
    'capacity',
    'status',
  ];

  const entries = Object.entries(fields).filter(
    ([key]) =>
      allowed.includes(key as keyof UpdateBunker)
  );

  if (entries.length === 0) {
    return false;
  }

  const setClause = entries
    .map(([key]) => `${key} = ?`)
    .join(', ');

  const values = entries.map(([, value]) => value);

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE bunkers SET ${setClause} WHERE id = ?`,
    [...values, id]
  );

  return result.affectedRows > 0;
};

export const remove = async (
  id: number
): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM bunkers WHERE id = ?',
    [id]
  );

  return result.affectedRows > 0;
};