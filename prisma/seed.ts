/// <reference types="node" />
import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  await prisma.affiliate.deleteMany()
  await prisma.user.deleteMany()

  const hash = await bcrypt.hash('123456', 10)

  const users = await Promise.all([
    prisma.user.create({ data: { email: 'alice@example.com', password: hash } }),
    prisma.user.create({ data: { email: 'bob@example.com', password: hash } }),
  ])

  const affiliates = [
    { nombre: 'Juan Pérez',      fechaNacimiento: new Date('1990-03-15'), userId: users[0].id },
    { nombre: 'María González',  fechaNacimiento: new Date('1985-07-22'), userId: users[0].id },
    { nombre: 'Carlos López',    fechaNacimiento: new Date('1992-11-08'), userId: users[0].id },
    { nombre: 'Ana Martínez',    fechaNacimiento: new Date('1988-01-30'), userId: users[1].id },
    { nombre: 'Pedro Ramírez',   fechaNacimiento: new Date('1995-06-14'), userId: users[1].id },
    { nombre: 'Lucía Torres',    fechaNacimiento: new Date('1993-09-03'), userId: users[0].id },
    { nombre: 'Diego Herrera',   fechaNacimiento: new Date('1987-04-19'), userId: users[1].id },
    { nombre: 'Sofía Vargas',    fechaNacimiento: new Date('1996-12-25'), userId: users[0].id },
  ]

  await prisma.affiliate.createMany({ data: affiliates })

  const count = await prisma.affiliate.count()
  console.log(`Inserted ${count} affiliates.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
