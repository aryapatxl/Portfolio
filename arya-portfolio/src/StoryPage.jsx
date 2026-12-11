import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from './projectsData';
import './StoryPage.css';

function pickPullQuote(project) {
  return project.pullQuote || project.tagline;
}

function StoryPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="story">
        <div className="story-bar">
          <Link to="/" className="story-bar-logo">The Arya Tribune</Link>
        </div>
        <main className="story-page">
          <h1 className="story-headline">Story not found</h1>
          <p className="story-deck">
            <Link to="/" className="story-jump-link">← Back to the front page</Link>
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="story">
      <div className="story-bar">
        <Link to="/" className="story-bar-logo">The Arya Tribune</Link>
        <Link to="/" className="story-bar-back">← Front page</Link>
      </div>

      <main className="story-page">
        <div className="story-section-line">{project.section || 'Features'}</div>

        <header className="story-header">
          <div className="story-kicker">{project.subtitle}</div>
          <h1 className="story-headline">{project.title}</h1>
          <p className="story-deck">{project.tagline}</p>
          <div className="story-byline">
            <span>By <strong>Arya Patel</strong></span>
            <span className="story-byline-role">
              {project.role}
              {project.company ? ` · ${project.company}` : ''}
            </span>
          </div>
        </header>

        {project.cover ? (
          <figure className="story-figure">
            <img src={project.cover} alt={project.title} />
            <figcaption>
              <strong>{project.title}.</strong> {project.tagline}
            </figcaption>
          </figure>
        ) : (
          <figure className="story-figure">
            <div
              className="story-placeholder"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${project.coverAccent || '#a02633'} 0%, ${project.coverColor || '#d4b27a'} 70%)`,
              }}
            >
              <span>{project.coverLabel || project.title}</span>
            </div>
            <figcaption>
              <strong>Above:</strong> {project.tagline}
            </figcaption>
          </figure>
        )}

        <div className="story-body">
          {(() => {
            const lead = project.about || project.problem;
            return (
              <p>
                <span className="story-dropcap">{lead.charAt(0)}</span>
                {lead.slice(1)}
              </p>
            );
          })()}

          <blockquote className="story-pullquote">"{pickPullQuote(project)}"</blockquote>

          <h3 className="story-subhead">What was built</h3>
          <ul className="story-list">
            {project.build.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          <h3 className="story-subhead">Tech stack</h3>
          {project.techDetail ? (
            <ul className="story-tech">
              {project.techDetail.map((t) => (
                <li key={t.label}>
                  <strong>{t.label}:</strong> {t.value}
                </li>
              ))}
            </ul>
          ) : (
            <p className="story-stack">
              {project.stack.map((s, i) => (
                <span key={s}>
                  <strong>{s}</strong>
                  {i < project.stack.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          )}

          {project.video && (
            <figure className="story-media">
              <video className="story-video" controls>
                <source src={project.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <figcaption>Demo · {project.title}</figcaption>
            </figure>
          )}

          {project.image && (
            <figure className="story-media">
              <img src={project.image} alt={`${project.title} visual`} />
              <figcaption>Project visual · {project.title}</figcaption>
            </figure>
          )}

          {project.note && <p className="story-note">{project.note}</p>}

          {project.links && project.links.length > 0 && (
            <p className="story-jump">
              {project.links.map((link, i) =>
                link.to ? (
                  <Link key={i} to={link.to} className="story-jump-link">
                    {link.label} →
                  </Link>
                ) : (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="story-jump-link"
                  >
                    {link.label} →
                  </a>
                )
              )}
            </p>
          )}

          <p className="story-end">— 30 —</p>
        </div>

        <div className="story-foot">
          <Link to="/" className="story-jump-link">← Back to the front page</Link>
        </div>
      </main>
    </div>
  );
}

export default StoryPage;
