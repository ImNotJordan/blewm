import React, { useEffect, useState } from 'react';
import '../../../assets/styles/pages/comingSoon.css';
import BlewmLogo from "../../../assets/images/logo/blewmswirl.png";
import BlewmTextLogo from "../../../assets/images/logo/blewm-word.png";
import AvenirMediumTTF from "../../../../font/AvenirMedium/avenirMedium.ttf";
import LT from "../../../../font/AvenirMedium/ltMuseum.ttf";
import { FaSyringe, FaFlask, FaVial, FaPills, FaBolt, FaDumbbell, FaBrain, FaEnvelope, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

const ComingSoon = ({ showHeader = false }) => {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState({ days: 30, hours: 0, minutes: 0, seconds: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Countdown timer
  useEffect(() => {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;
      
      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const services = [
    { icon: <FaVial />, title: 'IV Therapy', desc: 'Superior nutrient absorption', color: '#3b82f6' },
    { icon: <FaSyringe />, title: 'IM Therapy', desc: 'Targeted muscle injections', color: '#10b981' },
    { icon: <FaFlask />, title: 'Test Kits', desc: 'At-home diagnostics', color: '#f59e0b' },
    { icon: <FaPills />, title: 'Lifestyle Meds', desc: 'Peptides & Vitamins', color: '#8b5cf6' },
  ];

  const pillars = [
    { icon: <FaBolt />, title: 'Festival Experience', desc: 'Revitalizing hydration solutions' },
    { icon: <FaDumbbell />, title: 'Athletic Performance', desc: 'Optimized for peak results' },
    { icon: <FaBrain />, title: 'Holistic Wellness', desc: 'Mind & body therapies' },
  ];

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    
    handleResize();

    const style = document.createElement('style');
    style.textContent = `
      @font-face {
        font-family: 'LT Museum';
        src: url(${LT}) format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
      }
    `;
    document.head.appendChild(style);

    const keyframes = document.createElement('style');
    keyframes.textContent = getKeyframes();
    keyframes.id = 'coming-soon-keyframes';
    document.head.appendChild(keyframes);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.head.removeChild(style);
      document.head.removeChild(keyframes);
    };
  }, []);

  const handleNotifyMe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  };

  const isMobile = windowWidth <= 768;
  const isSmallMobile = windowWidth <= 480;

  // If showHeader is false, render the full-page version
  if (!showHeader) {
    return (
      <div className="coming-soon-page">
        {/* Animated Background Elements */}
        <div className="coming-soon-animated-bg" />
        <div className="coming-soon-gradient-orb orb-1" />
        <div className="coming-soon-gradient-orb orb-2" />
        <div className="coming-soon-gradient-orb orb-3" />
        
        {/* Floating Particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i % 5}`} style={{ 
              left: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 10}s`
            }} />
          ))}
        </div>
        
        {/* Floating Bubbles */}
        <div className="bubbles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={`bubble bubble-${i % 4}`} style={{ 
              left: `${10 + i * 12}%`,
              animationDelay: `${i * 0.8}s`
            }} />
          ))}
        </div>
        
        <div className="coming-soon-container">
          {/* Main Hero Section */}
          <div className="coming-soon-hero">
            <div className="coming-soon-swirl-wrapper">
              <div className="logo-glow" />
              <img 
                src={BlewmLogo} 
                alt="Blewm Swirl Logo"
                className="coming-soon-swirl-logo"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'coming-soon-fallback-swirl';
                  const text = document.createElement('span');
                  text.className = 'coming-soon-fallback-swirl-text';
                  text.textContent = '🌀';
                  fallback.appendChild(text);
                  e.target.parentNode.appendChild(fallback);
                }}
              />
            </div>
            
            <div className="coming-soon-textlogo-wrapper">
              <img 
                src={BlewmTextLogo} 
                alt="Blewm"
                className="coming-soon-text-logo"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'coming-soon-fallback-textlogo';
                  const text = document.createElement('span');
                  text.className = 'coming-soon-fallback-textlogo-text';
                  text.textContent = 'BLEWM';
                  fallback.appendChild(text);
                  e.target.parentNode.appendChild(fallback);
                }}
              />
            </div>
            
            <p className="coming-soon-tagline">
              <span className="tagline-shine">empowering wellness</span>
            </p>
            
            <h1 className="coming-soon-text gradient-text">
              Coming Soon
            </h1>
            
            <p className="coming-soon-subtitle typewriter">
              We're crafting something extraordinary for your wellness journey
            </p>

            {/* CTA Button */}
            <button className="cta-button" onClick={() => document.querySelector('.notify-input')?.focus()}>
              <span className="cta-text">Get Early Access</span>
              <span className="cta-shine" />
            </button>
          </div>

          {/* Services Preview */}
          <div className="coming-soon-services">
            <h2 className="coming-soon-section-title">What We're Preparing</h2>
            <div className="coming-soon-services-grid">
              {services.map((service, index) => (
                <div key={index} className="coming-soon-service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="service-card-icon">{service.icon}</div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Three Pillars */}
          <div className="coming-soon-pillars">
            {pillars.map((pillar, index) => (
              <div key={index} className="coming-soon-pillar" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="pillar-icon">{pillar.icon}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Email Signup */}
          <div className="coming-soon-notify">
            <div className="notify-content">
              <FaEnvelope className="notify-icon" />
              <h3 className="notify-title">Be the First to Know</h3>
              <p className="notify-desc">Get exclusive early access and wellness tips delivered to your inbox</p>
              
              <form className="notify-form" onSubmit={handleNotifyMe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="notify-input"
                  required
                />
                <button type="submit" className="notify-button">
                  {isSubmitted ? 'Thank You!' : 'Notify Me'}
                </button>
              </form>
            </div>
          </div>

          {/* Social Links */}
          <div className="coming-soon-social">
            <a href="#" className="social-link" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" className="social-link" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>

          {/* Footer */}
          <p className="coming-soon-footer">
            2026 Blewm. All rights reserved. | Redefining Wellness Through Science & Innovation
          </p>
        </div>
      </div>
    );
  }

  // If showHeader is true, render the version with padding for header
  return (
    <div className="coming-soon-with-header">
      <div className="coming-soon-background-effect" />
      
      <div className="coming-soon-radial-gradient" 
        style={{
          width: isMobile ? '300px' : '500px',
          height: isMobile ? '300px' : '500px'
        }} />
      
      <div className="coming-soon-content">
        <div className="coming-soon-swirl-wrapper">
          <img 
            src={BlewmLogo} 
            alt="Blewm Swirl Logo"
            className="coming-soon-swirl-logo"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = document.createElement('div');
              fallback.className = 'coming-soon-fallback-swirl';
              const text = document.createElement('span');
              text.className = 'coming-soon-fallback-swirl-text';
              text.textContent = '🌀';
              fallback.appendChild(text);
              e.target.parentNode.appendChild(fallback);
            }}
          />
        </div>
        
        <div className="coming-soon-textlogo-wrapper">
          <img 
            src={BlewmTextLogo} 
            alt="Blewm"
            className="coming-soon-text-logo"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = document.createElement('div');
              fallback.className = 'coming-soon-fallback-textlogo';
              const text = document.createElement('span');
              text.className = 'coming-soon-fallback-textlogo-text';
              text.textContent = 'BLEWM';
              fallback.appendChild(text);
              e.target.parentNode.appendChild(fallback);
            }}
          />
        </div>
        
        <h1 className="coming-soon-text">
          COMING SOON!
        </h1>
      </div>
    </div>
  );
};

const getKeyframes = () => `
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes spinSlow {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@keyframes textPulse {
  0%, 100% { 
    transform: scale(1) translateY(5%);
    text-shadow: 0 1px 4px rgba(34, 72, 136, 0.15), 0 0 0.5px rgba(34, 72, 136, 0.1);
  }
  50% { 
    transform: scale(1.02) translateY(5%);
    text-shadow: 0 2px 8px rgba(34, 72, 136, 0.2), 0 0 1px rgba(34, 72, 136, 0.15);
  }
}
`;

export default ComingSoon;