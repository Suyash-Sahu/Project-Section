import React from 'react';
import { ProjectCard } from './ProjectCard';

export const projects = [
  <ProjectCard
    key="secure-chat"
    title="Secure Chat Application with Steganography Detection"
    description="Real-time chat app with file steganography detection, JWT, and OTP verification."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/secure-chat"
  />,
  <ProjectCard
    key="ai-code-ide"
    title="AI-Powered Code Editor IDE"
    description="Web-based IDE with AI code suggestions and real-time compiler."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/ai-code-ide"
  />,
  <ProjectCard
    key="ecommerce-platform"
    title="Full-Stack E-commerce Platform"
    description="Modern e-commerce solution with React, Node.js, and MongoDB."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/ecommerce-platform"
  />,
  <ProjectCard
    key="fitness-tracker"
    title="Fitness Tracker Mobile App"
    description="Cross-platform mobile app for tracking workouts and nutrition."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/fitness-tracker"
  />,
  <ProjectCard
    key="weather-dashboard"
    title="Interactive Weather Dashboard"
    description="Real-time weather visualization with forecasting and alerts."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/weather-dashboard"
  />,
  <ProjectCard
    key="portfolio-website"
    title="Personal Portfolio Website"
    description="Responsive portfolio showcasing skills and projects with animations."
    liveLink="https://your-live-demo-link.com"
    sourceLink="https://github.com/yourusername/portfolio-website"
  />,
];

export default projects;