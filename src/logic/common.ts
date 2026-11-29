/**
 * JSON.stringify 不支持 bigint，需要转为 number
 * 统一时间戳转 number 工具函数
 */
export function safeBigInt(v: bigint | number | null | undefined): number {
  return typeof v === 'bigint' ? Number(v) : (v as number)
}

/**
 * 格式化用户记录（移除密码，时间戳转 number，状态转字符串）
 */
export function formatUserRecord(user: any) {
  const { password, ...safeUser } = user
  return {
    ...safeUser,
    status: String(safeUser.status),
    createdTime: safeBigInt(safeUser.createdTime),
    updatedTime: safeBigInt(safeUser.updatedTime),
  }
}