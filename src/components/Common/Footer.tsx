import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="glass-effect border-t border-white/20 mt-16">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm text-gray-600">
              © 2025 Frankenstein AI - Build-A-Bot Workshop
            </p>
            <p className="text-xs text-gray-500 mt-1">
              An educational game for Years 7-10 teaching AI literacy
            </p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <button
              className="hover:text-primary transition-colors focus:outline-none focus:text-primary"
              onClick={() => window.open('/docs/teacher_guide.pdf', '_blank')}
              aria-label="Teacher Guide"
            >
              Teacher Guide
            </button>
            <button
              className="hover:text-primary transition-colors focus:outline-none focus:text-primary"
              onClick={() => window.open('https://github.com/yourusername/frankenstein-ai', '_blank')}
              aria-label="View on GitHub"
            >
              GitHub
            </button>
            <button
              className="hover:text-primary transition-colors focus:outline-none focus:text-primary"
              aria-label="Accessibility Options"
            >
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};


