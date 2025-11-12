"use client"

import { useMemo, useState } from 'react'
import { generatePreviewCardGradient, PLATFORMS } from '@/lib/platforms'
import { GenerationInput, GenerationResponse } from '@/lib/types'

export default function Page() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<GenerationResponse | null>(null)
  const [platforms, setPlatforms] = useState<string[]>(['instagram', 'tiktok', 'x'])

  const [input, setInput] = useState<GenerationInput>({
    destination: '',
    audience: 'affluent-couples',
    vibe: 'elegant',
    length: 'medium',
    season: 'any',
    propertyType: 'resort',
    highlights: ['oceanfront', 'michelin-dining', 'private-pool'],
    includeHashtags: true,
    includeEmojis: true,
    includeCTA: true,
    offer: ''
  })

  const selectedPlatforms = useMemo(() => platforms, [platforms])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, platforms: selectedPlatforms })
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      const data = (await res.json()) as GenerationResponse
      setResult(data)
    } catch (err: any) {
      setError(err?.message ?? 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function togglePlatform(key: string) {
    setPlatforms(prev => prev.includes(key) ? prev.filter(p => p !== key) : [...prev, key])
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col items-center gap-4 text-center">
        <div className="badge">Agent</div>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
          LuxeSocial Agent
        </h1>
        <p className="max-w-2xl text-white/70">
          Generate polished, on-brand luxury travel content tailored to each social platform.
        </p>
      </header>

      <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-6">
        <div className="card p-5 lg:col-span-2 space-y-4">
          <div>
            <label className="label">Destination / Property</label>
            <input className="input" placeholder="e.g., Aman Tokyo, Maldives overwater villa, Lake Como escape" value={input.destination} onChange={e => setInput({ ...input, destination: e.target.value })} required />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Audience</label>
              <select className="select" value={input.audience} onChange={e => setInput({ ...input, audience: e.target.value as any })}>
                <option value="affluent-couples">Affluent couples</option>
                <option value="families">Luxury families</option>
                <option value="solo">Solo luxury explorers</option>
                <option value="business">Business & first-class travelers</option>
              </select>
            </div>
            <div>
              <label className="label">Tone</label>
              <select className="select" value={input.vibe} onChange={e => setInput({ ...input, vibe: e.target.value as any })}>
                <option value="elegant">Elegant</option>
                <option value="sensory">Sensory</option>
                <option value="minimal">Minimal & refined</option>
                <option value="editorial">Editorial</option>
              </select>
            </div>
            <div>
              <label className="label">Length</label>
              <select className="select" value={input.length} onChange={e => setInput({ ...input, length: e.target.value as any })}>
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
              </select>
            </div>
            <div>
              <label className="label">Season</label>
              <select className="select" value={input.season} onChange={e => setInput({ ...input, season: e.target.value as any })}>
                <option value="any">Any</option>
                <option value="spring">Spring</option>
                <option value="summer">Summer</option>
                <option value="autumn">Autumn</option>
                <option value="winter">Winter</option>
              </select>
            </div>
            <div>
              <label className="label">Property Type</label>
              <select className="select" value={input.propertyType} onChange={e => setInput({ ...input, propertyType: e.target.value as any })}>
                <option value="resort">Resort</option>
                <option value="hotel">Hotel</option>
                <option value="villa">Private villa</option>
                <option value="yacht">Yacht</option>
                <option value="island">Private island</option>
              </select>
            </div>
            <div>
              <label className="label">Highlights</label>
              <div className="grid grid-cols-2 gap-2">
                {['oceanfront','overwater','michelin-dining','spa','private-pool','butler','helicopter','jet-transfer','on-sen','desert','ski','golf'].map(h => (
                  <label key={h} className="inline-flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={input.highlights.includes(h as any)} onChange={() => {
                      setInput(prev => ({
                        ...prev,
                        highlights: prev.highlights.includes(h as any)
                          ? prev.highlights.filter(x => x !== h)
                          : [...prev.highlights, h as any]
                      }))
                    }} />
                    <span className="text-white/80">{h.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={input.includeHashtags} onChange={e => setInput({ ...input, includeHashtags: e.target.checked })} /> Hashtags</label>
            <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={input.includeEmojis} onChange={e => setInput({ ...input, includeEmojis: e.target.checked })} /> Emojis</label>
            <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={input.includeCTA} onChange={e => setInput({ ...input, includeCTA: e.target.checked })} /> CTA</label>
          </div>

          <div>
            <label className="label">Offer / Hook (optional)</label>
            <input className="input" placeholder="Complimentary upgrade, 4th night free, private transfer?" value={input.offer} onChange={e => setInput({ ...input, offer: e.target.value })} />
          </div>
        </div>

        <div className="card p-5 space-y-4">
          <div>
            <label className="label">Platforms</label>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map(p => (
                <button type="button" key={p.key} onClick={() => togglePlatform(p.key)} className={`btn ${platforms.includes(p.key) ? 'btn-primary' : 'btn-secondary'} justify-start`}>
                  <span>{p.icon}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Generating?' : 'Generate Content'}
          </button>
          {error && <div className="text-red-300 text-sm">{error}</div>}
          <div className="text-xs text-white/60">
            Tip: select 2?5 highlights and 2?4 platforms for best results.
          </div>
        </div>
      </form>

      {result && (
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(result.posts).map(([key, post]) => (
            <article key={key} className="card overflow-hidden">
              <div className="p-5 border-b border-white/10" style={{ background: generatePreviewCardGradient(key) }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">
                    {PLATFORMS.find(p => p.key === key)?.icon}
                  </span>
                  <h3 className="text-lg font-semibold">{PLATFORMS.find(p => p.key === key)?.label}</h3>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="whitespace-pre-wrap text-white/90 leading-relaxed text-sm">
                  {post.caption}
                </div>
                {post.hashtags && post.hashtags.length > 0 && (
                  <div className="text-white/70 text-sm">
                    {post.hashtags.map(h => `#${h}`).join(' ')}
                  </div>
                )}
                {post.ideas && post.ideas.length > 0 && (
                  <div className="space-y-2">
                    <div className="label">Creative ideas</div>
                    <ul className="list-disc list-inside text-white/80 text-sm">
                      {post.ideas.map((i, idx) => (<li key={idx}>{i}</li>))}
                    </ul>
                  </div>
                )}
                <div className="flex gap-2">
                  <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(post.caption + (post.hashtags?.length ? '\n\n' + post.hashtags.map(h => `#${h}`).join(' ') : ''))}>Copy</button>
                  <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(JSON.stringify(post, null, 2))}>Copy JSON</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
