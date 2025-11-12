import { NextRequest } from 'next/server'
import { z } from 'zod'
import { generateAll } from '@/lib/generator'
import { GenerationInput } from '@/lib/types'

const schema = z.object({
  destination: z.string().min(2),
  audience: z.enum(['affluent-couples', 'families', 'solo', 'business']),
  vibe: z.enum(['elegant', 'sensory', 'minimal', 'editorial']),
  length: z.enum(['short', 'medium', 'long']),
  season: z.enum(['any', 'spring', 'summer', 'autumn', 'winter']),
  propertyType: z.enum(['resort', 'hotel', 'villa', 'yacht', 'island']),
  highlights: z.array(z.string()).default([]),
  includeHashtags: z.boolean().default(true),
  includeEmojis: z.boolean().default(true),
  includeCTA: z.boolean().default(true),
  offer: z.string().optional().default(''),
  platforms: z.array(z.string()).default(['instagram'])
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = schema.parse(body) as GenerationInput & { platforms: string[] }
    const posts = generateAll(parsed, parsed.platforms)

    return new Response(JSON.stringify({ posts }, null, 2), {
      headers: { 'Content-Type': 'application/json' },
      status: 200
    })
  } catch (err: any) {
    const message = err?.message ?? 'Invalid request'
    return new Response(JSON.stringify({ error: message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 400
    })
  }
}
