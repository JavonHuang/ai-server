import { prisma } from '@/utils/prisma'
import type { MenuModel } from '@/generated/prisma/models/Menu'

// ================ Menu ================

/**
 * 获取菜单树（仅启用且可见的菜单）
 */
export const findEnabledMenus = async () => {
  return prisma.menu.findMany({
    where: { status: 1, visible: 1 },
    orderBy: { sortOrder: 'asc' }
  })
}

/**
 * 获取完整菜单树（包含所有状态）
 */
export const findAllMenus = async () => {
  return prisma.menu.findMany({ orderBy: { sortOrder: 'asc' } })
}

/**
 * 查询菜单列表（分页）
 */
export const findMenuPage = async (data: Partial<MenuModel>, startIndex: number, pageSize: number) => {
  const where: any = {}

  if (data.name) where.name = { contains: data.name }
  if (data.parentId !== undefined) where.parentId = data.parentId
  if (data.status !== undefined) where.status = Number(data.status)
  if (data.visible !== undefined) where.visible = Number(data.visible)

  const total = await prisma.menu.count({ where })
  const list = await prisma.menu.findMany({
    where,
    skip: startIndex,
    take: pageSize,
    orderBy: [{ sortOrder: 'asc' }, { createdTime: 'desc' }]
  })

  return { total, list }
}

/**
 * 创建菜单
 */
export const createMenu = async (data: Partial<MenuModel>) => {
  const now = BigInt(Date.now())
  return prisma.menu.create({
    data: {
      parentId: data.parentId || null,
      name: data.name || '',
      icon: data.icon || null,
      path: data.path || '',
      sortOrder: data.sortOrder ?? 0,
      route: data.route || null,
      link: data.link || null,
      target: data.target || '_self',
      status: data.status ?? 1,
      visible: data.visible ?? 1,
      remark: data.remark || null,
      createdTime: now,
      updatedTime: now
    }
  })
}

/**
 * 更新菜单
 */
export const updateMenu = async (id: string, data: Partial<MenuModel>) => {
  const updateData: any = {}

  if (data.parentId !== undefined) updateData.parentId = data.parentId
  if (data.name !== undefined) updateData.name = data.name
  if (data.icon !== undefined) updateData.icon = data.icon
  if (data.path !== undefined) updateData.path = data.path
  if (data.sortOrder !== undefined) updateData.sortOrder = Number(data.sortOrder)
  if (data.route !== undefined) updateData.route = data.route
  if (data.link !== undefined) updateData.link = data.link
  if (data.target !== undefined) updateData.target = data.target
  if (data.status !== undefined) updateData.status = Number(data.status)
  if (data.visible !== undefined) updateData.visible = Number(data.visible)
  if (data.remark !== undefined) updateData.remark = data.remark
  updateData.updatedTime = BigInt(Date.now())

  return prisma.menu.update({ where: { id }, data: updateData })
}

/**
 * 根据ID查询菜单
 */
export const findMenuById = async (id: string) => {
  return prisma.menu.findUnique({ where: { id } })
}

/**
 * 删除菜单（同时删除所有子菜单）
 */
export const deleteMenuAndDescendants = async (id: string) => {
  const menu = await prisma.menu.findUnique({ where: { id } })
  if (!menu) return null

  await prisma.menu.deleteMany({
    where: { path: { startsWith: menu.path } }
  })

  return menu
}

/**
 * 查询某个路径下的所有子节点
 */
export const findDescendantsByPath = async (path: string, excludeId: string) => {
  return prisma.menu.findMany({
    where: { path: { startsWith: path }, id: { not: excludeId } }
  })
}