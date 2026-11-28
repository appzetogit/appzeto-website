import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// The card shown when a link to the site is shared (WhatsApp, LinkedIn, X, Facebook)
export const alt = 'Appzeto: websites, mobile apps and ready-to-launch platforms from Indore'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const font = await readFile(join(process.cwd(), 'node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff'))
  const chips = ['Websites', 'Mobile apps', 'AI', 'Food', 'Taxi']
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#06282A', color: '#fff', fontFamily: 'Baloo' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 132, borderRadius: 20, border: '6px solid #33A77A', background: '#FAFD0F', color: '#06A4A5', fontSize: 92, lineHeight: 1 }}>A</div>
        <div style={{ display: 'flex', fontSize: 104, color: '#06A4A5', lineHeight: 1 }}>ppzeto</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.05, color: '#fff' }}>Websites, mobile apps and</div>
        <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.05, color: '#FAFD0F' }}>ready-to-launch platforms</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 12 }}>{chips.map(c => <div key={c} style={{ display: 'flex', padding: '8px 20px', borderRadius: 99, border: '3px solid #06A4A5', fontSize: 26, color: '#DDF3EC' }}>{c}</div>)}</div>
        <div style={{ display: 'flex', fontSize: 30, color: '#DDF3EC', whiteSpace: 'nowrap' }}>Indore, India</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Baloo', data: font, style: 'normal', weight: 800 }] },
  )
}
