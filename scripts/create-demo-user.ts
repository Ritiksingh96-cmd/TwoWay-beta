
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const email = 'demo@twoway.com'
    const password = 'demo'
    const hashedPassword = await bcrypt.hash(password, 10)

    try {
        const user = await prisma.user.upsert({
            where: { email },
            update: { password: hashedPassword },
            create: {
                email,
                name: 'Demo User',
                password: hashedPassword,
                image: 'https://github.com/shadcn.png'
            },
        })
        console.log(`✅ Demo User Ready: ${user.email} / ${password}`)
    } catch (e) {
        console.error('❌ Failed to create demo user:', e)
    }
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
