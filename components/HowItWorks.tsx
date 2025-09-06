
import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Describe or Design',
    description: 'Start with a natural language prompt to generate a widget instantly, or jump into our powerful canvas editor to build from scratch.',
    imageUrl: 'https://picsum.photos/600/400?random=2'
  },
  {
    number: '02',
    title: 'Connect & Configure',
    description: 'Bind your UI to any data source. Customize styles, actions, and behaviors using the intuitive inspector panel.',
    imageUrl: 'https://picsum.photos/600/400?random=3'
  },
  {
    number: '03',
    title: 'Publish & Deploy',
    description: 'Share with a link, embed in your app, or export a cross-platform package for web, desktop, and mobile with one click.',
    imageUrl: 'https://picsum.photos/600/400?random=4'
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">From Idea to Widget in Minutes</h2>
          <p className="mt-4 text-lg text-gray-400">
            Our streamlined workflow makes widget creation faster and more intuitive than ever.
          </p>
        </div>
        <div className="mt-20 space-y-24">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2">
                <div className="relative">
                   <div className={`absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-20 ${index % 2 !== 0 ? 'md:-rotate-2' : 'md:rotate-2'}`}></div>
                  <img src={step.imageUrl} alt={step.title} className="relative rounded-2xl shadow-lg w-full"/>
                </div>
              </div>
              <div className="md:w-1/2">
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-600 to-gray-800">{step.number}</span>
                <h3 className="text-3xl font-bold text-white mt-4">{step.title}</h3>
                <p className="mt-4 text-gray-400 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
