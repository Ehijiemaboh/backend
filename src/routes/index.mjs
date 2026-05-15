import dotenv from 'dotenv';

dotenv.config();
import express from 'express';
import {Router} from 'express';
import adminPartsRouter from  './adminPartsRouter.mjs';
import jwt from 'jsonwebtoken';
export const router = Router();

router.use('/admin/parts', adminPartsRouter);

