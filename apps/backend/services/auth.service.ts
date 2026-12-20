import {prisma}  from '@repo/db/client';
type userRole = "USER"|"ADMIN";

export const createUser = async (email: string, hashedPassword: string, name?: string , role?:userRole) => {
  try {
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashedPassword,
        name,
        role: role??"USER"
      },
      select: {
        id: true,
        email: true,
        name: true,
        googleId: true,
        totalPoints: true,
        currentQuestionIndex: true,
        updatedAt: true,
        role:true,
      }
    });
    return user;
    
  } catch (error: any) {
    if (error.code === 'P2002') {
      throw new Error('Email already exists');
    }
    throw error;
  }
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};