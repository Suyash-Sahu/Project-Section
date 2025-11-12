import React from 'react';
import { ProjectCard } from './ProjectCard';

export const projects = [
  <ProjectCard
    key="code-editor"
    title="Code Editor"
    description="A web-based code editor with syntax highlighting and real-time preview."
    sourceLink="https://github.com/Suyash-Sahu/code-editor"
  />,
  <ProjectCard
    key="secure-chat"
    title="Secure Chat"
    description="A secure real-time chat application with encryption features."
    liveLink="https://securechat-ksse.onrender.com/"
  />,
  <ProjectCard
    key="portfolio"
    title="Portfolio"
    description="Personal portfolio website showcasing projects and skills."
    liveLink="https://suyashsahu.netlify.app/"
  />,
  <ProjectCard
    key="club-omnitrix"
    title="Club Website Omnitrix"
    description="Interactive club website with Omnitrix theme and animations."
    liveLink="https://club-omnitrix.netlify.app/"
  />,
  <ProjectCard
    key="e-sports-management"
    title="E-Sports Management"
    description="Comprehensive management system for e-sports tournaments and teams."
    sourceLink="https://github.com/Suyash-Sahu/E-Sports-Management"
  />,
  <ProjectCard
    key="stay-fit"
    title="Stay Fit"
    description="Fitness tracking application to monitor workouts and nutrition."
    sourceLink="https://github.com/Suyash-Sahu/StayFit"
  />,
  <ProjectCard
    key="bhashamitra"
    title="BhashaMitra"
    description="Language translation and learning application."
    liveLink="https://bhashamitra.netlify.app/"
  />,
];

export default projects;