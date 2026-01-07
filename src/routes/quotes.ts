import { Router } from 'express';
import {
  createQuote,
  getQuotes,
  getQuote,
  updateQuoteStatus,
  deleteQuote
} from '../controllers/quoteController';

const router = Router();

router.post('/', createQuote);
router.get('/', getQuotes);
router.get('/:id', getQuote);
router.patch('/:id', updateQuoteStatus);
router.delete('/:id', deleteQuote);

export default router;