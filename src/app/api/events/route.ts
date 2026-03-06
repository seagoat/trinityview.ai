import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const events = await prisma.historicalEvent.findMany({
      include: {
        phases: true,
        subEvents: {
          include: {
            phases: true
          }
        }
      }
    })
    return NextResponse.json(events)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
