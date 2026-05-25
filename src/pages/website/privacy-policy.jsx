import React, { useEffect, useRef } from "react";
import { Footer, Header } from "./components";

const PrivacyPolicy = () => {
  const tocRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const toc = tocRef.current;
    const page = pageRef.current;
    if (!toc || !page) return;

    const OFFSET = 40;
    let rafId;

    const update = () => {
      const pageTop = page.getBoundingClientRect().top;
      if (pageTop < OFFSET) {
        const maxY = page.offsetHeight - toc.offsetHeight;
        const y = Math.min(OFFSET - pageTop, Math.max(0, maxY));
        toc.style.transform = `translateY(${y}px)`;
      } else {
        toc.style.transform = "translateY(0)";
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const styles = `
    html { scroll-behavior: smooth; }

    :root {
      --black:   #0A0A0A;
      --yellow:  #F5C800;
      --yellow-d:#C9A200;
      --grey:    #F4F4F0;
      --mid:     #6B6B6B;
      --rule:    #E0E0DC;
      --white:   #FFFFFF;
      --ink:     #1A1A1A;
    }

    .privacy-container {
      background: var(--white);
      color: var(--ink);
      font-family: 'IBM Plex Sans', sans-serif;
      font-weight: 300;
      font-size: 17px;
      line-height: 1.85;
      -webkit-font-smoothing: antialiased;
    }

    .privacy-header {
      background: var(--black);
      padding: 0;
    }

    .header-inner {
      max-width: 1080px;
      margin: 0 auto;
      padding: 48px 40px 56px;
    }

    .header-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--yellow);
      color: var(--black);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: .14em;
      text-transform: uppercase;
      padding: 6px 14px;
      margin-bottom: 28px;
    }

    .brand {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 22px;
      color: var(--yellow);
      font-weight: 500;
      letter-spacing: -.02em;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-dot {
      width: 8px;
      height: 8px;
      background: var(--yellow);
      border-radius: 50%;
    }

    .privacy-h1 {
      font-family: 'IBM Plex Serif', serif;
      font-size: clamp(32px, 4vw, 52px);
      font-weight: 300;
      color: var(--white);
      line-height: 1.15;
      margin-bottom: 28px;
      max-width: 680px;
    }

    .header-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
      border-top: 1px solid rgba(255,255,255,.1);
      padding-top: 24px;
      margin-top: 8px;
    }

    .meta-item-label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 9px;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: rgba(255,255,255,.35);
      margin-bottom: 4px;
    }

    .meta-item-value {
      font-size: 14px;
      color: rgba(255,255,255,.75);
      font-weight: 400;
    }

    .page {
      display: grid;
      grid-template-columns: 260px 1fr;
      max-width: 1080px;
      margin: 0 auto;
      padding: 0 40px;
      gap: 60px;
      align-items: start;
      position: relative;
    }

    .toc {
      will-change: transform;
      padding: 40px 0 80px;
    }

    .toc-label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 9px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: var(--mid);
      margin-bottom: 16px;
    }

    .toc-list {
      list-style: none;
    }

    .toc-list li {
      border-top: 1px solid var(--rule);
    }

    .toc-list li:last-child {
      border-bottom: 1px solid var(--rule);
    }

    .toc-list a {
      display: flex;
      align-items: baseline;
      gap: 8px;
      padding: 10px 0;
      font-size: 12px;
      font-weight: 400;
      color: var(--mid);
      text-decoration: none;
      transition: color .15s;
    }

    .toc-list a:hover {
      color: var(--black);
    }

    .toc-num {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 9px;
      color: var(--yellow-d);
      min-width: 18px;
    }

    .content {
      padding: 56px 0 120px;
      max-width: 680px;
    }

    .preamble {
      background: var(--grey);
      border-left: 4px solid var(--yellow);
      padding: 24px 28px;
      margin-bottom: 56px;
      font-size: 16px;
      line-height: 1.8;
    }

    .preamble strong {
      font-weight: 600;
    }

    .policy-section {
      margin-bottom: 64px;
      padding-top: 8px;
    }

    .section-num {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--yellow-d);
      margin-bottom: 8px;
    }

    .privacy-h2 {
      font-family: 'IBM Plex Serif', serif;
      font-size: clamp(24px, 3vw, 34px);
      font-weight: 400;
      color: var(--black);
      line-height: 1.2;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--rule);
      padding-bottom: 14px;
    }

    .privacy-h3 {
      font-size: 15px;
      font-weight: 600;
      color: var(--black);
      margin: 32px 0 12px;
      text-transform: uppercase;
      letter-spacing: .06em;
    }

    .privacy-p {
      margin-bottom: 20px;
      line-height: 1.85;
    }

    .privacy-ul,
    .privacy-ol {
      margin: 12px 0 24px 0;
      padding-left: 0;
      list-style: none;
    }

    .privacy-ul li,
    .privacy-ol li {
      padding: 10px 0 10px 26px;
      position: relative;
      border-bottom: 1px solid var(--rule);
      font-size: 16px;
      line-height: 1.7;
    }

    .privacy-ul li:first-child,
    .privacy-ol li:first-child {
      border-top: 1px solid var(--rule);
    }

    .privacy-ul li::before {
      content: '—';
      position: absolute;
      left: 0;
      color: var(--yellow-d);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
    }

    .privacy-ol {
      counter-reset: list;
    }

    .privacy-ol li::before {
      content: counter(list, decimal-leading-zero);
      counter-increment: list;
      position: absolute;
      left: 0;
      color: var(--yellow-d);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      top: 10px;
    }

    .def-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 0;
      border: 1px solid var(--rule);
      margin: 16px 0 24px;
    }

    .def-term {
      background: var(--grey);
      padding: 12px 16px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      font-weight: 500;
      color: var(--black);
      border-bottom: 1px solid var(--rule);
    }

    .def-term:last-of-type {
      border-bottom: none;
    }

    .def-body {
      padding: 14px 16px;
      font-size: 15px;
      border-bottom: 1px solid var(--rule);
      border-left: 1px solid var(--rule);
      line-height: 1.75;
    }

    .def-body:last-child {
      border-bottom: none;
    }

    .callout {
      background: var(--black);
      color: var(--white);
      padding: 22px 26px;
      margin: 24px 0;
      font-size: 15px;
      line-height: 1.8;
    }

    .callout strong {
      color: var(--yellow);
    }

    .rights-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1px;
      background: var(--rule);
      border: 1px solid var(--rule);
      margin: 20px 0;
    }

    .right-cell {
      background: var(--white);
      padding: 20px;
    }

    .right-cell-title {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      font-weight: 500;
      color: var(--yellow-d);
      text-transform: uppercase;
      letter-spacing: .08em;
      margin-bottom: 8px;
    }

    .right-cell p {
      font-size: 15px;
      margin: 0;
      color: var(--mid);
      line-height: 1.7;
    }

    .ret-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 15px;
      margin: 16px 0 24px;
    }

    .ret-table th {
      background: var(--black);
      color: var(--yellow);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      letter-spacing: .1em;
      text-transform: uppercase;
      text-align: left;
      padding: 10px 14px;
      font-weight: 500;
    }

    .ret-table td {
      padding: 11px 14px;
      border-bottom: 1px solid var(--rule);
      vertical-align: top;
      line-height: 1.65;
    }

    .ret-table tr:last-child td {
      border-bottom: none;
    }

    .ret-table tr:nth-child(even) td {
      background: var(--grey);
    }

    .contact-card {
      border: 1px solid var(--rule);
      padding: 28px 32px;
      margin-top: 20px;
    }

    .contact-row {
      display: flex;
      gap: 16px;
      align-items: baseline;
      padding: 12px 0;
      border-bottom: 1px solid var(--rule);
      font-size: 15px;
    }

    .contact-row:last-child {
      border-bottom: none;
    }

    .contact-label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: .1em;
      color: var(--mid);
      min-width: 130px;
    }

    .contact-value {
      color: var(--black);
      font-weight: 400;
    }

    .contact-value a {
      color: var(--yellow-d);
      text-decoration: none;
    }

    .contact-value a:hover {
      text-decoration: underline;
    }

    /* Tablet: 861px – 1100px */
    @media (min-width: 861px) and (max-width: 1100px) {
      .page {
        grid-template-columns: 200px 1fr;
        gap: 40px;
        padding: 0 28px;
      }
      .header-inner {
        padding: 40px 28px 48px;
      }
      .content {
        max-width: 100%;
      }
    }

    /* Mobile: ≤860px */
    @media (max-width: 860px) {
      .page {
        grid-template-columns: 1fr;
        gap: 0;
        padding: 0 24px;
      }
      .toc {
        display: none;
      }
      .header-inner {
        padding: 36px 24px 44px;
      }
      .content {
        max-width: 100%;
        padding: 40px 0 100px;
      }
      .rights-grid {
        grid-template-columns: 1fr;
      }
      .def-grid {
        grid-template-columns: 1fr;
      }
      .def-body {
        border-left: none;
        border-top: none;
      }
      .ret-table {
        font-size: 13px;
      }
      .ret-table th,
      .ret-table td {
        padding: 9px 11px;
      }
      .contact-card {
        padding: 20px;
      }
    }

    /* Small phones: ≤480px */
    @media (max-width: 480px) {
      .privacy-container {
        font-size: 15px;
      }
      .page {
        padding: 0 16px;
      }
      .header-inner {
        padding: 28px 16px 36px;
      }
      .privacy-h1 {
        font-size: clamp(26px, 7vw, 34px);
      }
      .privacy-h2 {
        font-size: clamp(20px, 5.5vw, 26px);
      }
      .privacy-h3 {
        font-size: 13px;
      }
      .content {
        padding: 32px 0 80px;
      }
      .preamble {
        padding: 16px 18px;
        font-size: 14px;
      }
      .privacy-ul li,
      .privacy-ol li {
        font-size: 15px;
      }
      .header-meta {
        gap: 16px;
      }
      .ret-table {
        font-size: 12px;
      }
      .ret-table th,
      .ret-table td {
        padding: 8px 9px;
      }
      .contact-card {
        padding: 16px;
      }
      .contact-label {
        min-width: 100px;
        font-size: 9px;
      }
      .rights-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  return (
    <>
      {/* Site navigation */}
      <div className="w-11/12 mx-auto text-gray-950 font-poppins">
        <Header />
      </div>

      <div className="privacy-container">
        <style>{styles}</style>

        {/* BODY */}
        <div className="page" ref={pageRef}>
          {/* SIDEBAR */}
          <aside className="toc" ref={tocRef}>
            <div className="toc-label">Contents</div>
            <ul className="toc-list">
              <li>
                <a href="#s1">
                  <span className="toc-num">01</span> Introduction
                </a>
              </li>
              <li>
                <a href="#s2">
                  <span className="toc-num">02</span> Definitions
                </a>
              </li>
              <li>
                <a href="#s3">
                  <span className="toc-num">03</span> Information We Collect
                </a>
              </li>
              <li>
                <a href="#s4">
                  <span className="toc-num">04</span> How We Collect
                </a>
              </li>
              <li>
                <a href="#s5">
                  <span className="toc-num">05</span> Legal Basis
                </a>
              </li>
              <li>
                <a href="#s6">
                  <span className="toc-num">06</span> How We Use Data
                </a>
              </li>
              <li>
                <a href="#s7">
                  <span className="toc-num">07</span> Sharing of Information
                </a>
              </li>
              <li>
                <a href="#s8">
                  <span className="toc-num">08</span> Payment Processing
                </a>
              </li>
              <li>
                <a href="#s9">
                  <span className="toc-num">09</span> Driver Verification
                </a>
              </li>
              <li>
                <a href="#s10">
                  <span className="toc-num">10</span> Ride Safety Features
                </a>
              </li>
              <li>
                <a href="#s11">
                  <span className="toc-num">11</span> Data Retention
                </a>
              </li>
              <li>
                <a href="#s12">
                  <span className="toc-num">12</span> Data Security
                </a>
              </li>
              <li>
                <a href="#s13">
                  <span className="toc-num">13</span> International Transfers
                </a>
              </li>
              <li>
                <a href="#s14">
                  <span className="toc-num">14</span> Your Rights
                </a>
              </li>
              <li>
                <a href="#s15">
                  <span className="toc-num">15</span> Marketing
                </a>
              </li>
              <li>
                <a href="#s16">
                  <span className="toc-num">16</span> Children's Privacy
                </a>
              </li>
              <li>
                <a href="#s17">
                  <span className="toc-num">17</span> Cookies & Analytics
                </a>
              </li>
              <li>
                <a href="#s18">
                  <span className="toc-num">18</span> Policy Changes
                </a>
              </li>
              <li>
                <a href="#s19">
                  <span className="toc-num">19</span> Contact Us
                </a>
              </li>
            </ul>
          </aside>

          {/* MAIN CONTENT */}
          <main className="content">
            <div className="preamble">
              <strong>Important notice.</strong> This Privacy Policy is a
              binding legal document governing the collection, processing,
              storage, sharing, and protection of personal data by To Go
              Mobility Systems Ltd. By accessing or using the To Go platform —
              including through WhatsApp, our mobile applications, website, or
              any affiliated service — you acknowledge that you have read,
              understood, and agreed to the terms of this Privacy Policy. If you
              do not agree, you must discontinue use of the platform
              immediately.
            </div>

            {/* 1. INTRODUCTION */}
            <div className="policy-section" id="s1">
              <div className="section-num">Section 01</div>
              <h2 className="privacy-h2">Introduction</h2>

              <p className="privacy-p">
                To Go Mobility Systems Ltd (<strong>"To Go"</strong>,{" "}
                <strong>"we"</strong>, <strong>"us"</strong>, or{" "}
                <strong>"our"</strong>), a company incorporated under the laws
                of the Federal Republic of Nigeria with registration number RC
                8524187, operates a Public Transportation-as-a-Service (PTaaS)
                platform that connects passengers, NYSC corps members, tourists,
                event attendees, drivers, transport operators, tour operators,
                tour guides, and event organizers across Nigerian cities.
              </p>

              <p className="privacy-p">
                To Go operates primarily through the WhatsApp Business Platform,
                supported by mobile applications available on the Google Play
                Store and Apple App Store, a web platform accessible at
                www.togomobility.com, and associated digital infrastructure.
              </p>

              <p className="privacy-p">
                We are committed to protecting the personal data of every
                individual who interacts with our platform. This Privacy Policy
                sets out, in full compliance with the Nigeria Data Protection
                Act (NDPA) 2023, how we collect, use, store, disclose, and
                protect personal data in connection with our services.
              </p>

              <p className="privacy-p">
                This Privacy Policy also satisfies the disclosure requirements
                of the Meta WhatsApp Business Platform, Paystack payment
                infrastructure, the Nigeria Data Protection Commission (NDPC),
                and the expectations of our corporate partners, investors, event
                organizers, and tour operators.
              </p>

              <p className="privacy-p">
                This policy applies to all users of To Go services, including
                passengers, drivers, tour operators, tour guides, event
                organizers, fleet operators, and any other party whose personal
                data is processed by To Go in connection with our operations.
              </p>
            </div>

            {/* 2. DEFINITIONS */}
            <div className="policy-section" id="s2">
              <div className="section-num">Section 02</div>
              <h2 className="privacy-h2">Definitions</h2>
              <p className="privacy-p">
                The following definitions apply throughout this Privacy Policy:
              </p>

              <div className="def-grid">
                <div className="def-term">Controller</div>
                <div className="def-body">
                  To Go Mobility Systems Ltd, which determines the purposes and
                  means of processing personal data collected through the
                  platform.
                </div>

                <div className="def-term">Data Subject</div>
                <div className="def-body">
                  Any identified or identifiable natural person whose personal
                  data is processed by To Go, including passengers, drivers,
                  tour operators, event organizers, and other users.
                </div>

                <div className="def-term">Personal Data</div>
                <div className="def-body">
                  Any information relating to an identified or identifiable
                  natural person, including name, phone number, email address,
                  location data, ride history, payment records, and biometric or
                  identity verification data.
                </div>

                <div className="def-term">Processing</div>
                <div className="def-body">
                  Any operation performed on personal data, whether or not by
                  automated means, including collection, recording, storage,
                  use, disclosure, transmission, or deletion.
                </div>

                <div className="def-term">Sensitive Personal Data</div>
                <div className="def-body">
                  Personal data revealing racial or ethnic origin, political
                  opinions, religious beliefs, biometric data used for
                  identification, health data, or financial account information.
                  To Go handles such data with heightened controls.
                </div>

                <div className="def-term">Platform</div>
                <div className="def-body">
                  The To Go mobility and transportation system, operated through
                  WhatsApp, mobile applications (Android/iOS), the website
                  www.togomobility.com, and associated digital tools.
                </div>

                <div className="def-term">Passenger</div>
                <div className="def-body">
                  Any individual who uses the platform to book, pay for, or
                  receive transportation services, including daily commuters,
                  NYSC corps members, event attendees, and tourists.
                </div>

                <div className="def-term">Driver / Transport Partner</div>
                <div className="def-body">
                  Any individual or entity registered on the platform to provide
                  transportation services, including private car owners, fleet
                  operators, tour operators, and transport companies.
                </div>

                <div className="def-term">NDPA</div>
                <div className="def-body">
                  The Nigeria Data Protection Act 2023, the primary legislation
                  governing the protection of personal data in Nigeria.
                </div>

                <div className="def-term">NDPC</div>
                <div className="def-body">
                  The Nigeria Data Protection Commission, the regulatory body
                  responsible for enforcing the NDPA 2023.
                </div>

                <div className="def-term">Third Party</div>
                <div className="def-body">
                  Any natural or legal person, public authority, agency, or body
                  other than To Go, the Data Subject, or persons who have
                  authority to process data under To Go's direct instruction.
                </div>

                <div className="def-term">Consent</div>
                <div className="def-body">
                  A freely given, specific, informed, and unambiguous indication
                  by the Data Subject, by statement or clear affirmative action,
                  signifying agreement to the processing of personal data
                  relating to them.
                </div>
              </div>
            </div>

            {/* 3. INFORMATION WE COLLECT */}
            <div className="policy-section" id="s3">
              <div className="section-num">Section 03</div>
              <h2 className="privacy-h2">Information We Collect</h2>

              <h3 className="privacy-h3">3.1 Passenger Data</h3>
              <p className="privacy-p">
                When you register or interact with the platform as a passenger,
                event attendee, tourist, daily commuter, or NYSC corps member,
                we collect the following categories of personal data:
              </p>
              <ul className="privacy-ul">
                <li>Full name (surname and given names)</li>
                <li>
                  Phone number (captured automatically from WhatsApp metadata or
                  provided manually)
                </li>
                <li>Email address</li>
                <li>Home address</li>
                <li>Emergency contact name and phone number</li>
                <li>
                  Pickup and drop-off locations (bus stop, landmark, or address)
                </li>
                <li>
                  Ride history, including trip dates, times, routes, and
                  destinations
                </li>
                <li>
                  Payment records, transaction references, and booking
                  confirmation identifiers
                </li>
                <li>
                  OTP (one-time password) verification logs and session
                  identifiers
                </li>
                <li>
                  Passenger role type (event attendee, tourist, daily passenger,
                  or NYSC corps member)
                </li>
                <li>Customer support communications and dispute records</li>
              </ul>

              <h3 className="privacy-h3">
                3.2 Driver and Transport Partner Data
              </h3>
              <p className="privacy-p">
                When you register as a driver, transport partner, fleet
                operator, tour operator, tour guide, or event organizer on the
                platform, we collect:
              </p>
              <ul className="privacy-ul">
                <li>Full name</li>
                <li>Phone number and email address</li>
                <li>
                  Government-issued identity document (National Identification
                  Number / NIN or equivalent)
                </li>
                <li>Driver's licence number and classification</li>
                <li>Vehicle type, make, model, and year</li>
                <li>Vehicle plate number and registration details</li>
                <li>Vehicle photographs</li>
                <li>Coverage area and operational routes</li>
                <li>
                  Bank account name, number, and bank name (for payment
                  settlement)
                </li>
                <li>
                  Earnings records, payout history, and commission records
                </li>
                <li>Ride fulfilment records and trip history</li>
                <li>Approval status and verification records</li>
              </ul>

              <h3 className="privacy-h3">3.3 Technical and Device Data</h3>
              <p className="privacy-p">
                When you interact with the platform through any channel, we may
                automatically collect:
              </p>
              <ul className="privacy-ul">
                <li>Device type and operating system information</li>
                <li>WhatsApp account identifiers and session metadata</li>
                <li>
                  IP address and approximate geographic location derived from IP
                </li>
                <li>App version, browser type, and usage session logs</li>
                <li>Error logs and diagnostic data for platform improvement</li>
              </ul>

              <h3 className="privacy-h3">3.4 Payment and Transaction Data</h3>
              <ul className="privacy-ul">
                <li>Transaction amounts and fare breakdowns</li>
                <li>Payment references and Paystack transaction identifiers</li>
                <li>Payment method type (card, bank transfer, wallet, USSD)</li>
                <li>Settlement records and commission calculations</li>
                <li>Refund and dispute records</li>
              </ul>

              <div className="callout">
                <strong>Important.</strong> To Go does not store full card
                numbers, CVV codes, or sensitive authentication data. All card
                processing is handled directly by Paystack, a PCI-DSS compliant
                payment processor. To Go receives only payment confirmation
                tokens and transaction status notifications.
              </div>

              <h3 className="privacy-h3">3.5 Communications Data</h3>
              <ul className="privacy-ul">
                <li>
                  Messages sent to To Go through WhatsApp, email, or in-app
                  channels for customer support
                </li>
                <li>Feedback and ratings submitted after ride completion</li>
                <li>Dispute and complaint communications</li>
              </ul>
            </div>

            {/* 4. HOW WE COLLECT */}
            <div className="policy-section" id="s4">
              <div className="section-num">Section 04</div>
              <h2 className="privacy-h2">How We Collect Information</h2>

              <h3 className="privacy-h3">4.1 Directly from You</h3>
              <p className="privacy-p">
                We collect personal data directly when you:
              </p>
              <ul className="privacy-ul">
                <li>
                  Register as a passenger, driver, tour operator, tour guide, or
                  event organizer on the platform
                </li>
                <li>
                  Complete onboarding flows through our WhatsApp agentic system
                </li>
                <li>Book a ride, tour, or event transportation service</li>
                <li>
                  Submit identity verification documents during driver
                  registration
                </li>
                <li>Make or receive payments through the platform</li>
                <li>Contact our customer support team</li>
                <li>Submit feedback or ratings</li>
              </ul>

              <h3 className="privacy-h3">4.2 Automatically</h3>
              <p className="privacy-p">
                Certain data is collected automatically when you interact with
                our digital infrastructure, including device identifiers,
                session data, IP address, and platform usage patterns.
              </p>

              <h3 className="privacy-h3">4.3 From Third Parties</h3>
              <p className="privacy-p">We may receive personal data from:</p>
              <ul className="privacy-ul">
                <li>
                  Paystack, for payment confirmation and transaction
                  verification
                </li>
                <li>
                  The Meta WhatsApp Business Platform, for messaging metadata
                  and account identifiers
                </li>
                <li>
                  Identity verification services, for NIN/BVN validation where
                  applicable
                </li>
                <li>
                  Event organizers and tour operators who refer participants to
                  our platform
                </li>
              </ul>
            </div>

            {/* 5. LEGAL BASIS */}
            <div className="policy-section" id="s5">
              <div className="section-num">Section 05</div>
              <h2 className="privacy-h2">Legal Basis for Processing</h2>

              <p className="privacy-p">
                Under the Nigeria Data Protection Act 2023, To Go processes
                personal data on the following lawful bases:
              </p>

              <h3 className="privacy-h3">5.1 Performance of a Contract</h3>
              <p className="privacy-p">
                We process personal data where such processing is necessary to
                perform services you have requested or to enter into a contract
                with you. This includes:
              </p>
              <ul className="privacy-ul">
                <li>Creating and managing your passenger or driver account</li>
                <li>
                  Matching passengers with available drivers along selected
                  routes
                </li>
                <li>
                  Processing ride bookings and coordinating trip logistics
                </li>
                <li>Processing payments and generating receipts</li>
                <li>Settling earnings to drivers and transport partners</li>
              </ul>

              <h3 className="privacy-h3">5.2 Consent</h3>
              <p className="privacy-p">
                Where we rely on consent as a legal basis, we will request your
                explicit consent before processing. Consent-based processing
                includes:
              </p>
              <ul className="privacy-ul">
                <li>
                  Sending promotional messages, newsletters, and marketing
                  communications
                </li>
                <li>
                  Processing data for purposes beyond those necessary for
                  platform operation
                </li>
                <li>
                  Sharing your data with third-party partners for
                  non-operational purposes
                </li>
              </ul>
              <p className="privacy-p">
                You may withdraw your consent at any time without affecting the
                lawfulness of processing prior to withdrawal.
              </p>

              <h3 className="privacy-h3">5.3 Legitimate Interests</h3>
              <p className="privacy-p">
                We process personal data where it is necessary for our
                legitimate business interests, provided those interests are not
                overridden by your fundamental rights. This includes:
              </p>
              <ul className="privacy-ul">
                <li>Fraud prevention and platform security monitoring</li>
                <li>Dispute resolution and customer support operations</li>
                <li>
                  Improving and optimising platform performance and user
                  experience
                </li>
                <li>
                  Conducting internal analytics and service quality monitoring
                </li>
              </ul>

              <h3 className="privacy-h3">5.4 Legal Obligation</h3>
              <p className="privacy-p">
                We process personal data where required by applicable Nigerian
                law, including:
              </p>
              <ul className="privacy-ul">
                <li>
                  Maintaining financial records for tax and regulatory
                  compliance
                </li>
                <li>
                  Responding to lawful orders from courts, regulatory bodies, or
                  law enforcement
                </li>
                <li>
                  Complying with the Nigeria Data Protection Act 2023 and NDPC
                  directives
                </li>
                <li>
                  Complying with Central Bank of Nigeria (CBN) payment
                  regulations
                </li>
              </ul>
            </div>

            {/* 6. HOW WE USE DATA */}
            <div className="policy-section" id="s6">
              <div className="section-num">Section 06</div>
              <h2 className="privacy-h2">How We Use Information</h2>

              <h3 className="privacy-h3">6.1 Passenger Operations</h3>
              <ul className="privacy-ul">
                <li>Create, maintain, and manage your passenger account</li>
                <li>
                  Verify your identity and phone number through OTP
                  authentication
                </li>
                <li>Process ride booking requests and route selections</li>
                <li>
                  Match you with available drivers based on route, vehicle type,
                  and schedule
                </li>
                <li>Coordinate pickup and drop-off logistics</li>
                <li>Process payments and issue digital receipts</li>
                <li>
                  Send booking confirmations, ride updates, and arrival
                  notifications
                </li>
                <li>
                  Support multi-day trip coordination for events and tourism
                  experiences
                </li>
                <li>Process returns and refunds where applicable</li>
              </ul>

              <h3 className="privacy-h3">
                6.2 Driver and Transport Partner Operations
              </h3>
              <ul className="privacy-ul">
                <li>
                  Process driver registration and verify submitted documentation
                </li>
                <li>
                  Manage route assignment and driver-to-passenger matching
                </li>
                <li>
                  Calculate and process driver earnings, commissions, and
                  settlements
                </li>
                <li>Notify drivers of ride requests and booking assignments</li>
                <li>Monitor fulfilment rates and service quality</li>
                <li>
                  Facilitate dispute resolution between drivers and passengers
                </li>
              </ul>

              <h3 className="privacy-h3">6.3 Platform Safety and Integrity</h3>
              <ul className="privacy-ul">
                <li>Detect, prevent, and investigate fraudulent activity</li>
                <li>Monitor for suspicious patterns or platform abuse</li>
                <li>Verify identity of drivers and passengers for safety</li>
                <li>Manage and resolve service disputes</li>
                <li>
                  Maintain booking records for accountability and audit purposes
                </li>
              </ul>

              <h3 className="privacy-h3">6.4 Platform Improvement</h3>
              <ul className="privacy-ul">
                <li>
                  Analyse usage patterns to improve service design and
                  operational efficiency
                </li>
                <li>
                  Develop new features, services, and transportation routes
                </li>
                <li>
                  Generate anonymised or aggregated mobility data for business
                  intelligence
                </li>
                <li>
                  Conduct quality monitoring across driver fulfilment and
                  passenger experience
                </li>
              </ul>

              <h3 className="privacy-h3">
                6.5 Legal and Regulatory Compliance
              </h3>
              <ul className="privacy-ul">
                <li>
                  Maintain financial records required under Nigerian tax and
                  accounting law
                </li>
                <li>
                  Respond to regulatory inquiries from the NDPC, CBN, or other
                  authorities
                </li>
                <li>
                  Enforce our Terms of Service and contractual obligations
                </li>
                <li>
                  Support legal proceedings and dispute resolution where
                  required
                </li>
              </ul>
            </div>

            {/* 7. SHARING OF INFORMATION */}
            <div className="policy-section" id="s7">
              <div className="section-num">Section 07</div>
              <h2 className="privacy-h2">Sharing of Information</h2>

              <p className="privacy-p">
                To Go does not sell, rent, or trade your personal data to any
                third party. We share personal data only in the limited
                circumstances described below, and only to the extent necessary
                for the stated purpose.
              </p>

              <h3 className="privacy-h3">7.1 Between Passengers and Drivers</h3>
              <p className="privacy-p">
                To facilitate ride coordination and ensure passenger safety,
                limited personal data is shared between matched passengers and
                drivers. Specifically:
              </p>
              <ul className="privacy-ul">
                <li>
                  Passengers receive: driver's first name, vehicle type, plate
                  number, and estimated arrival time
                </li>
                <li>
                  Drivers receive: passenger's first name, pickup location,
                  drop-off location, and booking reference
                </li>
                <li>
                  Both parties may communicate via WhatsApp calls and messages
                  where enabled
                </li>
                <li>
                  Full personal contact details are not disclosed beyond what is
                  operationally necessary
                </li>
              </ul>

              <h3 className="privacy-h3">7.2 Payment Providers</h3>
              <p className="privacy-p">
                We share transaction-related data with Paystack (paystack.com)
                to process payments, verify transactions, and settle funds.
                Paystack processes payment data under its own Privacy Policy and
                operates in compliance with applicable financial regulation and
                PCI-DSS standards.
              </p>

              <h3 className="privacy-h3">
                7.3 WhatsApp Business Platform (Meta)
              </h3>
              <p className="privacy-p">
                Our platform operates on the Meta WhatsApp Business API.
                Interactions through WhatsApp are subject to Meta's Privacy
                Policy. We disclose account identifiers and session data to Meta
                as necessary for message delivery, OTP verification, and
                platform operation. We do not share personal data with Meta
                beyond what is technically required for service delivery.
              </p>

              <h3 className="privacy-h3">
                7.4 Mobility and Operational Partners
              </h3>
              <p className="privacy-p">
                We share limited data with our operational partners, including:
              </p>
              <ul className="privacy-ul">
                <li>
                  Tour operators and tour guides: passenger booking reference,
                  travel date, and pickup details for coordinated tourism
                  experiences
                </li>
                <li>
                  Event organizers: aggregate participant count and logistics
                  coordination data
                </li>
                <li>
                  Fleet management partners: route and vehicle utilisation data
                  for operational reporting
                </li>
                <li>
                  NYSC transportation coordinators: corper identity and route
                  allocation where applicable
                </li>
              </ul>
              <p className="privacy-p">
                In all cases, only the minimum necessary personal data is
                shared, and our partners are required to handle that data in
                accordance with applicable law.
              </p>

              <h3 className="privacy-h3">
                7.5 Regulatory and Law Enforcement Authorities
              </h3>
              <p className="privacy-p">
                We may disclose personal data to regulatory bodies, courts, law
                enforcement agencies, or government authorities where we are
                legally required to do so, or where disclosure is necessary to
                protect the rights, property, or safety of To Go, our users, or
                the public.
              </p>

              <h3 className="privacy-h3">7.6 Corporate Transactions</h3>
              <p className="privacy-p">
                In the event of a merger, acquisition, restructuring, asset
                sale, or financing of To Go, personal data may be transferred to
                the relevant third parties as part of that transaction, subject
                to equivalent privacy protections and notification to affected
                users where required by law.
              </p>

              <h3 className="privacy-h3">
                7.7 Service Providers and Processors
              </h3>
              <p className="privacy-p">
                We engage trusted third-party service providers to support our
                operations, including cloud hosting providers, communication
                platforms, identity verification services, and analytics tools.
                These providers are authorised to process personal data only on
                our instructions and in accordance with applicable data
                protection law. We maintain data processing agreements with all
                such providers.
              </p>
            </div>

            {/* 8. PAYMENT PROCESSING */}
            <div className="policy-section" id="s8">
              <div className="section-num">Section 08</div>
              <h2 className="privacy-h2">Payment Processing</h2>

              <p className="privacy-p">
                All payment transactions on the To Go platform are processed
                through Paystack, a licensed payment solution provider regulated
                under applicable Nigerian financial laws and certified to
                PCI-DSS standards.
              </p>

              <h3 className="privacy-h3">8.1 What We Collect</h3>
              <p className="privacy-p">
                In connection with payment processing, To Go collects and
                retains:
              </p>
              <ul className="privacy-ul">
                <li>Transaction amounts and fare breakdowns</li>
                <li>
                  Paystack transaction reference identifiers and webhook
                  confirmation data
                </li>
                <li>Payment status (successful, pending, or failed)</li>
                <li>Date and time of transactions</li>
                <li>
                  Settlement records for driver and transport partner payouts
                </li>
              </ul>

              <h3 className="privacy-h3">8.2 What We Do Not Store</h3>
              <p className="privacy-p">
                To Go does not collect, store, or have access to:
              </p>
              <ul className="privacy-ul">
                <li>Full debit or credit card numbers</li>
                <li>Card verification values (CVV/CVC)</li>
                <li>Card expiry dates</li>
                <li>Bank account PINs or internet banking credentials</li>
              </ul>

              <h3 className="privacy-h3">8.3 Revenue Distribution</h3>
              <p className="privacy-p">
                The platform automatically calculates and distributes payments
                according to the following default model: 90% to the driver or
                transport partner, and 10% retained by To Go as a platform
                commission, in addition to a 5% service charge applied to the
                passenger booking. Revenue split logic is recorded transparently
                in our financial systems and disclosed to all relevant parties.
              </p>

              <h3 className="privacy-h3">8.4 Fraud Prevention</h3>
              <p className="privacy-p">
                We use transaction data and pattern analysis to detect and
                prevent fraudulent payment activity. This processing is
                conducted on the basis of our legitimate interest in maintaining
                platform integrity and protecting our users.
              </p>
            </div>

            {/* 9. DRIVER VERIFICATION */}
            <div className="policy-section" id="s9">
              <div className="section-num">Section 09</div>
              <h2 className="privacy-h2">Driver Verification</h2>

              <p className="privacy-p">
                To protect the safety and trust of all platform users, To Go
                operates a mandatory driver verification process before any
                driver is activated on the platform.
              </p>

              <h3 className="privacy-h3">
                9.1 Data Collected for Verification
              </h3>
              <ul className="privacy-ul">
                <li>
                  Government-issued identity document (National Identification
                  Number / NIN or equivalent)
                </li>
                <li>Driver's licence (number, class, and expiry date)</li>
                <li>Vehicle registration documents</li>
                <li>
                  Vehicle photographs (exterior, interior, and plate number)
                </li>
                <li>
                  Proof of vehicle ownership or authorised operator status
                </li>
                <li>Bank account details for settlement verification</li>
              </ul>

              <h3 className="privacy-h3">9.2 Verification Process</h3>
              <p className="privacy-p">
                All submitted documentation is reviewed by our operations and
                compliance team. Drivers are assigned a status of "Pending
                Approval" upon registration and remain ineligible to receive
                ride requests until their account is approved. Approval
                decisions, rejections, and requests for additional information
                are communicated to the driver via WhatsApp.
              </p>

              <h3 className="privacy-h3">9.3 Purpose and Legal Basis</h3>
              <p className="privacy-p">
                Driver verification data is processed on the basis of contract
                performance (to establish and maintain the driver's service
                agreement with To Go) and legitimate interest (to ensure
                passenger safety and platform integrity). Verification data is
                retained in accordance with our data retention schedule in
                Section 11.
              </p>
            </div>

            {/* 10. RIDE SAFETY FEATURES */}
            <div className="policy-section" id="s10">
              <div className="section-num">Section 10</div>
              <h2 className="privacy-h2">Ride Safety Features</h2>

              <p className="privacy-p">
                To Go implements the following safety features that involve the
                use of personal data:
              </p>

              <h3 className="privacy-h3">10.1 OTP Verification</h3>
              <p className="privacy-p">
                One-time passwords are used to verify passenger identity at
                registration and, where applicable, to confirm ride completion.
                OTP logs are retained for security and dispute resolution
                purposes.
              </p>

              <h3 className="privacy-h3">10.2 Booking Identifiers</h3>
              <p className="privacy-p">
                Each ride booking is assigned a unique booking reference ID that
                links the passenger, driver, route, and payment record. This
                identifier is used to manage the ride lifecycle, resolve
                disputes, and generate receipts.
              </p>

              <h3 className="privacy-h3">10.3 Emergency Contact Information</h3>
              <p className="privacy-p">
                Passengers are requested to provide an emergency contact. This
                information is held securely and used only in safety-critical
                situations at the discretion of the platform.
              </p>

              <h3 className="privacy-h3">
                10.4 Driver and Vehicle Identity Sharing
              </h3>
              <p className="privacy-p">
                Upon ride confirmation, passengers receive the driver's name,
                vehicle type, and plate number. This information is shared for
                the sole purpose of enabling the passenger to identify and
                safely board their assigned vehicle.
              </p>

              <h3 className="privacy-h3">10.5 Escrow Payment Model</h3>
              <p className="privacy-p">
                All ride payments are processed and held in escrow before the
                ride commences. Funds are released to the driver only upon
                confirmation of ride completion by both the passenger and the
                driver. This model protects both parties and reduces financial
                dispute risk.
              </p>
            </div>

            {/* 11. DATA RETENTION */}
            <div className="policy-section" id="s11">
              <div className="section-num">Section 11</div>
              <h2 className="privacy-h2">Data Retention</h2>

              <p className="privacy-p">
                To Go retains personal data only for as long as necessary to
                fulfil the purposes for which it was collected, or as required
                by applicable law. The following retention schedule applies:
              </p>

              <table className="ret-table">
                <thead>
                  <tr>
                    <th>Data Category</th>
                    <th>Retention Period</th>
                    <th>Basis</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Active account data (passenger and driver)</td>
                    <td>Duration of account activity</td>
                    <td>Contract performance</td>
                  </tr>
                  <tr>
                    <td>Completed ride records</td>
                    <td>7 years from date of completion</td>
                    <td>
                      Financial reporting, fraud prevention, legal obligation
                    </td>
                  </tr>
                  <tr>
                    <td>Payment and transaction records</td>
                    <td>7 years from date of transaction</td>
                    <td>Nigerian financial and tax law compliance</td>
                  </tr>
                  <tr>
                    <td>Driver verification documents</td>
                    <td>5 years from last active date or deregistration</td>
                    <td>Legal obligation and legitimate interest</td>
                  </tr>
                  <tr>
                    <td>OTP verification logs</td>
                    <td>12 months from date of generation</td>
                    <td>Security and fraud prevention</td>
                  </tr>
                  <tr>
                    <td>Customer support communications</td>
                    <td>3 years from date of communication</td>
                    <td>Dispute resolution and legitimate interest</td>
                  </tr>
                  <tr>
                    <td>Marketing consent records</td>
                    <td>Until consent is withdrawn, then 3 years</td>
                    <td>NDPA compliance and legal evidence</td>
                  </tr>
                  <tr>
                    <td>Deleted account data</td>
                    <td>
                      Anonymised or deleted within 90 days of account deletion
                      request, unless retention is legally required
                    </td>
                    <td>NDPA Data Subject rights</td>
                  </tr>
                  <tr>
                    <td>Technical and device logs</td>
                    <td>12 months</td>
                    <td>Platform security and diagnostics</td>
                  </tr>
                </tbody>
              </table>

              <p className="privacy-p">
                Upon expiry of the applicable retention period, personal data
                will be securely deleted or anonymised so that it can no longer
                be linked to an identifiable individual.
              </p>
            </div>

            {/* 12. DATA SECURITY */}
            <div className="policy-section" id="s12">
              <div className="section-num">Section 12</div>
              <h2 className="privacy-h2">Data Security</h2>

              <p className="privacy-p">
                To Go implements appropriate technical and organisational
                measures to protect personal data against unauthorised access,
                accidental loss, destruction, alteration, or disclosure.
              </p>

              <h3 className="privacy-h3">12.1 Technical Security Measures</h3>
              <ul className="privacy-ul">
                <li>
                  Encryption of personal data in transit and at rest using
                  industry-standard protocols
                </li>
                <li>
                  Secure cloud infrastructure with access controls and
                  role-based permissions
                </li>
                <li>
                  OTP-based authentication for account access and ride
                  completion
                </li>
                <li>
                  Regular security assessments and vulnerability monitoring
                </li>
                <li>Secure API architecture for third-party integrations</li>
              </ul>

              <h3 className="privacy-h3">12.2 Identity and Access Controls</h3>
              <ul className="privacy-ul">
                <li>
                  Internal access to personal data is restricted to authorised
                  personnel on a need-to-know basis
                </li>
                <li>
                  All staff and contractors with access to personal data are
                  bound by confidentiality obligations
                </li>
                <li>
                  Admin access to platform data is subject to multi-factor
                  authentication
                </li>
              </ul>

              <h3 className="privacy-h3">12.3 Payment Security</h3>
              <ul className="privacy-ul">
                <li>
                  Card and payment data is processed exclusively by Paystack
                  under PCI-DSS compliance
                </li>
                <li>
                  Payment webhooks and confirmations are verified before
                  processing
                </li>
                <li>
                  Transaction fraud monitoring is active on all payment flows
                </li>
              </ul>

              <h3 className="privacy-h3">12.4 Data Breach Response</h3>
              <p className="privacy-p">
                In the event of a personal data breach that is likely to result
                in a risk to the rights and freedoms of Data Subjects, To Go
                will notify the Nigeria Data Protection Commission within 72
                hours of becoming aware of the breach, in accordance with the
                NDPA 2023. Affected Data Subjects will be notified without undue
                delay where the breach is likely to result in high risk to their
                rights.
              </p>

              <p className="privacy-p">
                Notwithstanding the security measures described above, no
                digital system can be guaranteed to be fully secure. Users are
                encouraged to maintain the confidentiality of their account
                credentials and to report any suspected unauthorised access
                immediately to privacy@togomobility.com.
              </p>
            </div>

            {/* 13. INTERNATIONAL TRANSFERS */}
            <div className="policy-section" id="s13">
              <div className="section-num">Section 13</div>
              <h2 className="privacy-h2">International Data Transfers</h2>

              <p className="privacy-p">
                To Go's primary operations are based in Nigeria. However,
                certain technology service providers we engage — including cloud
                infrastructure providers and the Meta WhatsApp Business Platform
                — may process or store data on servers located outside Nigeria.
              </p>

              <p className="privacy-p">
                Where personal data is transferred outside Nigeria, To Go
                ensures that appropriate safeguards are in place in accordance
                with the NDPA 2023, including:
              </p>
              <ul className="privacy-ul">
                <li>
                  Transfers to countries or organisations that provide an
                  adequate level of data protection
                </li>
                <li>
                  Standard contractual clauses approved by or consistent with
                  the requirements of the NDPC
                </li>
                <li>
                  Use of certified third-party processors that maintain
                  compliant data protection practices
                </li>
              </ul>

              <p className="privacy-p">
                By using the To Go platform, you acknowledge that your personal
                data may be transferred to, stored, or processed in countries
                outside Nigeria, and you consent to such transfers where we have
                implemented the appropriate safeguards described above.
              </p>
            </div>

            {/* 14. USER RIGHTS */}
            <div className="policy-section" id="s14">
              <div className="section-num">Section 14</div>
              <h2 className="privacy-h2">Your Rights Under the NDPA 2023</h2>

              <p className="privacy-p">
                Under the Nigeria Data Protection Act 2023, you have the
                following rights in relation to your personal data. To exercise
                any of these rights, please contact us using the details in
                Section 19.
              </p>

              <div className="rights-grid">
                <div className="right-cell">
                  <div className="right-cell-title">Right of Access</div>
                  <p>
                    You have the right to request a copy of the personal data we
                    hold about you and information about how we process it.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">Right to Rectification</div>
                  <p>
                    You have the right to request that we correct any inaccurate
                    or incomplete personal data we hold about you.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">Right to Erasure</div>
                  <p>
                    You have the right to request deletion of your personal data
                    where it is no longer necessary for the purposes for which
                    it was collected, subject to our legal retention
                    obligations.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">
                    Right to Restrict Processing
                  </div>
                  <p>
                    You have the right to request that we limit the processing
                    of your personal data in certain circumstances, such as
                    where you contest its accuracy.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">
                    Right to Data Portability
                  </div>
                  <p>
                    Where processing is based on consent or contract and carried
                    out by automated means, you have the right to receive your
                    personal data in a structured, commonly used, and
                    machine-readable format.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">
                    Right to Withdraw Consent
                  </div>
                  <p>
                    Where we rely on consent as the legal basis for processing,
                    you have the right to withdraw that consent at any time
                    without affecting the lawfulness of prior processing.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">Right to Object</div>
                  <p>
                    You have the right to object to processing based on
                    legitimate interests or for direct marketing purposes.
                  </p>
                </div>
                <div className="right-cell">
                  <div className="right-cell-title">Right to Complain</div>
                  <p>
                    If you are dissatisfied with how we handle your personal
                    data, you have the right to lodge a complaint with the
                    Nigeria Data Protection Commission (NDPC) at
                    www.ndpc.gov.ng.
                  </p>
                </div>
              </div>

              <p className="privacy-p">
                We will respond to all verified data rights requests within 30
                days of receipt. Where a request is complex or numerous, we may
                extend this period by a further 60 days, in which case we will
                notify you of the extension and the reasons for it.
              </p>

              <p className="privacy-p">
                We reserve the right to verify your identity before processing
                any data rights request to protect against unauthorised access
                to personal data.
              </p>
            </div>

            {/* 15. MARKETING */}
            <div className="policy-section" id="s15">
              <div className="section-num">Section 15</div>
              <h2 className="privacy-h2">Marketing Communications</h2>

              <p className="privacy-p">
                With your consent, To Go may send you promotional messages,
                service updates, new feature announcements, and offers relating
                to our transportation and mobility services via WhatsApp, SMS,
                or email.
              </p>

              <p className="privacy-p">
                You may withdraw your consent to marketing communications at any
                time by:
              </p>
              <ul className="privacy-ul">
                <li>
                  Replying "STOP" to any WhatsApp marketing message from To Go
                </li>
                <li>
                  Sending an email to privacy@togomobility.com with the subject
                  line "Unsubscribe"
                </li>
                <li>
                  Updating your communication preferences through your account
                  settings
                </li>
              </ul>

              <p className="privacy-p">
                Withdrawal of marketing consent does not affect your ability to
                use the platform or receive transactional communications
                necessary for service delivery, such as booking confirmations,
                OTPs, and receipts.
              </p>
            </div>

            {/* 16. CHILDREN'S PRIVACY */}
            <div className="policy-section" id="s16">
              <div className="section-num">Section 16</div>
              <h2 className="privacy-h2">Children's Privacy</h2>

              <p className="privacy-p">
                The To Go platform is not intended for use by individuals under
                the age of 18. We do not knowingly collect personal data from
                persons under 18 years of age without the consent of a parent or
                legal guardian.
              </p>

              <p className="privacy-p">
                All users must be at least 18 years of age to register as a
                passenger or driver on the platform. By registering, you confirm
                that you are at least 18 years old or have obtained verifiable
                parental or guardian consent where required by applicable law.
              </p>

              <p className="privacy-p">
                If we become aware that we have inadvertently collected personal
                data from a person under the age of 18 without appropriate
                consent, we will take prompt steps to delete that data from our
                systems. If you believe we have collected data from a minor
                without appropriate consent, please contact us immediately at
                privacy@togomobility.com.
              </p>
            </div>

            {/* 17. COOKIES & ANALYTICS */}
            <div className="policy-section" id="s17">
              <div className="section-num">Section 17</div>
              <h2 className="privacy-h2">Cookies and Analytics</h2>

              <h3 className="privacy-h3">17.1 Website Cookies</h3>
              <p className="privacy-p">
                Our website (www.togomobility.com) may use cookies and similar
                tracking technologies to improve user experience, analyse
                traffic patterns, and support platform functionality. Cookies
                are small text files stored on your device by your browser.
              </p>

              <p className="privacy-p">
                We use the following categories of cookies:
              </p>
              <ul className="privacy-ul">
                <li>
                  <strong>Strictly necessary cookies:</strong> Essential for the
                  operation of our website. These cannot be disabled.
                </li>
                <li>
                  <strong>Performance cookies:</strong> Used to analyse how
                  visitors use our website, helping us improve its structure and
                  content.
                </li>
                <li>
                  <strong>Functionality cookies:</strong> Used to remember your
                  preferences and settings.
                </li>
                <li>
                  <strong>Analytics cookies:</strong> Used to collect
                  aggregated, anonymised data about website usage patterns.
                </li>
              </ul>

              <p className="privacy-p">
                You may disable non-essential cookies through your browser
                settings at any time. Note that disabling cookies may affect the
                functionality of certain features on our website.
              </p>

              <h3 className="privacy-h3">17.2 WhatsApp Platform Analytics</h3>
              <p className="privacy-p">
                Interaction data within the WhatsApp platform, including message
                delivery status, response times, and session activity, is
                processed in accordance with Meta's terms and privacy policy. To
                Go uses this data solely to improve our agentic system's
                responsiveness and user experience.
              </p>

              <h3 className="privacy-h3">17.3 Mobile Application Analytics</h3>
              <p className="privacy-p">
                Our mobile applications may collect anonymised usage data, crash
                reports, and performance metrics to improve app stability and
                user experience. This data does not include personally
                identifiable information unless explicitly stated and consented
                to.
              </p>
            </div>

            {/* 18. CHANGES */}
            <div className="policy-section" id="s18">
              <div className="section-num">Section 18</div>
              <h2 className="privacy-h2">Changes to This Privacy Policy</h2>

              <p className="privacy-p">
                To Go reserves the right to update or amend this Privacy Policy
                at any time to reflect changes in our services, applicable law,
                regulatory requirements, or business operations. All changes
                will be effective upon publication of the revised Privacy Policy
                on our website at www.togomobility.com/privacy.
              </p>

              <p className="privacy-p">
                Where changes are material — meaning they significantly alter
                your rights or the way we process your personal data — we will
                provide advance notice of at least 14 days before the changes
                take effect. Notice will be provided through:
              </p>
              <ul className="privacy-ul">
                <li>A WhatsApp notification to all active registered users</li>
                <li>
                  A prominent notice on our website and mobile applications
                </li>
                <li>
                  An email notification to all users with registered email
                  addresses
                </li>
              </ul>

              <p className="privacy-p">
                Your continued use of the platform after the effective date of
                any updated Privacy Policy constitutes your acceptance of the
                revised terms. If you do not accept the revised Privacy Policy,
                you must discontinue use of the platform and may request
                deletion of your account in accordance with Section 14.
              </p>

              <p className="privacy-p">
                We recommend that you review this Privacy Policy periodically to
                remain informed about how we protect your personal data. The
                version number and effective date at the top of this document
                will always reflect the most current version.
              </p>
            </div>

            {/* 19. CONTACT */}
            <div className="policy-section" id="s19">
              <div className="section-num">Section 19</div>
              <h2 className="privacy-h2">Contact Us</h2>

              <p className="privacy-p">
                If you have any questions, concerns, or requests relating to
                this Privacy Policy or the processing of your personal data,
                please contact us using the details below. We are committed to
                responding to all privacy-related inquiries within a reasonable
                time and in compliance with the NDPA 2023.
              </p>

              <div className="contact-card">
                <div className="contact-row">
                  <span className="contact-label">Company Name</span>
                  <span className="contact-value">
                    To Go Mobility Systems Ltd
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">RC Number</span>
                  <span className="contact-value">RC 8524187</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Registered Address</span>
                  <span className="contact-value">
                    2 Seriki Street, Off Odunsi Road, Bariga, Lagos State,
                    Nigeria
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Privacy Contact</span>
                  <span className="contact-value">
                    <a href="mailto:privacy@togomobility.com">
                      privacy@togomobility.com
                    </a>
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">General Partnership</span>
                  <span className="contact-value">
                    <a href="mailto:partnership@togomobility.com">
                      partnership@togomobility.com
                    </a>
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Support Phone</span>
                  <span className="contact-value">+234 802 313 9125</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Website</span>
                  <span className="contact-value">
                    <a
                      href="https://www.togomobility.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.togomobility.com
                    </a>
                  </span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Regulatory Body</span>
                  <span className="contact-value">
                    Nigeria Data Protection Commission (NDPC) —{" "}
                    <a
                      href="https://www.ndpc.gov.ng"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.ndpc.gov.ng
                    </a>
                  </span>
                </div>
              </div>

              <p
                style={{
                  marginTop: "24px",
                  fontSize: "14px",
                  color: "var(--mid)",
                  lineHeight: "1.75",
                }}
              >
                If you are unsatisfied with our response to any privacy concern,
                you have the right to escalate your complaint directly to the
                Nigeria Data Protection Commission (NDPC) at any time.
              </p>
            </div>

            {/* LIMITATION OF LIABILITY */}
            <div className="policy-section">
              <div className="section-num">Supplementary Provision</div>
              <h2 className="privacy-h2">Limitation of Liability</h2>

              <p className="privacy-p">
                To Go implements reasonable and appropriate technical and
                organisational measures to protect personal data. However, no
                digital system or data transmission over the internet can be
                guaranteed to be entirely secure. To the fullest extent
                permitted by applicable Nigerian law, To Go shall not be liable
                for any loss, damage, or harm arising from:
              </p>
              <ul className="privacy-ul">
                <li>
                  Unauthorised access to personal data resulting from user
                  actions, including sharing of login credentials or OTP codes
                </li>
                <li>
                  Data breaches attributable to third-party service providers,
                  including Paystack or Meta, that arise outside of To Go's
                  reasonable control
                </li>
                <li>
                  Force majeure events, including natural disasters,
                  cyberattacks, or acts of government, that compromise platform
                  security despite reasonable precautions
                </li>
                <li>
                  Inaccuracies in personal data resulting from information
                  provided incorrectly by the Data Subject
                </li>
              </ul>

              <p className="privacy-p">
                Nothing in this Privacy Policy limits or excludes To Go's
                liability for fraud, death, or personal injury caused by our
                negligence, or for any other liability that cannot be excluded
                or limited under applicable Nigerian law.
              </p>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
