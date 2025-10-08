import React from 'react';
import { Briefcase } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Briefcase className="h-6 w-6 text-indigo-400" />
            <span className="ml-2 text-lg font-semibold">
              AI Resume Matcher
            </span>
          </div>
          <div className="text-sm text-gray-400">
            © 2024 AI Resume Matcher. All rights reserved.
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-400">
          <p>AI-powered Applicant Tracking System for modern recruitment</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;