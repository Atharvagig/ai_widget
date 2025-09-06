
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-gray-800 [mask-image:linear-gradient(to_bottom,white_5%,transparent_80%)]"></div>
       <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20">
            <div className="blur-[106px] h-56 bg-gradient-to-br from-blue-500 to-purple-500 "></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300"></div>
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 tracking-tight">
            Build Custom Widgets with AI
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            From natural language prompts to a powerful drag-and-drop canvas, AI Widgets Studio is the fastest way to build and deploy interactive widgets for web, desktop, and mobile.
          </p>
          <div className="mt-10 flex justify-center gap-x-6">
            <a
              href="#"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105"
            >
              Start Building for Free
            </a>
            <a
              href="#"
              className="bg-gray-700/50 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
            <div className="relative bg-gray-800/50 ring-1 ring-white/10 rounded-2xl shadow-2xl p-4 lg:p-6 backdrop-blur-sm">
                <div className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden">
                    <img src="https://picsum.photos/1200/600?random=1" alt="AI Widgets Studio Dashboard" className="absolute inset-0 w-full h-full object-cover"/>
                     <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 text-white">
                        <p className="font-mono text-sm bg-black/30 px-2 py-1 rounded">/ai/generate-widget</p>
                        <p className="font-mono text-sm mt-2 text-cyan-300">> "Create a sales dashboard with a line chart for MRR and a list of top customers."</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
