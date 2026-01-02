import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMatchDetails } from "../api/cricApi";
import { matchDetailStyles } from "../assets/dummyStyles";
import Loader from "./Loader";
import ScoreBoard from "./ScoreBoard";
import PlayerList from "./PlayerList";

export default function MatchDetail() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMatch();
  }, [id]);

  const loadMatch = async () => {
    setLoading(true);
    const res = await getMatchDetails(id);

    if (res.error) {
      setError("Unable to load match details");
      setLoading(false);
      return;
    }

    setMatch(res.data);
    setLoading(false);
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className={matchDetailStyles.errorContainer}>
        {error}
      </div>
    );
  }

  if (!match) {
    return (
      <div className={matchDetailStyles.errorContainer}>
        No match data available
      </div>
    );
  }

  return (
    <section className={matchDetailStyles.container}>
      <div className={matchDetailStyles.headerContainer}>
        <div>
          <h2 className={matchDetailStyles.headerTitle}>
            {match.name}
          </h2>
          <p className={matchDetailStyles.headerSubtitle}>
            {match.status}
          </p>
        </div>
      </div>

      <div className={matchDetailStyles.mainGrid}>
        <div className={matchDetailStyles.leftColumn}>
          <ScoreBoard match={match} />
        </div>

        <div className={matchDetailStyles.sidebarContainer}>
          <div className={matchDetailStyles.playersCard}>
            <h3 className={matchDetailStyles.playersTitle}>
              Teams
            </h3>

            <PlayerList players={match.teamInfo?.[0]?.players} />
            <PlayerList players={match.teamInfo?.[1]?.players} />
          </div>
        </div>
      </div>
    </section>
  );
}
