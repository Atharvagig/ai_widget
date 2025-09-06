
import React from 'react';

const useCases = [
  { title: 'SaaS Dashboards', description: 'Real-time analytics for your business.', image: 'https://picsum.photos/500/300?random=5' },
  { title: 'Internal Tools', description: 'Custom UIs for your team\'s workflows.', image: 'https://picsum.photos/500/300?random=6' },
  { title: 'Customer Portals', description: 'Personalized experiences for your users.', image: 'https://picsum.photos/500/300?random=7' },
  { title: 'AI Chat Interfaces', description: 'Deploy conversational agents anywhere.', image: 'https://picsum.photos/500/300?random=8' },
  { title: 'Project Trackers', description: 'Visualize progress and manage tasks.', image: 'https://picsum.photos/500/300?random=9' },
  { title: 'Content Widgets', description: 'Embed dynamic content on any site.', image: 'https://picsum.photos/500/300?random=10' },
];

const UseCases: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Build Anything You Can Imagine</h2>
          <p className="mt-4 text-lg text-gray-400">
            From complex data visualizations to simple utility widgets, the possibilities are endless.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="group relative overflow-hidden rounded-xl border border-gray-800 hover:border-blue-500/50 transition-all">
              <img src={useCase.image} alt={useCase.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold text-white">{useCase.title}</h3>
                <p className="text-gray-300 mt-1">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
