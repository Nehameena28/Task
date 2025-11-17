import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-2">
        <div className="flex items-center">
          <img  src="/logo.png" alt="Kodanda Investments" className="h-16  pl-20"/>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-cyan-400 hover:text-white font-medium bg-gray-800 px-3 py-1 rounded">Home</a>
          <a href="#" className="text-gray-300 hover:text-white font-medium">About</a>
          <a href="#" className="text-gray-300 hover:text-white font-medium">Vision</a>
          <a href="#" className="text-gray-300 hover:text-white font-medium">Blog</a>
          <a href="#" className="text-gray-300 hover:text-white font-medium">Contact</a>
          <a href="#" className="text-gray-300 hover:text-white font-medium">Career</a>
          <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium ml-4">
            Book an expert call →
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 relative overflow-hidden" style={{background: 'linear-gradient(to top, #0a0a2e, #2563eb)'}}>
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400/20 transform -rotate-45 -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-400/15 transform rotate-45 translate-x-40 translate-y-40"></div>
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-cyan-400/10 transform rotate-12 translate-x-32"></div>
        <div className="relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-md mb-6 leading-tight">
              Why Investors Choose <br />
              <span className="text-white font-bold">Kodanda PMS?</span>
            </h1>
            <p className="text-lg mb-8 text-gray-200">
              We aim to <span className="font-semibold">maximize your returns with lower fees & tax</span>
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center space-x-3 text-xl">
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>Schedule an expert call</span>
            </button>
          </div>
          
          {/* Comparison Card */}
          <div className="relative">
            <div className="flex items-center justify-center gap-0">
              
              {/* Left Side - Features */}
              <div className="flex flex-col space-y-12 text-center pr-8 text-gray-300">
                <div className="text-sm font-medium leading-tight">
                  Tax<br />Advantage
                </div>
                <div className="text-sm font-medium leading-tight">
                  Flexible Fee<br />Plan
                </div>
                <div className="text-sm font-medium leading-tight">
                  External<br />Investments
                </div>
              </div>
              
              {/* Center Card - Kodanda */}
              <div className="relative mx-4">
                <div className="bg-gradient-to-br from-cyan-400/80 to-blue-500/60 rounded-2xl p-6 min-w-[180px] border border-cyan-300/30 shadow-xl">
                  <div className="text-center">
                    <div className="text-white font-bold text-sm mb-4 tracking-wide">KODANDA<br />INVESTMENTS</div>
                    <div className="border-b border-white/30 mb-4"></div>
                    <div className="space-y-8">
                      <div className="text-white font-semibold text-base">High*</div>
                      <div className="text-white text-xs leading-tight">
                        Fixed or Profit-<br />sharing fee
                      </div>
                      <div className="text-white text-xs leading-tight">
                        Trackable on<br />Kodanda App
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Side - Others */}
              <div className="flex flex-col items-center pl-8">
                <div className="text-gray-400 font-medium text-lg mb-12">Others</div>
                <div className="flex flex-col space-y-12 text-left text-gray-400">
                  <div className="text-sm">Low</div>
                  <div className="text-sm leading-tight">
                    Upto 2%<br />Fixed Fee
                  </div>
                  <div className="text-sm">Non Trackable</div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 relative overflow-hidden" style={{background: 'linear-gradient(to top, #0a0a2e, #2563eb)'}}>
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400/20 transform -rotate-45 -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-400/15 transform rotate-45 translate-x-40 translate-y-40"></div>
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-cyan-400/10 transform rotate-12 translate-x-32"></div>
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8">
              About <span className="text-cyan-400">Us</span>
            </h2>
            <p className="text-white mb-6 leading-relaxed text-lg">
              Kodanda Investments is a professional wealth and investment management firm committed to delivering consistent, long-term financial growth. Through the power of research, analytics, and technology, we manage diversified portfolios and investment strategies designed for stability and performance.
            </p>
            <p className="text-white mb-8 leading-relaxed text-lg">
              Our services include fund and portfolio management, financial modeling, market education, and strategy development, all executed with a disciplined, data-driven approach.
            </p>
            <button className=" font-semibold text-lg">More →</button>
          </div>
          {/* <div className="flex justify-center">
            <div className="w-96 h-96 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-full animate-pulse"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full"></div>
              <div className="absolute inset-8 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-cyan-400/40 to-blue-600/40 rounded-full border border-cyan-400/50 flex items-center justify-center">
                  <div className="w-32 h-32 bg-cyan-400/60 rounded-full border-2 border-cyan-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-cyan-300 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              <div className="absolute top-8 right-8 w-4 h-4 bg-cyan-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-12 left-12 w-3 h-3 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute top-1/3 left-8 w-2 h-2 bg-cyan-300 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
            </div>
          </div> */}

        <div className="flex justify-center">
          <img src="/about.png" className="mix-blend-screen opacity-80" alt="About Kodanda" />
        </div>
        </div>
      </section>
    </div>
  );
}

export default App;