
import React from 'react';

const testimonials = [
  {
    quote: "AI Widgets Studio has completely changed our internal tool development. What used to take weeks now takes hours. The AI generation is mind-blowingly accurate.",
    name: 'Sarah K.',
    title: 'Lead Frontend Developer, TechCorp',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    quote: "As a product manager, I can now prototype and even ship simple data widgets myself without pulling in engineering resources. It's a game-changer for our roadmap velocity.",
    name: 'Michael B.',
    title: 'Product Manager, Innovate Inc.',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e',
  },
  {
    quote: "The cross-platform export is seamless. We designed a dashboard once and deployed it to our web app, Electron desktop app, and React Native mobile app with minimal effort.",
    name: 'Jessica L.',
    title: 'CTO, Fusion Solutions',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Trusted by Teams at Leading Companies</h2>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-800 p-8 rounded-xl flex flex-col border border-gray-700">
              <p className="text-gray-300 flex-grow">"{testimonial.quote}"</p>
              <div className="mt-8 flex items-center">
                <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={testimonial.name} />
                <div className="ml-4">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
