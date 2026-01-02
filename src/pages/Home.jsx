import React, { useState } from "react";
import { homeStyles } from "../assets/dummyStyles";

import Header from "../components/Header";
import Hero from "../components/Hero";
import LiveMatch from "../components/LiveMatch";
import UpcomingMatches from "../components/UpcomingMatches";
import MatchDetail from "../components/MatchDetail";
import Footer from "../components/Footer";

export default function Home() {
  const [selectedMatch, setSelectedMatch] = useState(null);

  return (
    <div className={homeStyles.root}>
      {/* Decorative blobs */}
      <div
        className={homeStyles.blob1}
        style={{ background: homeStyles.blob1Gradient }}
      />
      <div
        className={homeStyles.blob2}
        style={{ background: homeStyles.blob2Gradient }}
      />

      {/* Header */}
      <div className={homeStyles.headerContainer}>
        <Header />
      </div>

      {/* Main */}
      <main className={homeStyles.main}>
        {/* HERO */}
        <section className={homeStyles.section}>
          <Hero />
        </section>

        {/* LIVE + QUICK SCORE */}
        <section className={homeStyles.section}>
          <div className={homeStyles.gridSection}>
            {/* Left column */}
            <div className={homeStyles.mainContent}>
              <LiveMatch onSelect={setSelectedMatch} />
            </div>

            {/* Right sidebar (desktop only) */}
            <aside className={homeStyles.sidebar}>
              <div className={homeStyles.sidebarSticky}>
                <div className={homeStyles.quickScoreCard}>
                  <div className={homeStyles.quickScoreHeader}>
                    <div className={homeStyles.quickScoreTitle}>
                      Quick Score
                    </div>
                    <div className={homeStyles.quickScoreStatus}>
                      Live / Selected
                    </div>
                  </div>

                  {!selectedMatch ? (
                    <p className={homeStyles.quickScoreContent}>
                      No match selected. Click any match card to load quick
                      score.
                    </p>
                  ) : (
                    <MatchDetail matchId={selectedMatch} compact />
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* UPCOMING MATCHES */}
        <section className={homeStyles.section}>
          <UpcomingMatches />
        </section>

        {/* MATCH DETAIL (FULL VIEW) */}
        {selectedMatch && (
          <section className={homeStyles.detailsSection}>
            <div className={homeStyles.detailsCard}>
              <h2 className={homeStyles.detailsTitle}>Match Details</h2>
              <div className={homeStyles.detailsContent}>
                <MatchDetail matchId={selectedMatch} />
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
