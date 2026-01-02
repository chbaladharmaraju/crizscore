import { useEffect, useState } from "react";
import { getUpcomingMatches } from "../api/cricApi";
import { upcomingMatchesStyles } from "../assets/dummyStyles";
import Loader from "./Loader";

export default function UpcomingMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUpcoming();
  }, []);

  const loadUpcoming = async () => {
    setLoading(true);
    const res = await getUpcomingMatches();
    setMatches(res.data || []);
    setLoading(false);
  };

  if (loading) return <Loader />;

  return (
    <section className={upcomingMatchesStyles.container}>
      <div className={upcomingMatchesStyles.headerContainer}>
        <div>
          <h2 className={upcomingMatchesStyles.headerTitle}>
            Upcoming Matches
          </h2>
          <p className={upcomingMatchesStyles.headerSubtitle}>
            Schedule & fixtures
          </p>
        </div>
      </div>

      {matches.length === 0 && (
        <div className={upcomingMatchesStyles.noMatchesContainer}>
          No upcoming matches available
        </div>
      )}

      <div className={upcomingMatchesStyles.matchesGrid}>
        {matches.map((m) => (
          <article key={m.id} className={upcomingMatchesStyles.matchArticle}>
            <div className={upcomingMatchesStyles.matchArticleInner}>
              <div className={upcomingMatchesStyles.matchHeader}>
                <span className={upcomingMatchesStyles.matchTime}>
                  {m.dateTimeGMT}
                </span>
                <span className={upcomingMatchesStyles.matchVenue}>
                  {m.venue}
                </span>
              </div>

              <div className={upcomingMatchesStyles.teamsContainer}>
                <div className={upcomingMatchesStyles.teamContainer}>
                  <span className={upcomingMatchesStyles.teamName}>
                    {m.teamInfo?.[0]?.shortname}
                  </span>
                </div>

                <span className={upcomingMatchesStyles.vsText}>VS</span>

                <div className={upcomingMatchesStyles.teamContainerReversed}>
                  <span className={upcomingMatchesStyles.teamName}>
                    {m.teamInfo?.[1]?.shortname}
                  </span>
                </div>
              </div>

              <div className={upcomingMatchesStyles.matchFooter}>
                <span className={upcomingMatchesStyles.matchDate}>
                  {m.date}
                </span>
                <span className={upcomingMatchesStyles.matchId}>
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
