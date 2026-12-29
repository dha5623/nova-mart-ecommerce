import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Newsletter() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Invalid email address', 'Please enter a valid email to subscribe.', 'error');
      return;
    }

    setSubscribed(true);
    setEmail('');
    showToast('Welcome to NOVA MART', 'Use code WELCOME10 for 10% off your first order.', 'success');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="newsletter-box">
          <div>
            <span className="section-eyebrow">
              <Mail size={14} />
              Newsletter
            </span>
            <h2 className="section-title">Early Access to New Releases</h2>
            <p className="section-subtitle">
              Join 24,000+ subscribers for limited hardware drops, seasonal lookbooks, and a 10% welcome code.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-success-soft)',
                  color: 'var(--color-success)',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={20} />
                <span>You&apos;re subscribed! Use code WELCOME10 at checkout.</span>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn--primary btn--lg">
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
            <p style={{ fontSize: '12px', color: 'var(--color-ink-muted)', marginTop: '10px' }}>
              No spam, ever. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
