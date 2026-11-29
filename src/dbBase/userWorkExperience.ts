import { prisma } from '@/utils/prisma'

// ================ UserWorkExperience ================

/**
 * 查询用户的所有工作经历
 */
export const findUserWorkExperiencesByUserId = async (userId: string) => {
  return prisma.userWorkExperience.findMany({
    where: { userId, status: 1 },
    orderBy: [{ isCurrent: 'desc' }, { startTime: 'desc' }]
  })
}

/**
 * 查询用户工作经历（分页）
 */
export const findUserWorkExperiencePage = async (data: { userId?: string; status?: number }, startIndex: number, pageSize: number) => {
  const where: any = {}
  if (data.userId) where.userId = data.userId
  if (data.status !== undefined) where.status = data.status

  const total = await prisma.userWorkExperience.count({ where })
  const list = await prisma.userWorkExperience.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: { createdTime: 'desc' }
  })

  return { total, list }
}

/**
 * 创建工作经历
 */
export const createUserWorkExperience = async (data: {
  userId: string
  companyName: string
  position: string
  department?: string | null
  startTime: bigint | number
  endTime?: bigint | number | null
  isCurrent?: number
  responsibilities?: string | null
  address?: string | null
  contactName?: string | null
  contactPhone?: string | null
}) => {
  const now = BigInt(Date.now())
  return (prisma.userWorkExperience as any).create({
    data: {
      userId: data.userId,
      companyName: data.companyName,
      position: data.position,
      department: data.department || null,
      startTime: BigInt(data.startTime),
      endTime: data.endTime ? BigInt(data.endTime) : null,
      isCurrent: data.isCurrent ?? 0,
      responsibilities: data.responsibilities || null,
      address: data.address || null,
      contactName: data.contactName || null,
      contactPhone: data.contactPhone || null,
      status: 1,
      createdTime: now,
      updatedTime: now
    }
  })
}

/**
 * 更新工作经历
 */
export const updateUserWorkExperience = async (id: string, data: {
  companyName?: string
  position?: string
  department?: string | null
  startTime?: bigint | number
  endTime?: bigint | number | null
  isCurrent?: number
  responsibilities?: string | null
  address?: string | null
  contactName?: string | null
  contactPhone?: string | null
  status?: number
}) => {
  const updateData: any = {}
  if (data.companyName !== undefined) updateData.companyName = data.companyName
  if (data.position !== undefined) updateData.position = data.position
  if (data.department !== undefined) updateData.department = data.department
  if (data.startTime !== undefined) updateData.startTime = BigInt(data.startTime)
  if (data.endTime !== undefined) updateData.endTime = data.endTime ? BigInt(data.endTime) : null
  if (data.isCurrent !== undefined) updateData.isCurrent = data.isCurrent
  if (data.responsibilities !== undefined) updateData.responsibilities = data.responsibilities
  if (data.address !== undefined) updateData.address = data.address
  if (data.contactName !== undefined) updateData.contactName = data.contactName
  if (data.contactPhone !== undefined) updateData.contactPhone = data.contactPhone
  if (data.status !== undefined) updateData.status = data.status
  updateData.updatedTime = BigInt(Date.now())

  return prisma.userWorkExperience.update({ where: { id }, data: updateData })
}

/**
 * 删除工作经历
 */
export const deleteUserWorkExperience = async (id: string) => {
  return prisma.userWorkExperience.delete({ where: { id } })
}