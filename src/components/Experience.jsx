import React from 'react';

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">06 / Trajectory</div>
      <h2 className="section-title">
        Six years <em>shipping</em> software<br />
        people actually depend on.
      </h2>
      <div className="timeline">
        <div className="tl-item">
          <div className="when">AUG 2022 — PRESENT · GURGAON</div>
          <h3>Ticketmaster</h3>
          <div className="role">Engineer 3 — Full-stack, Microfrontends</div>
          <ul>
            <li>
              Built the <b>Bulk Transfer Flow</b> for multi-event, multi-recipient ticket transfers
              — <b>−45% processing time</b>; recognized with a Certificate of Excellence.
            </li>
            <li>
              Designed the <b>GA Bulk Allocation</b> system using complex seat-mapping logic;
              integrated dynamic <b>3D stadium views</b> with the Maps team.
            </li>
            <li>
              Shipped <b>Add-to-Wallet</b> for Apple/Google in bulk, <b>+15%</b> mobile ticket
              adoption.
            </li>
            <li>
              Cut bundle size and lifted FCP/LCP via{' '}
              <b>code-splitting, lazy hydration, debouncing</b>; refined critical-rendering paths in
              microfrontend shells.
            </li>
            <li>
              Brought core flows to <b>WCAG 2.1 AA</b>; remediated Snyk vulnerabilities across MFEs.
            </li>
            <li>
              Integrated <b>MFA</b> in critical flows (<b>−20%</b> unauthorized access incidents);
              SendGrid SMS/email notifications.
            </li>
            <li>
              Mentored 4 engineers; hardened GitLab CI/CD across staging → pre-prod → production on
              AWS.
            </li>
          </ul>
        </div>

        <div className="tl-item">
          <div className="when">SEP 2019 — JUL 2022 · PUNE</div>
          <h3>Infosys</h3>
          <div className="role">Senior System Engineer — Schwab + DHS Australia</div>
          <ul>
            <li>
              <b>Charles Schwab Bank:</b> built and tuned <b>Spring Boot REST APIs</b> and stored
              procedures powering a Mutual Funds platform for <b>25K+ clients</b>; shipped P&amp;L
              reporting with XLSX export; <b>+25%</b> data-processing throughput via stored procs
              and Unix automation.
            </li>
            <li>
              <b>DHS Australia:</b> Node.js pipeline parsing massive text files into CSVs with
              keyword encoding — <b>−50% processing time</b>; migrated legacy M204 to Node.
            </li>
            <li>
              Built Angular UIs from Figma; shipped REST APIs on Node + Express + MongoDB for
              real-time integrations.
            </li>
            <li>Bamboo CI/CD for streamlined release cycles.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
