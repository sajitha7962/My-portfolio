import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 640, textAlign: 'center' }}>
        <div className="state-card" style={{ padding: 48 }}>
          <span className="section-eyebrow">404</span>
          <h1 className="section-title">Page not found</h1>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            The page you requested does not exist or has been moved.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
