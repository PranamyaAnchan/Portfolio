import Link from 'next/link'

export const metadata = {
  title: 'Blockchain Voting System — K Pranamya Anchan',
}

export default function VotingProject() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      {/* Hero */}
      <div className="px-6 md:px-16 pt-28 pb-8 max-w-4xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors mb-12">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="font-mono text-xs text-[#6b3ef0] bg-[#ede9ff] px-3 py-1 rounded-full tracking-widest uppercase">Completed · Full Stack</span>
        </div>

        <h1 className="font-display text-6xl md:text-7xl font-light text-[#1a1a2e] leading-[0.9] mb-5">
          Blockchain<br />
          <span className="italic text-[#7c5cfa]">Voting System</span>
        </h1>
        <p className="font-display italic text-2xl md:text-3xl text-[#1a1a2e]/40 mb-10 leading-snug max-w-2xl">
          "What if voting could be both secure and truly trustworthy — without relying on manual verification?"
        </p>
      </div>

      {/* Meta strip */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#ede9ff]">
        {[
          { label: 'Stack',    value: 'React, Python, SQLite'      },
          { label: 'Type',     value: 'Desktop Website'    },
          { label: 'Status',    value: 'Completed'          },
        ].map((m) => (
          <div key={m.label}>
            <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-1">{m.label}</p>
            <p className="font-body text-sm text-[#1a1a2e]/80">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 md:px-16 py-20 space-y-16">

        {/* Overview */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">Overview</p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed mb-5">
            This project explores a blockchain-based e-voting system integrated with facial recognition to address critical challenges in traditional voting: identity fraud, duplicate votes, and a lack of transparency. The system is designed with a clear, secure flow — users register and capture their facial data, which is then verified during login before any vote is cast.
          </p>
          <p className="font-body text-base text-[#1a1a2e]/65 leading-relaxed">
            Once a vote is submitted, it is recorded on the blockchain — ensuring immutability and preventing tampering or duplication. By combining biometric verification with decentralised technology, the platform strengthens both voter identity validation and data integrity in a single, cohesive system.
          </p>
        </section>

        {/* How it works */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-6">How It Works</p>
          <div className="relative">
            {/* Vertical connector */}
            <div className="absolute left-4 top-6 bottom-6 w-px bg-[#ede9ff]" />
            <div className="space-y-4">
              {[
                { step: '01', title: 'Register',       desc: 'User registers and facial data is captured and stored securely.' },
                { step: '02', title: 'Biometric Login', desc: 'OpenCV and face_recognition verify the user\'s identity before access is granted.' },
                { step: '03', title: 'Cast Vote',       desc: 'Authenticated user casts a single vote through the React frontend.' },
                { step: '04', title: 'Blockchain Record', desc: 'The vote is recorded immutably on the blockchain via Ganache and Hardhat — transparent, tamper-proof.' },
              ].map((s) => (
                <div key={s.step} className="relative pl-12 bg-white border border-[#ede9ff] rounded-2xl p-6">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#ede9ff] border-2 border-[#fafaf8] flex items-center justify-center">
                    <span className="font-mono text-xs text-[#7c5cfa]">{s.step}</span>
                  </div>
                  <p className="font-body text-sm font-medium text-[#1a1a2e] mb-1">{s.title}</p>
                  <p className="font-body text-sm text-[#1a1a2e]/60 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* My Contribution */}
        <section>
          <p className="font-mono text-xs text-[#7c5cfa] tracking-[0.2em] uppercase mb-5">My Contributions</p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '◈', title: 'React Frontend',       desc: 'Built the voter interface and admin dashboard — clean, accessible, and role-appropriate for different user types.' },
              { icon: '◇', title: 'Data Handling',         desc: 'Worked with SQLite for voter session management and data storage, ensuring no duplicate entries could pass through.' },
              { icon: '◈', title: 'Team Collaboration',    desc: 'Worked across a cross-functional team on end-to-end feature delivery, coordinating between frontend and backend concerns.' },
            ].map((d) => (
              <div key={d.title} className="bg-white border border-[#ede9ff] rounded-2xl p-6">
                <span className="text-[#7c5cfa] text-xl mb-3 block">{d.icon}</span>
                <p className="font-body text-sm font-medium text-[#1a1a2e] mb-2">{d.title}</p>
                <p className="font-body text-xs text-[#1a1a2e]/55 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section>
          <p className="font-mono text-xs text-[#1a1a2e]/30 tracking-widest uppercase mb-4">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {['React.js', 'Python', 'OpenCV', 'face_recognition', 'SQLite', 'Blockchain', 'Ganache'].map((t) => (
              <span key={t} className="font-mono text-xs px-3 py-1.5 border border-[#ede9ff] rounded-full text-[#6b3ef0] bg-white">{t}</span>
            ))}
          </div>
        </section>

        <div className="pt-4 border-t border-[#ede9ff]">
          <Link href="/#projects" className="inline-flex items-center gap-2 font-body text-sm text-[#1a1a2e]/40 hover:text-[#7c5cfa] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back to Projects
          </Link>
        </div>
      </div>
    </main>
  )
}
