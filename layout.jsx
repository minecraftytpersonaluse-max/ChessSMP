export default function ChessSMPWebsite() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(120,120,255,0.18),transparent_40%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_40%)]" />

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-black tracking-widest">CHESS SMP</h1>
          <p className="text-xs text-white/50 tracking-[0.3em]">PRIVATE SMP</p>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#about">About</a>
          <a href="#twists">Updates</a>
          <a href="#apply">Apply</a>
          <a href="#rules">Rules</a>
        </div>
      </nav>

      <section className="relative z-10 px-8 py-24 md:py-36 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/70">Applications Open</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-none">
              EVERY MOVE
              <br />
              CHANGES THE
              <br />
              GAME.
            </h2>

            <p className="mt-8 text-lg text-white/70 max-w-xl">
              Chess SMP is a private Minecraft SMP with a fully custom plugin and hidden weekly mechanics.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-white/50 text-sm">Current Season</p>
                <h3 className="text-3xl font-black">SEASON 2</h3>
              </div>

              <div className="text-right">
                <p className="text-white/50 text-sm">Players</p>
                <h3 className="text-3xl font-black">10+</h3>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
              <p className="text-white/40 text-sm mb-1">Current Update</p>
              <h4 className="text-xl font-bold">???</h4>
              <p className="text-white/60 mt-2 text-sm">
                The mechanic is currently classified.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
