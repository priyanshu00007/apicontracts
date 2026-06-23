import { Router } from 'express';
import * as bunkerController from '../controllers/bunkerController';
import { validateCreateBunker, validateUpdateBunker } from '../validators/bunker';
import { validateIdParam } from '../validators/id';

const router = Router();

router.get('/', bunkerController.getAll);
router.post('/', validateCreateBunker, bunkerController.create);
router.get('/:id', validateIdParam, bunkerController.getById);
router.put('/:id', validateIdParam, validateUpdateBunker, bunkerController.update);
router.delete('/:id', validateIdParam, bunkerController.remove);

export default router;
