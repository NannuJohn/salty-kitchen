export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-orange-950/20 dark:via-neutral-900 dark:to-amber-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400 bg-clip-text text-transparent">
              Salty Kitchen
            </h1>
            <p className="text-xl sm:text-2xl text-neutral-700 dark:text-neutral-300 mb-8 leading-relaxed">
              Where flavor meets passion, and every dish tells a story
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
                Explore Recipes
              </button>
              <button className="px-8 py-4 bg-white dark:bg-neutral-800 border-2 border-orange-600 text-orange-600 dark:text-orange-400 rounded-lg font-semibold text-lg transition-all duration-200 hover:bg-orange-50 dark:hover:bg-neutral-700">
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-orange-200/30 dark:bg-orange-900/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-amber-200/30 dark:bg-amber-900/20 rounded-full blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-neutral-100">
            What Makes Us Special
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-8 rounded-2xl bg-orange-50 dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-12 h-12 bg-orange-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-neutral-100">Fresh Ingredients</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                We source only the freshest, highest-quality ingredients for every recipe
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-amber-50 dark:bg-neutral-800 border border-amber-100 dark:border-neutral-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-12 h-12 bg-amber-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-neutral-100">Expert Recipes</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Curated recipes from professional chefs with step-by-step guidance
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-orange-50 dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-12 h-12 bg-orange-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-neutral-100">Community Driven</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Join a passionate community of home cooks sharing their culinary adventures
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-700 dark:to-amber-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Cooking?
          </h2>
          <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
            Join thousands of home cooks who are already exploring the world of flavors
          </p>
          <button className="px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold text-lg transition-all duration-200 hover:bg-orange-50 shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-neutral-900 text-neutral-400">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg font-semibold text-white mb-2">Salty Kitchen</p>
            <p>© {new Date().getFullYear()} Salty Kitchen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
