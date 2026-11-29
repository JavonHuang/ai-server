import { prisma } from '@/utils/prisma'

// ================ UserCertificate ================

/**
 * 查询用户的所有证书
 */
export const findUserCertificatesByUserId = async (userId: string) => {
  return prisma.userCertificate.findMany({
    where: { userId, status: 1 },
    orderBy: { createdTime: 'desc' }
  })
}

/**
 * 查询用户证书（分页）
 */
export const findUserCertificatePage = async (data: { userId?: string; certificateType?: string; status?: number }, startIndex: number, pageSize: number) => {
  const where: any = {}
  if (data.userId) where.userId = data.userId
  if (data.certificateType) where.certificateType = data.certificateType
  if (data.status !== undefined) where.status = data.status

  const total = await prisma.userCertificate.count({ where })
  const list = await prisma.userCertificate.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: { createdTime: 'desc' }
  })

  return { total, list }
}

/**
 * 创建证书
 */
export const createUserCertificate = async (data: {
  userId: string
  certificateName: string
  certificateType: string
  issuingAuthority: string
  issueTime: bigint | number
  expiryTime?: bigint | number | null
  certificateNo: string
  verifyUrl?: string | null
  attachmentUrl?: string | null
}) => {
  const now = BigInt(Date.now())
  return (prisma.userCertificate as any).create({
    data: {
      userId: data.userId,
      certificateName: data.certificateName,
      certificateType: data.certificateType,
      issuingAuthority: data.issuingAuthority,
      issueTime: BigInt(data.issueTime),
      expiryTime: data.expiryTime ? BigInt(data.expiryTime) : null,
      certificateNo: data.certificateNo,
      verifyUrl: data.verifyUrl || null,
      attachmentUrl: data.attachmentUrl || null,
      status: 1,
      createdTime: now,
      updatedTime: now
    }
  })
}

/**
 * 更新证书
 */
export const updateUserCertificate = async (id: string, data: {
  certificateName?: string
  certificateType?: string
  issuingAuthority?: string
  issueTime?: bigint | number
  expiryTime?: bigint | number | null
  certificateNo?: string
  verifyUrl?: string | null
  attachmentUrl?: string | null
  status?: number
}) => {
  const updateData: any = {}
  if (data.certificateName !== undefined) updateData.certificateName = data.certificateName
  if (data.certificateType !== undefined) updateData.certificateType = data.certificateType
  if (data.issuingAuthority !== undefined) updateData.issuingAuthority = data.issuingAuthority
  if (data.issueTime !== undefined) updateData.issueTime = BigInt(data.issueTime)
  if (data.expiryTime !== undefined) updateData.expiryTime = data.expiryTime ? BigInt(data.expiryTime) : null
  if (data.certificateNo !== undefined) updateData.certificateNo = data.certificateNo
  if (data.verifyUrl !== undefined) updateData.verifyUrl = data.verifyUrl
  if (data.attachmentUrl !== undefined) updateData.attachmentUrl = data.attachmentUrl
  if (data.status !== undefined) updateData.status = data.status
  updateData.updatedTime = BigInt(Date.now())

  return prisma.userCertificate.update({ where: { id }, data: updateData })
}

/**
 * 删除证书
 */
export const deleteUserCertificate = async (id: string) => {
  return prisma.userCertificate.delete({ where: { id } })
}