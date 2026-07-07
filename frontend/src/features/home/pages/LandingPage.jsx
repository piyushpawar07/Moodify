import { Link } from 'react-router';
import Navbar from '../../shared/components/Navbar';
import './LandingPage.css';

const features = [
  {
    icon: '🎭',
    title: 'Mood Detection',
    desc: 'Facial landmark and blendshape analysis tracks your expression in real-time using your webcam.'
  },
  {
    icon: '🎵',
    title: 'Smart Music Matching',
    desc: 'Get songs that perfectly match how you feel — happy, sad, energetic, and more.'
  },
  {
    icon: '⚡',
    title: 'Instant Recommendation',
    desc: 'A matching song is loaded and ready to play immediately after your expression is tracked.'
  }
];

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />

      {/* Animated background */}
      <div className="landing-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">
          <span className="badge-dot" />
          Real-Time Facial Expression Analysis
        </div>

        <h1 className="hero-title">
          <span className="title-white">Music that matches</span>
          <br />
          <span className="title-gradient">your mood</span>
        </h1>

        <p className="hero-subtitle">
          Moodify uses live facial expression tracking to detect your current mood
          and instantly plays the perfect music for you — no playlists needed.
        </p>

        <div className="hero-actions">
          <Link to="/register" className="btn-primary">
            🚀 Get Started Free
          </Link>
          <Link to="/login" className="btn-secondary">
            Sign In →
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <span className="section-label">How it works</span>
        <h2 className="section-title">Three steps to your perfect soundtrack</h2>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default LandingPage;
