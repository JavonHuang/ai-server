import { prisma } from '@/utils/prisma'
import type { UserAccountModel } from '@/generated/prisma/models/UserAccount'

// ================ UserAccount ================

/**
 * 根据账号和密码查询用户
 */
export const findUserByAccountAndPassword = async (userAccount: string, password: string) => {
  return prisma.userAccount.findFirst({
    where: { userAccount, password }
  })
}

/**
 * 查询用户列表（分页）
 */
export const findUserAccountPage = async (data: Partial<UserAccountModel>, startIndex: number, pageSize: number) => {
  const where: any = {}

  if (data.userName) where.userName = { contains: data.userName }
  if (data.userAccount) where.userAccount = { contains: data.userAccount }
  if (data.email) where.email = { contains: data.email }
  if (data.phone) where.phone = { contains: data.phone }
  if (data.status !== undefined) where.status = data.status

  const total = await prisma.userAccount.count({ where })
  const list = await prisma.userAccount.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: { createdTime: 'desc' },
    include: {
      createdByUser: { select: { id: true, userName: true } },
      updatedByUser: { select: { id: true, userName: true } },
    }
  })

  return { total, list }
}

/**
 * 创建用户
 */
export const createUserAccount = async (data: Partial<UserAccountModel>) => {
  const now = BigInt(Date.now())
  return prisma.userAccount.create({
    data: {
      userName: data.userName || null,
      userAccount: data.userAccount || '',
      password: data.password || '',
      email: data.email || null,
      phone: data.phone || null,
      avatar: data.avatar || null,
      status: data.status ?? 1,
      createdTime: now,
      updatedTime: now
      // 注意：表结构中尚未添加 createdBy 和 updatedBy 字段，添加后需要补充
    }
  })
}

/**
 * 更新用户信息
 */
export const updateUserAccount = async (id: string, data: Partial<UserAccountModel>) => {
  const updateData: any = {}
  if (data.userName !== undefined) updateData.userName = data.userName
  if (data.userAccount !== undefined) updateData.userAccount = data.userAccount
  if (data.email !== undefined) updateData.email = data.email
  if (data.phone !== undefined) updateData.phone = data.phone
  if (data.avatar !== undefined) updateData.avatar = data.avatar
  if (data.status !== undefined) updateData.status = Number(data.status)
  updateData.updatedTime = BigInt(Date.now())

  return prisma.userAccount.update({ where: { id }, data: updateData })
}

/**
 * 根据ID查询用户
 */
export const findUserAccountById = async (id: string) => {
  return prisma.userAccount.findUnique({ where: { id } })
}