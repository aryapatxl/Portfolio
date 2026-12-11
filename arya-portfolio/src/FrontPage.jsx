import React from 'react';
import { Link } from 'react-router-dom';
import projects from './projectsData';
import './FrontPage.css';

function Story({ project }) {
  return (
    <Link to={`/story/${project.id}`} className="fp-story" aria-label={`Read story: ${project.title}`}>
      <div className="fp-kicker">{project.subtitle}</div>
      <h2 className="fp-headline">{project.title}</h2>
      <p className="fp-deck">{project.tagline}</p>
      <div className="fp-photo">
        {project.cover ? (
          <img src={project.cover} alt={project.title} />
        ) : (
          <div
            className="fp-photo-placeholder"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${project.coverAccent || '#a02633'} 0%, ${project.coverColor || '#d4b27a'} 70%)`,
            }}
          >
            <span>{project.coverLabel || project.title}</span>
          </div>
        )}
      </div>
      <p className="fp-caption">
        <strong>{project.title}.</strong> {project.tagline}
      </p>
      <p className="fp-byline">
        <span className="fp-byline-name">By Arya Patel</span>
        <span className="fp-byline-role">
          {project.role}
          {project.company ? ` · ${project.company}` : ''}
        </span>
      </p>
      <p className="fp-jump">Read full story →</p>
    </Link>
  );
}

function FrontPage() {
  return (
    <div className="fp">
      <div className="fp-grid">
        {projects.map((p) => (
          <Story key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export default FrontPage;
