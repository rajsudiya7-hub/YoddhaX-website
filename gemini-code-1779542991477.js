export default function YoddhaXWebsite() {
  // अपने असली लोगो का लिंक नीचे दिए गए वेरिएबल में पेस्ट करें
  const logoUrl = "YOUR_LOGO_IMAGE_URL" || "https://via.placeholder.com/150";

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-green-500/20 bg-gradient-to-b from-black via-zinc-900 to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(0,255,150,0.3),transparent_40%)]" />

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            {/* Header with Brand Logo */}
            <div className="flex items-center gap-3 inline-block px-4 py-2 rounded-full border border-green-500/40 bg-green-500/10 text-green-400 text-sm mb-6 w-fit">
              <img 
                src={logoUrl} 
                alt="Yoddha X Logo" 
                className="w-6 h-6 rounded-full object-cover border border-green-400/50"
              />
              <span className="font-bold tracking-wide">Yoddha X • Global Alpha Trading</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              Trade Like A <span className="text-green-400">Warrior</span>
            </h1>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-xl">
              Advanced binary trading ecosystem with realtime charts, AI powered analytics,
              affiliate engine, and cyber warrior interface.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-8 py-4 rounded-2xl bg-green-500 text-black font-bold hover:scale-105 transition-all shadow-lg shadow-green-500/20">
                Start Demo
              </button>

              <button className="px-8 py-4 rounded-2xl border border-blue-500 text-blue-400 hover:bg-blue-500/10 transition-all">
                Join The Alpha
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h3 className="text-3xl font-bold text-green-400">0.1s</h3>
                <p className="text-zinc-500 text-sm mt-1">Execution Speed</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h3 className="text-3xl font-bold text-blue-400">60%</h3>
                <p className="text-zinc-500 text-sm mt-1">Affiliate Revenue</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h3 className="text-3xl font-bold text-green-400">24/7</h3>
                <p className="text-zinc-500 text-sm mt-1">OTC Markets</p>
              </div>
            </div>
          </div>

          {/* Right Side - Real Live Platform Component */}
          <div className="relative">
            <div className="absolute -inset-6 bg-green-500/20 blur-3xl rounded-full" />

            <div className="relative bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900">
                <div className="flex items-center gap-3">
                  <img src={logoUrl} alt="Yoddha X" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <h2 className="font-bold text-md leading-tight">Yoddha X Arena</h2>
                    <p className="text-zinc-500 text-xs">BTC/USD • Realtime</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-green-400 text-xl font-bold">+92%</p>
                  <p className="text-zinc-500 text-xs">Payout</p>
                </div>
              </div>

              {/* TradingView Live Technical Chart Embedded Container */}
              <div className="h-80 w-full bg-black relative">
                <iframe
                  title="Yoddha X Live Feed"
                  src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=BINANCE%3ABTCUSDT&interval=1&hidesidetoolbar=1&symboledit=0&saveimage=1&toolbarbg=f1f3f6&studies=%5B%5D&theme=dark&style=1&timezone=Exchange&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=yoddhax"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="grid grid-cols-2 gap-4 p-6 bg-zinc-950">
                <button className="py-4 rounded-2xl bg-green-500 text-black font-black text-xl hover:scale-105 transition-all shadow-md shadow-green-500/10">
                  UP
                </button>

                <button className="py-4 rounded-2xl bg-red-500 text-white font-black text-xl hover:scale-105 transition-all shadow-md shadow-red-500/10">
                  DOWN
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black">Core Platform Features</h2>
          <p className="text-zinc-500 mt-4 max-w-2xl mx-auto">
            Enterprise-level trading infrastructure with warrior inspired futuristic design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Realtime Charts',
              desc: 'TradingView lightweight charts with live WebSocket updates.',
              icon: '📊'
            },
            {
              title: 'Affiliate Engine',
              desc: 'Multi-tier commissions and live partner analytics.',
              icon: '💰'
            },
            {
              title: 'KYC Security',
              desc: 'OCR verification and withdrawal protection system.',
              icon: '🛡️'
            },
            {
              title: 'Instant Deposits',
              desc: 'UPI, USDT TRC20 and Neteller integration support.',
              icon: '⚡'
            }
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-green-500/40 transition-all"
            >
              <div className="text-5xl mb-5">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Affiliate Section */}
      <section className="bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-5">
              Affiliate System
            </div>

            <h2 className="text-5xl font-black leading-tight">
              Earn Like An <span className="text-blue-400">Alpha</span>
            </h2>

            <p className="text-zinc-500 mt-6 text-lg leading-relaxed">
              Powerful referral ecosystem with live commission tracking, QR sharing,
              leaderboard system, and automated payouts.
            </p>

            <div className="mt-8 space-y-4">
              {[
                '60% Revenue Share',
                'Realtime Referral Tracking',
                'Promo Banner Generator',
                'Team Analytics Dashboard'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold">Affiliate Dashboard</h3>
                <p className="text-zinc-500 text-sm">Realtime analytics</p>
              </div>

              <div className="px-4 py-2 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                Active
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <p className="text-zinc-500 text-sm">Total Referrals</p>
                <h4 className="text-3xl font-black mt-2">1,284</h4>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <p className="text-zinc-500 text-sm">Commission</p>
                <h4 className="text-3xl font-black mt-2 text-green-400">$18,420</h4>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
              <p className="text-zinc-500 text-sm mb-3">Referral Link</p>

              <div className="flex gap-3">
                <div className="flex-1 px-4 py-3 rounded-xl bg-black border border-zinc-700 text-zinc-400 overflow-hidden">
                  yoddhax.com/ref/alphaX
                </div>

                <button className="px-5 rounded-xl bg-blue-500 text-white font-bold">
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-10 text-center flex flex-col items-center gap-3">
        <img src={logoUrl} alt="Yoddha X Final" className="w-12 h-12 rounded-full object-cover" />
        <h3 className="text-2xl font-black">Yoddha X</h3>
        <p className="text-zinc-500 text-sm">
          Built For Warriors. Powered By Alpha.
        </p>
      </footer>
    </div>
  )
}