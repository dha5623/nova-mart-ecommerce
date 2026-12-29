import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  return (
    <section className="section section--surface">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Community</span>
            <h2 className="section-title">Trusted by Design-Minded Buyers</h2>
            <p className="section-subtitle">
              Real feedback from creators, engineers, and daily commuters living with NOVA MART essentials.
            </p>
          </div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} size={15} fill="currentColor" />
                ))}
              </div>

              <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>

              <div className="testimonial-card__author">
                <div className="testimonial-card__name">{item.name}</div>
                <div className="testimonial-card__role">
                  {item.role} · Verified {item.product}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
