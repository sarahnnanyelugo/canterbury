import React from "react";

const AdmissionOngoing = () => (
  <section className="admission-ongoing" aria-labelledby="admission-ongoing-title">
    <div className="admission-ongoing-inner">
      <div className="admission-ongoing-copy">
        <span className="admission-ongoing-label">Join the Canterbury community</span>
        <h2 id="admission-ongoing-title">Admission <em>Ongoing</em></h2>
        <p>
          Take the next step in your child’s learning journey. Explore how to
          apply or start your application today.
        </p>
      </div>
      <div className="admission-ongoing-actions">
        <a className="admission-cta admission-cta-primary" href="/apply">
          How to apply <span aria-hidden="true">→</span>
        </a>
        <a className="admission-cta admission-cta-secondary" href="https://canterbury.educare.school/admission-form" target="_blank" rel="noopener noreferrer">
          Application form <span aria-hidden="true">↗</span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
);

export default AdmissionOngoing;
