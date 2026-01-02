import { useEffect, useState } from "react";
import { getLiveMatches } from "../api/cricApi";
import { liveMatchStyles } from "../assets/dummyStyles";
import Loader from "./Loader";

export default function LiveMatch() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLive();
  }, []);

  const loadLive = async () => {
    setLoading(true);
    const res = await getLiveMatches();
    setMatches(res.data || []);
    setLoading(false);
  };

  if (loading) return <Loader />;

  return (
    <section className={liveMatchStyles.container}>
      <div className={liveMatchStyles.headerContainer}>
        <div className={liveMatchStyles.titleWrapper}>
          <span className={liveMatchStyles.dotPulse} />
          <span className={liveMatchStyles.dotBase} />
          <h2 className={liveMatchStyles.title}>Live Matches</h2>
        </div>
        <span className={liveMatchStyles.subtitle}>
          {matches.length} live
        </span>
      </div>

      {matches.length === 0 && (
        <div className={liveMatchStyles.noMatchesContainer}>
          No live matches right now
        </div>
      )}

      <div className={liveMatchStyles.matchesGrid}>
        {matches.map((m) => (
          <article key={m.id} className={liveMatchStyles.matchCard}>
            <div className={liveMatchStyles.matchCardInner}>
              <div className={liveMatchStyles.matchHeader}>
                <span className={liveMatchStyles.matchStatus}>
                  {m.status}
                </span>
                <span className={liveMatchStyles.matchTime}>
                  {m.dateTimeGMT}
                </span>
              </div>

              <div className={liveMatchStyles.teamsContainer}>
                <div className={liveMatchStyles.teamContainer}>
                  <span className={liveMatchStyles.teamName}>
                    {m.teamInfo?.[0]?.shortname}
                  </span>
                </div>

                <span className={liveMatchStyles.vsText}>VS</span>

                <div className={liveMatchStyles.teamContainerReversed}>
                  <span className={liveMatchStyles.teamName}>
                    {m.teamInfo?.[1]?.shortname}
                  </span>
                </div>
              </div>

              <div className={liveMatchStyles.matchFooter}>
                <span className={liveMatchStyles.venue}>
                  {m.venue}
                </span>
                <span className={liveMatchStyles.matchId}>
                  #{m.id}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
