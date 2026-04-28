import { useNavigate } from 'react-router-dom';
import { ShieldCheck, BookOpen, Users, LayoutDashboard } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <header className="landing-navbar glass-panel">
        <div className="landing-brand">
          <div className="landing-logo">LMS</div>
          <span className="landing-tag">Learning Simplified</span>
        </div>

        <button className="landing-login-button" onClick={() => navigate('/login')}>
          Log in
        </button>
      </header>

      <main className="landing-hero">
        <section className="landing-copy">
          <p className="landing-eyebrow">Modern training for teams, creators, and institutions</p>
          <h1>Professional learning management with a sleek, easy workflow.</h1>
          <p className="landing-description">
            Launch your courses, track student progress, and manage assignments with a premium experience designed for learning teams.
          </p>

          <div className="landing-actions">
            <button className="landing-primary-button" onClick={() => navigate('/login')}>
              Get Started
            </button>
            <button className="landing-secondary-button" onClick={() => navigate('/login')}>
              Sign In
            </button>
          </div>
        </section>

        <section className="landing-highlight-panel glass-panel">
          <div className="highlight-item">
            <ShieldCheck size={24} />
            <div>
              <h3>Secure access</h3>
              <p>Role-based login for instructors, creators, students and admins.</p>
            </div>
          </div>
          <div className="highlight-item">
            <BookOpen size={24} />
            <div>
              <h3>Unified content</h3>
              <p>Central course management, submissions, and progress insights.</p>
            </div>
          </div>
          <div className="highlight-item">
            <Users size={24} />
            <div>
              <h3>Collaborative teams</h3>
              <p>Engage learners, track outcomes, and scale with a modern dashboard.</p>
            </div>
          </div>
        </section>
      </main>

      <section className="landing-features">
        <div className="feature-card glass-panel">
          <LayoutDashboard size={28} />
          <h3>Clean dashboards</h3>
          <p>Navigate assignments, courses, and student metrics with confidence.</p>
        </div>
        <div className="feature-card glass-panel">
          <ShieldCheck size={28} />
          <h3>Professional UI</h3>
          <p>Designed for polished enterprise experiences and fast onboarding.</p>
        </div>
        <div className="feature-card glass-panel">
          <Users size={28} />
          <h3>Fast access</h3>
          <p>One-click login lets your project continue immediately after authentication.</p>
        </div>
      </section>
    </div>
  );
}
