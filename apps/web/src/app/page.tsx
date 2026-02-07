import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-cyber relative overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      {/* Content */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24">
        {/* Hero Section */}
        <div className="mx-auto max-w-5xl text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-background-secondary/50 px-4 py-2 backdrop-blur-sm glow-cyan">
            <div className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-sm font-medium text-neon-cyan">
              Script-Flow AI Platform
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent">
              Script-Flow AI
            </span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto max-w-2xl text-xl md:text-2xl text-foreground-muted leading-relaxed">
            The <span className="text-neon-purple font-semibold">High-Energy Script Editor</span> powered by{" "}
            <span className="text-neon-cyan font-semibold">Psychological AI Logic</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/editor" className="group relative px-8 py-4 bg-neon-cyan text-background font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 glow-cyan">
              <span className="relative z-10">Start Creating</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <button className="px-8 py-4 border-2 border-neon-magenta text-neon-magenta font-semibold rounded-lg hover:bg-neon-magenta hover:text-background transition-all hover:scale-105 glow-magenta">
              Explore Features
            </button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 pt-16 max-w-4xl mx-auto">
            {/* Card 1 */}
            <div className="group p-6 rounded-xl bg-background-secondary/50 backdrop-blur-sm border border-neon-cyan/20 hover:border-neon-cyan transition-all hover:scale-105 glow-cyan">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-neon-cyan/10 mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-neon-cyan mb-2">
                High-Energy Editor
              </h3>
              <p className="text-sm text-foreground-muted">
                Next.js 15 powered interface for lightning-fast script creation
              </p>
            </div>

            {/* Card 2 */}
            <div className="group p-6 rounded-xl bg-background-secondary/50 backdrop-blur-sm border border-neon-purple/20 hover:border-neon-purple transition-all hover:scale-105 glow-purple">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-neon-purple/10 mb-4">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="text-lg font-semibold text-neon-purple mb-2">
                Psychological AI
              </h3>
              <p className="text-sm text-foreground-muted">
                Python-powered engine with advanced psychological insights
              </p>
            </div>

            {/* Card 3 */}
            <div className="group p-6 rounded-xl bg-background-secondary/50 backdrop-blur-sm border border-neon-magenta/20 hover:border-neon-magenta transition-all hover:scale-105 glow-magenta">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-neon-magenta/10 mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-neon-magenta mb-2">
                Hook Library
              </h3>
              <p className="text-sm text-foreground-muted">
                Secret sauce templates for compelling narratives
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-background-tertiary py-8">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm text-foreground-muted">
            Built with Next.js 15 • Powered by AI • Crafted with{" "}
            <span className="text-neon-magenta">❤️</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

