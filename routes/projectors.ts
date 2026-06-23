import { Router } from 'express';
import * as projectorController from '../controllers/projectorController';
import { validateCreateProjector, validateUpdateProjector } from '../validators/projector';
import { validateIdParam } from '../validators/id';

const router = Router();

router.get('/', projectorController.getAll);
router.post('/', validateCreateProjector, projectorController.create);
router.get('/:id', validateIdParam, projectorController.getById);
router.put('/:id', validateIdParam, validateUpdateProjector, projectorController.update);
router.delete('/:id', validateIdParam, projectorController.remove);

export default router;
