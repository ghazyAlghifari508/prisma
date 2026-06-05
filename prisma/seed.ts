import { PrismaClient } from '@prisma/client'
import bcryptjs from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password: await bcryptjs.hash('Demo@123', 10),
      name: 'Demo User',
      role: 'director',
    },
  })

  console.log(`✓ Created demo user: ${demoUser.email}`)

  // Create a sample project
  const project = await prisma.project.create({
    data: {
      title: 'Welcome Project',
      description: 'This is a demo project to explore Prisma Collaboration Platform',
      status: 'planning',
      members: {
        create: {
          userId: demoUser.id,
          role: 'director',
        },
      },
    },
  })

  console.log(`✓ Created project: ${project.title}`)

  // Log activity
  await prisma.activity.create({
    data: {
      userId: demoUser.id,
      projectId: project.id,
      action: 'created_project',
      details: 'Initial project created',
    },
  })

  console.log('✅ Seeding completed!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
