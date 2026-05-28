import prisma from '../lib/prisma'
import type { AffiliateUncheckedCreateInput, AffiliateUncheckedUpdateInput } from '../generated/prisma/models/Affiliate'

export const getAll = async (userId: number) => {
  return await prisma.affiliate.findMany({ where: { userId } })
}

export const getById = async (id: number, userId: number) => {
  return await prisma.affiliate.findFirst({ where: { id, userId } })
}

export const create = async (data: AffiliateUncheckedCreateInput) => {
  return await prisma.affiliate.create({ data })
}

export const update = async (id: number, userId: number, data: Omit<AffiliateUncheckedCreateInput, 'userId'>) => {
  return await prisma.affiliate.update({ where: { id, userId }, data })
}

export const remove = async (id: number, userId: number) => {
  return await prisma.affiliate.delete({ where: { id, userId } })
}
