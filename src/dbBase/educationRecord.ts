import { prisma } from '@/utils/prisma'

// ================ EducationRecord ================

/**
 * 查询用户的所有教育经历
 */
export const findEducationRecordsByUserId = async (userId: string) => {
  return prisma.educationRecord.findMany({
    where: { userId, status: 1 },
    orderBy: [{ isCurrent: 'desc' }, { startTime: 'desc' }]
  })
}

/**
 * 查询用户教育经历（分页）
 */
export const findEducationRecordPage = async (data: { userId?: string; status?: number }, startIndex: number, pageSize: number) => {
  const where: any = {}
  if (data.userId) where.userId = data.userId
  if (data.status !== undefined) where.status = data.status

  const total = await prisma.educationRecord.count({ where })
  const list = await prisma.educationRecord.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: { createdTime: 'desc' }
  })

  return { total, list }
}

/**
 * 创建教育经历
 */
export const createEducationRecord = async (data: {
  userId: string
  startTime: bigint | number
  endTime?: bigint | number | null
  schoolName: string
  educationLevel: string
  degree?: string | null
  major?: string | null
  isCurrent?: number
}) => {
  const now = BigInt(Date.now())
  return (prisma.educationRecord as any).create({
    data: {
      userId: data.userId,
      startTime: BigInt(data.startTime),
      endTime: data.endTime ? BigInt(data.endTime) : null,
      schoolName: data.schoolName,
      educationLevel: data.educationLevel,
      degree: data.degree || null,
      major: data.major || null,
      isCurrent: data.isCurrent ?? 0,
      status: 1,
      createdTime: now,
      updatedTime: now
    }
  })
}

/**
 * 更新教育经历
 */
export const updateEducationRecord = async (id: string, data: {
  startTime?: bigint | number
  endTime?: bigint | number | null
  schoolName?: string
  educationLevel?: string
  degree?: string | null
  major?: string | null
  isCurrent?: number
  status?: number
}) => {
  const updateData: any = {}
  if (data.startTime !== undefined) updateData.startTime = BigInt(data.startTime)
  if (data.endTime !== undefined) updateData.endTime = data.endTime ? BigInt(data.endTime) : null
  if (data.schoolName !== undefined) updateData.schoolName = data.schoolName
  if (data.educationLevel !== undefined) updateData.educationLevel = data.educationLevel
  if (data.degree !== undefined) updateData.degree = data.degree
  if (data.major !== undefined) updateData.major = data.major
  if (data.isCurrent !== undefined) updateData.isCurrent = data.isCurrent
  if (data.status !== undefined) updateData.status = data.status
  updateData.updatedTime = BigInt(Date.now())

  return prisma.educationRecord.update({ where: { id }, data: updateData })
}

/**
 * 删除教育经历
 */
export const deleteEducationRecord = async (id: string) => {
  return prisma.educationRecord.delete({ where: { id } })
}