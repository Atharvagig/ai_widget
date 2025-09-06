
import React, { useState } from 'react';

const faqData = [
  {
    question: 'What is AI Widgets Studio?',
    answer: 'It\'s a comprehensive platform for building custom user interface widgets using either a visual drag-and-drop editor or by describing what you want in plain English. You can connect data, add actions, and export your widgets for web, desktop, and mobile.',
  },
  {
    question: 'How does the AI generation work?',
    answer: 'You provide a natural language prompt (e.g., "Create a user profile card with an avatar, name, and bio"). Our AI model interprets your request and generates the underlying JSON schema for the widget, which is then rendered on the canvas for you to refine.',
  },
  {
    question: 'What platforms can I export to?',
    answer: 'You can export your creations as standard web components (React), as a desktop application using Tauri, or as a mobile application using React Native (via Expo). This allows for true cross-platform deployment from a single design.',
  },
  {
    question: 'Can I connect my own data sources?',
    answer: 'Yes! We support a wide range of data sources including REST APIs, GraphQL endpoints, Google Sheets, and direct database connections (like PostgreSQL). Our Pro and Team plans offer more advanced connectors.',
  },
  {
    question: 'Is real-time collaboration supported?',
    answer: 'Absolutely. On our Team plan, you can invite colleagues to your canvases and build together in real-time, similar to tools like Figma. You can see each other\'s cursors and changes as they happen.',
  },
];

const FaqItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-700 py-6">
      <dt>
        <button onClick={onClick} className="w-full flex justify-between items-start text-left text-gray-300">
          <span className="text-lg font-medium text-white">{question}</span>
          <span className="ml-6 h-7 flex items-center">
            <svg className={`h-6 w-6 transform transition-transform ${isOpen ? '-rotate-180' : 'rotate-0'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </dt>
      {isOpen && (
        <dd className="mt-4 pr-12">
          <p className="text-base text-gray-400">{answer}</p>
        </dd>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-3xl font-extrabold text-white sm:text-4xl">Frequently Asked Questions</h2>
          <dl className="mt-12">
            {faqData.map((faq, index) => (
              <FaqItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => handleClick(index)}
              />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
