import { prisma } from '@/utils/prisma'

// ================ EmergencyContact ================

/**
 * 查询用户的所有紧急联系人
 */
export const findEmergencyContactsByUserId = async (userId: string) => {
  return prisma.emergencyContact.findMany({
    where: { userId, status: 1 },
    orderBy: { createdTime: 'desc' }
  })
}

/**
 * 查询用户紧急联系人（分页）
 */
export const findEmergencyContactPage = async (data: { userId?: string; status?: number }, startIndex: number, pageSize: number) => {
  const where: any = {}

  if (data.userId) where.userId = data.userId
  if (data.status !== undefined) where.status = data.status

  const total = await prisma.emergencyContact.count({ where })
  const list = await prisma.emergencyContact.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: { createdTime: 'desc' }
  })

  return { total, list }
}

/**
 * 创建紧急联系人
 */
export const createEmergencyContact = async (data: {
  userId: string
  relation: string
  name: string
  phone: string
  address?: string | null
}) => {
  const now = BigInt(Date.now())
  return prisma.emergencyContact.create({
    data: {
      userId: data.userId,
      relation: data.relation,
      name: data.name,
      phone: data.phone,
      address: data.address || null,
      status: 1,
      createdTime: now,
      updatedTime: now
    }
  })
}

/**
 * 更新紧急联系人
 */
export const updateEmergencyContact = async (id: string, data: {
  relation?: string
  name?: string
  phone?: string
  address?: string | null
  status?: number
}) => {
  const updateData: any = {}
  if (data.relation !== undefined) updateData.relation = data.relation
  if (data.name !== undefined) updateData.name = data.name
  if (data.phone !== undefined) updateData.phone = data.phone
  if (data.address !== undefined) updateData.address = data.address
  if (data.status !== undefined) updateData.status = data.status
  updateData.updatedTime = BigInt(Date.now())

  return prisma.emergencyContact.update({ where: { id }, data: updateData })
}

/**
 * 根据ID查询紧急联系人
 */
export const findEmergencyContactById = async (id: string) => {
  return prisma.emergencyContact.findUnique({ where: { id } })
}

/**
 * 删除紧急联系人
 */
export const deleteEmergencyContact = async (id: string) => {
  return prisma.emergencyContact.delete({ where: { id } })
}