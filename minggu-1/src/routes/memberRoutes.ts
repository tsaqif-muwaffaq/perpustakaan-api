import { Router } from 'express';
import { memberController } from '../controllers/memberController.js';
import { memberValidation } from '../validations/memberValidation.js';

const router = Router();

// GET /api/members - Get all members with filters
router.get('/', memberValidation.validateGetMembers, memberController.getAllMembers);

// GET /api/members/:id - Get member by ID
router.get('/:id', memberValidation.validateGetMember, memberController.getMemberById);

// POST /api/members - Create new member
router.post('/', memberValidation.validateCreateMember, memberController.createMember);

// PUT /api/members/:id - Update member
router.put('/:id', memberValidation.validateUpdateMember, memberController.updateMember);

// DELETE /api/members/:id - Delete member
router.delete('/:id', memberValidation.validateDeleteMember, memberController.deleteMember);

export default router;