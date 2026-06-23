import * as BunkerModel from '../models/Bunker';
import {
  CreateBunker,
  UpdateBunker,
} from '../types/shared';

export const getAll = async () => {
  return BunkerModel.findAll();
};

export const getById = async (
  id: number
) => {
  return BunkerModel.findById(id);
};

export const create = async (
  data: CreateBunker
): Promise<number> => {
  return BunkerModel.create(data);
};

export const update = async (
  id: number,
  fields: UpdateBunker
): Promise<boolean> => {
  return BunkerModel.update(id, fields);
};

export const remove = async (
  id: number
): Promise<boolean> => {
  return BunkerModel.remove(id);
};