import { homeStyles } from "../assets/dummyStyles";
import bat from "../assets/bat.png";
import ball from "../assets/ball.png";

export default function Hero() {
  return (
    <section className={homeStyles.heroWrapper}>
      <div className={homeStyles.heroBox}>
        <div
          className={homeStyles.heroSpotlight}
          style={{ background: homeStyles.heroSpotlightGradient }}
        />

        <div className={homeStyles.heroContent}>
          <div className={homeStyles.heroText}>
            <h1 className={homeStyles.heroTitle}>
              Follow every match.
              <br />
              Real-time scores, classy insights.
            </h1>
            <p className={homeStyles.heroSubtitle}>
              Live scorecards, upcoming fixtures and match analytics — fast live
              scores, schedule tracking and compact analytics.
            </p>

            <div className={homeStyles.heroButtons}>
              <button className={homeStyles.primaryButton}>
                View live matches
              </button>
              <button className={homeStyles.secondaryButton}>
                Quick details
              </button>
            </div>

            <div className={homeStyles.heroFeatures}>
              <span className={homeStyles.featureTag}>Live scorecards</span>
              <span className={homeStyles.featureTag}>Match detail</span>
              <span className={homeStyles.featureTag}>Team stats</span>
            </div>
          </div>

          {/* Decorative images from index.css */}
          <img src={bat} className="hero-bat" alt="bat .png" />
          <img src={ball} className="hero-ball" alt="ball .png" />
        </div>
      </div>
    </section>
  );
}
