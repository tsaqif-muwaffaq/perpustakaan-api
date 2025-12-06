import { memberModel } from '../models/Member.js';
import { successResponse, errorResponse } from '../utils/responses.js';
import { type MemberFilterOptions, type CreateMemberDto, type UpdateMemberDto } from '../types/index.js';

export class MemberService {
  // Get all members with filters
  getAllMembers(filters: MemberFilterOptions) {
    const members = memberModel.searchMembers(filters);
    
    const meta = {
      total: members.length,
      filters,
      hasMore: filters.limit ? members.length >= filters.limit : false
    };
    
    return successResponse(
      'Daftar member berhasil diambil',
      members,
      meta
    );
  }

  // Get member by ID
  getMemberById(id: string) {
    const memberId = parseInt(id);
    if (isNaN(memberId)) {
      return errorResponse('ID member tidak valid', 400);
    }

    const member = memberModel.getMemberById(memberId);
    if (!member) {
      return errorResponse('Member tidak ditemukan', 404);
    }

    return successResponse('Member berhasil diambil', member);
  }

  // Create new member
  createMember(memberData: CreateMemberDto) {
    // Check if email already exists
    const existingMember = memberModel.getAllMembers().find(
      member => member.email.toLowerCase() === memberData.email.toLowerCase()
    );
    if (existingMember) {
      return errorResponse('Email sudah terdaftar', 400);
    }

    const newMember = memberModel.createMember(memberData);
    return successResponse('Member berhasil ditambahkan', newMember, undefined, 201);
  }

  // Update member
  updateMember(id: string, memberData: UpdateMemberDto) {
    const memberId = parseInt(id);
    if (isNaN(memberId)) {
      return errorResponse('ID member tidak valid', 400);
    }

    const updatedMember = memberModel.updateMember(memberId, memberData);
    if (!updatedMember) {
      return errorResponse('Member tidak ditemukan', 404);
    }

    return successResponse('Member berhasil diperbarui', updatedMember);
  }

  // Delete member
  deleteMember(id: string) {
    const memberId = parseInt(id);
    if (isNaN(memberId)) {
      return errorResponse('ID member tidak valid', 400);
    }

    const deletedMember = memberModel.deleteMember(memberId);
    if (!deletedMember) {
      return errorResponse('Member tidak ditemukan', 404);
    }

    return successResponse('Member berhasil dihapus', deletedMember);
  }
}

export default new MemberService();