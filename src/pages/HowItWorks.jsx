import React from 'react';
import { ArrowRight, MapPin, Trash2, LogIn } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Sign Up / Login',
      description: 'Create your EcoTrack account or login to access all features. It takes less than 2 minutes to get started.',
      icon: <LogIn size={40} className="step-icon" />,
      details: [
        'Create account with email or phone',
        'Set your location preferences',
        'Enable notifications for bin updates',
        'Access all features instantly'
      ]
    },
    {
      number: 2,
      title: 'Find Nearest Bin',
      description: 'Use real-time GPS to locate the nearest waste bin in your area. Our smart algorithm shows you the closest and most suitable bins.',
      icon: <MapPin size={40} className="step-icon" />,
      details: [
        'View bins on interactive map',
        'Check bin capacity and status',
        'Get turn-by-turn directions',
        'See estimated travel time'
      ]
    },
    {
      number: 3,
      title: 'Dispose Waste Properly',
      description: 'Follow our categorization system for different waste types. Learn which bin to use for each type of waste material.',
      icon: <Trash2 size={40} className="step-icon" />,
      details: [
        'Organic waste in green bins',
        'Recyclables in blue bins',
        'Hazardous waste in red bins',
        'Get instant feedback for correct disposal'
      ]
    }
  ];

  const faqs = [
    {
      question: 'Is EcoTrack really free to use?',
      answer: 'Yes! EcoTrack is completely free to download and use. We have basic features available to all users, with optional premium features for advanced users.'
    },
    {
      question: 'How accurate are the bin locations?',
      answer: 'Our bin locations are updated in real-time using GPS data. We maintain 99.2% accuracy with regular community reporting and verification.'
    },
    {
      question: 'Can I track my environmental impact?',
      answer: 'Absolutely! Your dashboard shows your weekly/monthly waste disposal stats, CO2 saved, and environmental impact metrics.'
    }
  ];

  return (
    <div className="how-it-works-page">
      {/* Hero Section */}
      <section className="hiw-hero">
        <h1>How EcoTrack Works</h1>
        <p>Master sustainable waste management in 3 simple steps</p>
      </section>

      {/* Steps Section */}
      <section className="hiw-steps">
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              
              <div className="step-icon-wrapper">
                {step.icon}
              </div>
              
              <h2>{step.title}</h2>
              <p className="step-description">{step.description}</p>
              
              <div className="step-details">
                <h3>Key Points:</h3>
                <ul>
                  {step.details.map((detail, idx) => (
                    <li key={idx}>
                      <ArrowRight size={16} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {index < steps.length - 1 && (
                <div className="step-arrow">
                  <ArrowRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="hiw-benefits">
        <h2>Why Choose EcoTrack?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>🌍 Environmental Impact</h3>
            <p>Track carbon saved and waste properly disposed. See your real contribution to the planet.</p>
          </div>

          <div className="benefit-card">
            <h3>📍 Real-Time Tracking</h3>
            <p>Find bins instantly with our GPS-enabled map and get updates in real-time.</p>
          </div>
          <div className="benefit-card">
            <h3>🎯 Community Driven</h3>
            <p>Join thousands of eco-warriors making a difference in waste management.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="hiw-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <details key={index} className="faq-item">
              <summary className="faq-question">
                {faq.question}
              </summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="hiw-cta">
        <h2>Ready to Make a Difference?</h2>
        <p>Join thousands of users who are already making the world cleaner, one proper disposal at a time.</p>
        <div className="hiw-cta-buttons">
          <button className="btn btn-primary" onClick={() => window.location.href = '/signup'}>
            Get Started Now
          </button>
          <button className="btn btn-secondary" onClick={() => window.location.href = '/'}>
            Go Back Home
          </button>
        </div>
      </section>
    </div>
  );
}
