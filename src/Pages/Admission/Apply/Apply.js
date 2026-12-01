import React from "react";
import Hero from "../../../assets/images/assembly2.png";
import { PageLogo } from "../../../components/PageLogo/PageLogo";
import PageMenu from "../../../components/PageMenu/PageMenu";
import { admission } from "../../../TestData/pageMenuData";
import "./apply.scss";

const applicationUrl = "https://canterbury.educare.school/admission-form";

const ApplicationButton = ({ children = "Start your application" }) => (
  <a className="apply-button" href={applicationUrl} target="_blank" rel="noopener noreferrer">
    {children}
    <span className="apply-button-arrow" aria-hidden="true">↗</span>
    <span className="visually-hidden"> (opens in a new tab)</span>
  </a>
);

export const Apply = () => (
  <div className="apply-div">
    <header className="apply-hero">
      <img src={Hero} alt="Canterbury students gathered for assembly" />
      <div className="apply-hero-content">
        <span className="apply-eyebrow">Admissions at Canterbury</span>
        <h1>A new chapter.<br /><em>A world of possibility.</em></h1>
        <p>Begin your child’s journey at Canterbury International School.</p>
        <ApplicationButton>Apply today</ApplicationButton>
      </div>
    </header>

    <PageMenu menuItems={admission} />
    <PageLogo />

    <section className="apply-content" aria-labelledby="apply-welcome-title">
      <div className="apply-intro">
        <span className="apply-eyebrow">Your journey starts here</span>
        <h2 id="apply-welcome-title">Let’s take the<br /><em>next step together.</em></h2>
        <p>
          Choosing Canterbury International means choosing a life-changing
          educational experience. We’re excited that you’re ready to join our
          school community.
        </p>
        <p>
          Our official admissions portal brings together the admission process,
          requirements and application form in one place.
        </p>
      </div>

      <div className="apply-panel-shell">
        <div className="apply-panel">
          <span className="apply-eyebrow">Admission ongoing</span>
          <h2>Ready to apply?</h2>
          <p>Visit our admissions portal to review the requirements and complete your application.</p>
          <ul className="apply-portal-details">
            <li><span aria-hidden="true">01</span> Review the admissions process</li>
            <li><span aria-hidden="true">02</span> Check the application requirements</li>
            <li><span aria-hidden="true">03</span> Complete the online application form</li>
          </ul>
          <ApplicationButton>Open application form</ApplicationButton>
          <small className="apply-portal-note">Opens our secure admissions portal in a new tab.</small>
        </div>
      </div>
    </section>

    <section className="apply-support" aria-labelledby="apply-support-title">
      <div>
        <span className="apply-eyebrow">We’re here to help</span>
        <h2 id="apply-support-title">A question before you begin?</h2>
        <p>Speak with our admissions office for help with your application.</p>
      </div>
      <div className="apply-support-links">
        <div className="apply-support-phones">
          <span>Call admissions</span>
          <div className="apply-support-phone-row">
            <a href="tel:+2348024994906">08024994906</a>
            <a href="tel:+2349075896861">09075896861</a>
          </div>
        </div>
        <a href="mailto:admissions@canterburyschoollagos.com"><span>Email admissions</span>admissions@canterburyschoollagos.com</a>
      </div>
    </section>
  </div>
);
