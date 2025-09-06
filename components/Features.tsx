
import React from 'react';
import { CanvasIcon, AIGenerateIcon, DataConnectIcon, ShareIcon, ExportIcon, MarketplaceIcon } from '../constants';

const features = [
  {
    icon: <CanvasIcon className="h-8 w-8 text-blue-400" />,
    name: 'Intuitive Canvas Editor',
    description: 'Drag, drop, and snap. A full-featured editor with layers, grouping, and a property inspector for pixel-perfect designs.',
  },
  {
    icon: <AIGenerateIcon className="h-8 w-8 text-blue-400" />,
    name: 'AI-Powered Generation',
    description: 'Describe your widget in plain English and watch our AI build it for you, from structure to style and data bindings.',
  },
  {
    icon: <DataConnectIcon className="h-8 w-8 text-blue-400" />,
    name: 'Versatile Data Connectors',
    description: 'Connect to REST, GraphQL, Google Sheets, or any database. Bind data to your widgets with ease.',
  },
  {
    icon: <ShareIcon className="h-8 w-8 text-blue-400" />,
    name: 'Real-time Collaboration',
    description: 'Invite your team and build together. See changes live and share your creations with a single link.',
  },
  {
    icon: <ExportIcon className="h-8 w-8 text-blue-400" />,
    name: 'Cross-Platform Export',
    description: 'Package your widgets for any platform. Export for Web, Desktop (Tauri), and Mobile (React Native).',
  },
  {
    icon: <MarketplaceIcon className="h-8 w-8 text-blue-400" />,
    name: 'Widget Marketplace',
    description: 'Publish your widgets as templates or discover pre-built solutions from the community to accelerate your workflow.',
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Everything You Need to Build</h2>
          <p className="mt-4 text-lg text-gray-400">
            A comprehensive toolset designed for rapid widget development and deployment.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 transition-all hover:bg-gray-800 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gray-700">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{feature.name}</h3>
              <p className="mt-2 text-base text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
