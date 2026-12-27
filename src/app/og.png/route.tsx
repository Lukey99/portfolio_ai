import { ImageResponse } from 'next/og';

// Link preview (LinkedIn, Slack, X…), rendered once at build time. A route
// named og.png rather than the opengraph-image convention: the static export
// writes that one without a file extension, so GitHub Pages wouldn't serve it
// as image/png.
export const dynamic = 'force-static';

export const OG_IMAGE = {
  width: 1200,
  height: 630,
  alt: 'Kévin Nguyen — Développeur front-end orienté produit',
};

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 96px',
        background: '#060609',
        backgroundImage:
          'radial-gradient(circle at 85% 15%, rgba(139,92,246,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(34,211,238,0.2), transparent 40%)',
        color: '#f5f5f7',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#a78bfa',
          marginBottom: 28,
        }}
      >
        DÉVELOPPEUR FRONT-END ORIENTÉ PRODUIT
      </div>
      <div style={{ display: 'flex', fontSize: 120, fontWeight: 800, letterSpacing: '-4px' }}>
        Kévin&nbsp;
        <span
          style={{
            backgroundImage: 'linear-gradient(135deg, #8b5cf6, #22d3ee)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Nguyen
        </span>
      </div>
      <div style={{ display: 'flex', fontSize: 34, color: '#a3a3a8', marginTop: 32 }}>
        React · Vue · TypeScript · Design systems
      </div>
    </div>,
    { width: OG_IMAGE.width, height: OG_IMAGE.height }
  );
}
