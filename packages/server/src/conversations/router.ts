import express from 'express';

import { conversationController } from './controller';

const conversationsRouter = express.Router();

conversationsRouter.post('/', conversationController.sendMessage);

export default conversationsRouter;
