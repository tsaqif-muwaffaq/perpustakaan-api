import { type Request, type Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import memberService from '../services/memberService.js';
import { type MemberFilterOptions, type CreateMemberDto, type UpdateMemberDto } from '../types/index.js';

export const memberController = {
  // Get all members
  getAllMembers: asyncHandler(async (req: Request, res: Response) => {
    const filters: MemberFilterOptions = {};
    
    // Set filters only if they exist
    if (req.query.search) filters.search = req.query.search as string;
    if (req.query.active_only !== undefined) filters.active_only = req.query.active_only === 'true';
    if (req.query.sort_by) filters.sort_by = req.query.sort_by as string;
    if (req.query.sort_order) filters.sort_order = req.query.sort_order as 'asc' | 'desc';
    if (req.query.page) filters.page = parseInt(req.query.page as string);
    if (req.query.limit) filters.limit = parseInt(req.query.limit as string);

    const result = memberService.getAllMembers(filters);
    res.status(result.statusCode || 200).json(result);
  }),

  // Get member by ID
  getMemberById: asyncHandler(async (req: Request, res: Response) => {
    const result = memberService.getMemberById(req.params.id!);
    res.status(result.statusCode || 200).json(result);
  }),

  // Create member
  createMember: asyncHandler(async (req: Request, res: Response) => {
    const memberData: CreateMemberDto = req.body;
    const result = memberService.createMember(memberData);
    res.status(result.statusCode || 201).json(result);
  }),

  // Update member
  updateMember: asyncHandler(async (req: Request, res: Response) => {
    const memberData: UpdateMemberDto = req.body;
    const result = memberService.updateMember(req.params.id!, memberData);
    res.status(result.statusCode || 200).json(result);
  }),

  // Delete member
  deleteMember: asyncHandler(async (req: Request, res: Response) => {
    const result = memberService.deleteMember(req.params.id!);
    res.status(result.statusCode || 200).json(result);
  })
};

export default memberController;