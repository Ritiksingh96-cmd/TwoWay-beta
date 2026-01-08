
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🔍 Starting Backend Verification...')

    // 1. Check Database Connection
    try {
        console.log('1️⃣  Testing Database Connection...')
        await prisma.$connect()
        console.log('✅ Connected to database successfully.')

        // 2. Check Read/Write
        const userCount = await prisma.user.count()
        console.log(`✅ Database read successful. Current Read user count: ${userCount}`)

    } catch (e) {
        console.error('❌ Database verification failed:', e)
        process.exit(1)
    }

    // 3. Check Environment Variables
    console.log('2️⃣  Checking Environment Variables...')
    const requiredVars = ['DATABASE_URL', 'AUTH_SECRET']
    const missingVars = requiredVars.filter(v => !process.env[v])

    if (missingVars.length > 0) {
        console.error(`❌ Missing required environment variables: ${missingVars.join(', ')}`)
        process.exit(1)
    } else {
        console.log('✅ Critical environment variables present.')
    }

    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
        console.warn('⚠️  Google Auth keys are missing. Login will not work until GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set.')
    }

    if (!process.env.OPENAI_API_KEY) {
        console.warn('⚠️  OPENAI_API_KEY is missing. AI Trip Planner will run in Mock Mode.')
    }

    console.log('🎉 Backend Verification Complete!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
