
import React from 'react';

const CheckIcon = () => (
  <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const tiers = [
  {
    name: 'Freemium',
    price: '$0',
    frequency: '/ month',
    description: 'For individuals and hobby projects.',
    features: [
      '3 Canvases',
      '10 Widgets per Canvas',
      '200 AI Calls/month',
      'Basic Data Connectors',
    ],
    cta: 'Start for Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    frequency: '/ month',
    description: 'For professionals and serious builders.',
    features: [
      'Unlimited Canvases',
      'Unlimited Widgets',
      '5,000 AI Calls/month',
      'Advanced Data Connectors',
      'Publish to Marketplace',
      'Cross-Platform Export',
    ],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Team',
    price: 'Contact Us',
    frequency: '',
    description: 'For organizations and collaborative teams.',
    features: [
      'Everything in Pro',
      'Multi-seat Accounts',
      'Org & Team Management',
      'Priority Support',
      'Custom Integrations',
      'Enhanced Security',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-lg text-gray-400">
            Choose the plan that's right for you. No hidden fees.
          </p>
        </div>
        <div className="mt-16 grid max-w-lg gap-8 mx-auto lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border ${tier.popular ? 'border-blue-500' : 'border-gray-700'} p-8 flex flex-col relative bg-gray-800/50`}
            >
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 bg-blue-500 text-white font-semibold py-1 px-4 rounded-full text-sm">Most Popular</div>
              )}
              <h3 className="text-2xl font-semibold text-white">{tier.name}</h3>
              <p className="mt-4 text-gray-400">{tier.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                <span className="text-base font-medium text-gray-400">{tier.frequency}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <div className="flex-shrink-0">
                      <CheckIcon />
                    </div>
                    <p className="ml-3 text-base text-gray-300">{feature}</p>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block w-full text-center mt-8 rounded-lg py-3 px-6 font-semibold text-lg transition-colors ${
                  tier.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
