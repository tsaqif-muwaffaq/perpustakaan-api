import { type Member, type CreateMemberDto, type UpdateMemberDto, type MemberFilterOptions } from '../types/index.js';

// In-memory database
let members: Member[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '081234567890',
    address: 'Jl. Merdeka No. 1',
    membershipDate: '2024-01-15',
    active: true,
    borrowedBooks: [],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '082345678901',
    address: 'Jl. Sudirman No. 45',
    membershipDate: '2024-02-20',
    active: true,
    borrowedBooks: [],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '083456789012',
    address: 'Jl. Thamrin No. 10',
    membershipDate: '2024-03-10',
    active: false,
    borrowedBooks: [1],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let currentId = 4;

export const memberModel = {
  getAllMembers: (): Member[] => [...members],

  getMemberById: (id: number): Member | null => {
    return members.find(member => member.id === id) ?? null;
  },

  createMember: (memberData: CreateMemberDto): Member => {
    const newMember: Member = {
      id: currentId++,
      name: memberData.name,
      email: memberData.email,
      phone: memberData.phone,
      address: memberData.address,
     membershipDate:
  (memberData.membershipDate ||
    new Date().toISOString().split('T')[0]) as string,

      active: true,
      borrowedBooks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    members.push(newMember);
    return newMember;
  },

  updateMember: (id: number, memberData: UpdateMemberDto): Member | null => {
    const index = members.findIndex(member => member.id === id);
    if (index === -1) return null;

    const existingMember = members[index];
    if (!existingMember) return null;

    const updatedMember: Member = {
      id,
      name: memberData.name ?? existingMember.name,
      email: memberData.email ?? existingMember.email,
      phone: memberData.phone ?? existingMember.phone,
      address: memberData.address ?? existingMember.address,
      membershipDate:
        memberData.membershipDate ?? existingMember.membershipDate, // FIX REQUIRED FIELD
      active: memberData.active ?? existingMember.active,
      borrowedBooks: memberData.borrowedBooks ?? existingMember.borrowedBooks,
      createdAt: existingMember.createdAt,
      updatedAt: new Date()
    };

    members[index] = updatedMember;
    return updatedMember;
  },

  deleteMember: (id: number): Member | null => {
    const index = members.findIndex(member => member.id === id);
    if (index === -1) return null;

    const deleted: Member | null = members[index] ?? null;
    members = members.filter(member => member.id !== id);
    return deleted;
  },

  searchMembers: (filters: MemberFilterOptions): Member[] => {
    let filteredMembers = [...members];

    if (filters.search) {
      const search = filters.search.toLowerCase();
      filteredMembers = filteredMembers.filter(member =>
        member.name.toLowerCase().includes(search) ||
        member.email.toLowerCase().includes(search) ||
        member.phone.includes(search)
      );
    }

    if (filters.active_only !== undefined) {
      filteredMembers = filteredMembers.filter(
        member => member.active === filters.active_only
      );
    }

    if (filters.sort_by) {
      const order = filters.sort_order === 'desc' ? -1 : 1;

      filteredMembers.sort((a, b) => {
        if (filters.sort_by === 'name') {
          return a.name.localeCompare(b.name) * order;
        } else if (filters.sort_by === 'membershipDate') {
          return (
            new Date(a.membershipDate).getTime() -
            new Date(b.membershipDate).getTime()
          ) * order;
        } else if (filters.sort_by === 'email') {
          return a.email.localeCompare(b.email) * order;
        }
        return 0;
      });
    }

    if (filters.page !== undefined && filters.limit !== undefined) {
      const start = (filters.page - 1) * filters.limit;
      const end = start + filters.limit;
      filteredMembers = filteredMembers.slice(start, end);
    }

    return filteredMembers;
  }
};
