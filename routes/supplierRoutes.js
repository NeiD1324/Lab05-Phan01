
import { Router } from 'express';
import { list, renderNew, create, renderEdit, update, remove } from '../controllers/supplierController.js';

const router = Router();

router.get('/', list);
router.get('/new', renderNew);
router.post('/', create);
router.get('/:id/edit', renderEdit);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
