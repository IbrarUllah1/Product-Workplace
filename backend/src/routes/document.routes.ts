import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { 
  uploadDocument, 
  getDocuments, 
  getDocumentById, 
  deleteDocument 
} from '../controllers/document.controller';

const router = Router();

router.use(authMiddleware);

router.post('/', uploadDocument);
router.get('/', getDocuments);
router.get('/:id', getDocumentById);
router.delete('/:id', deleteDocument);

export default router;
