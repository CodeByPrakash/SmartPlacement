import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      {/* Minimal Header */}
      <header style={{ padding: '1.5rem 2rem', borderBottom: '2px solid #000', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-color)', position: 'sticky', top: 0, zIndex: 10 }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 }}>SmartPlacement</h1>
        <Link href="/login" className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>
          Sign In / Register
        </Link>
      </header>

      {/* Hero Section */}
      <section style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.15) 2px, transparent 2px)',
        backgroundSize: '30px 30px'
      }}>
        <div style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>

          {/* Visual Decorative Blocks */}
          <div style={{ position: 'absolute', top: '-20px', left: '-20px', width: '100px', height: '100px', background: 'var(--secondary-color)', border: '2px solid #000', zIndex: 0 }}></div>
          <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '80px', height: '80px', background: 'var(--primary-light)', border: '2px solid #000', zIndex: 0 }}></div>

          <div className="glass-panel" style={{ padding: '4rem 2rem', background: 'var(--surface-color)', position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '4rem', textTransform: 'uppercase', lineHeight: '1.1', marginBottom: '1.5rem', fontWeight: 800 }}>
              Dominate Your <br /><span className="text-gradient">Placement Journey</span>
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', fontWeight: 500, maxWidth: '600px', margin: '0 auto 3rem auto' }}>
              A bold, transparent, and data-driven ecosystem bridging the gap between industry expectations and student readiness.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/login" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.2rem' }}>
                Launch Platform →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banners */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', borderTop: '2px solid #000', background: 'var(--surface-color)' }}>
        <div style={{ padding: '4rem 2rem', borderRight: '2px solid #000', borderBottom: '2px solid #000', transition: 'background 0.3s' }} className="feature-block">
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--primary-color)' }}>🧑‍🎓 Students</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', fontWeight: 500 }}>Identify skill gaps against live live metrics, sync your resumes for AI extraction, and auto-generate personalized coding roadmaps to conquer the interview phase.</p>
        </div>
        <div style={{ padding: '4rem 2rem', borderRight: '2px solid #000', borderBottom: '2px solid #000', background: 'var(--surface-color-light)' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--secondary-color)' }}>📊 Placement Cells</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', fontWeight: 500 }}>Maintain ultimate oversight. Manage the overarching college coding syllabus, verify uploaded student resumes with one click, and track dynamic cohort statistics.</p>
        </div>
        <div style={{ padding: '4rem 2rem', borderBottom: '2px solid #000' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', textTransform: 'uppercase', fontWeight: 800 }}>💼 Recruiters</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', fontWeight: 500 }}>Cut the noise. Dynamically query our active database to filter explicitly for students verified and trained in your company's highly specific tech stacks.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', background: '#000', color: '#fff', borderTop: '4px solid var(--primary-color)' }}>
        <p style={{ margin: 0, fontWeight: 'bold', letterSpacing: '2px' }}>S M A R T P L A C E M E N T © {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
