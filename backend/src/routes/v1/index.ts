import { Router } from 'express';
import externalRoutes from '@/routes/v1/externalRoutes';
import internalRoutes from '@/routes/v1/internalRoutes';

/**
 * @summary
 * Version 1 API router
 *
 * @description
 * Organizes routes into external (public) and internal (authenticated) endpoints.
 * Creates URL structure: /api/v1/external/... and /api/v1/internal/...
 */
const router = Router();

// External (public) routes - /api/v1/external/...
router.use('/external', externalRoutes);

// Internal (authenticated) routes - /api/v1/internal/...
router.use('/internal', internalRoutes);

export default router;
