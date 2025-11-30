// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="relative overflow-hidden hero-padding">
      {/* big soft gradient blob behind content */}
      <div
        className="blob -left-40 -top-40 w-[900px] h-[760px] rounded-full bg-gradient-to-br from-indigo-100 to-purple-100"
        aria-hidden="true"
      />

      {/* small decorative edge to right-bottom */}
      <div className="hero-edge" aria-hidden="true" />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* text column */}
          <div className="max-w-xl">
            <div className="kicker">New · We just released a new feature</div>

            <h1 className="mt-4 text-4xl md:text-5xl h1 leading-tight">
              Boost Your <span className="text-brand">Productivity</span>, <br /> Simplify Your Life
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              We’re here to simplify the intricacies of your life, providing a user-friendly platform that manages tasks effortlessly and enhances overall efficiency.
            </p>

            <div className="mt-8 flex gap-4">
              <a className="btn btn-primary" href="#pricing">Get Started</a>
              <a className="btn btn-ghost" href="#features">Preview Platform</a>
            </div>
          </div>

          {/* mockup card column */}
          <div className="flex justify-center lg:justify-end">
            <div className="card mockup w-full max-w-2xl">
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-700 font-semibold">AR</div>
                    <div>
                      <div className="font-medium">AR Shakir</div>
                      <div className="text-xs text-gray-400">Sr. Visual Designer</div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500">15% task completed</div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="h-32 bg-pink-50 rounded-lg" />
                  <div className="h-32 bg-indigo-50 rounded-lg" />
                  <div className="h-32 bg-emerald-50 rounded-lg" />
                </div>

                <div className="mt-4 text-sm text-gray-600">Monthly tasks • Active Tasks</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// src/components/Hero.jsx
