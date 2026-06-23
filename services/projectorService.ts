import * as ProjectorModel from '../models/Projector';
import {
  Projector,
  CreateProjector,
  UpdateProjector,
} from '../types/shared';

export const getAll = async (): Promise<Projector[]> => {
  return ProjectorModel.findAll();
};

export const getById = async (
  id: number
): Promise<Projector | null> => {
  return ProjectorModel.findById(id);
};

export const create = async (
  data: CreateProjector
): Promise<number> => {
  return ProjectorModel.create(data);
};

export const update = async (
  id: number,
  fields: UpdateProjector
): Promise<boolean> => {
  return ProjectorModel.update(id, fields);
};

export const remove = async (
  id: number
): Promise<boolean> => {
  return ProjectorModel.remove(id);
};