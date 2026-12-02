import mongoose from 'mongoose';

import {
   findAllUsers,
  findUserById,
  findUserByEmail,
  findUserByMobileNumber,
  updateUserById,
  deactivateUserById,
} from '../repositories/user.repository';

import AppError from '../utils/AppError';


export const getAllUsers = async () => {
    return findAllUsers();
};

export const getUserById = async (id: string) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError('Invalid user ID', 400);
    }

    const user = await findUserById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    return user;
};

export const getUserByEmail = async (email: string) => {
    const user = await findUserByEmail(email);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    return user;
};

export const getUserByMobileNumber = async (mobileNumber: string) => {
    const user = await findUserByMobileNumber(mobileNumber);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    return user;
};

export const updateUser = async (
    id: string,
    updateData: {
        username?: string;
        email?: string;
        mobileNumber?: string;
        role?: 'Student' | 'Lecturer' | 'Admin';
    }
) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError('Invalid user ID', 400); 
    }

    const  user = await findUserById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }

    if (updateData.email && updateData.email !== user.email) {
        const existingUserByEmail = await findUserByEmail(updateData.email);
        if (existingUserByEmail) {
            throw new AppError('Email already in use', 400);
        }
    }

    if (updateData.mobileNumber && updateData.mobileNumber !== user.mobileNumber) {
        const existingUserByMobileNumber = await findUserByMobileNumber(updateData.mobileNumber);
        if (existingUserByMobileNumber) {
            throw new AppError('Mobile number already in use', 400);
        }
    }

    const updatedUser = await updateUserById(id, updateData);
    if (!updatedUser) {
        throw new AppError('Failed to update user', 500);
    }

    return updatedUser;
};

export const deactivateUser = async (id: string) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError('Invalid user ID', 400);
    }

    const user = await findUserById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }

    if (!user.isActive) {
        throw new AppError('User account is already inactive', 400);
    }

    const deactivatedUser = await deactivateUserById(id);
    if (!deactivatedUser) {
        throw new AppError('Failed to deactivate user', 500);
    }

    return deactivatedUser;
};