// src/components/ScoreBoard.jsx
import { useState } from "react";
import { scoreboardStyles as s } from "../assets/dummyStyles";

export default function ScoreBoard({ scorecard }) {
  if (!scorecard || !scorecard.scorecard)
    return <div className={s.noData}>No scorecard available</div>;

  return (
    <div className={s.container}>
      <div className={s.innerContainer}>
        <div className={s.header}>
          <div>
            <p className={s.title}>Scoreboard</p>
            <p className={s.matchId}>Match ID: {scorecard.matchId}</p>
          </div>
          <span className={s.updateStatus}>Live / Completed</span>
        </div>

        <div className={s.content}>
          <div className={s.inningsContainer}>
            {scorecard.scorecard.map((inn, i) => (
              <Innings key={i} innings={inn} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Innings({ innings }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={scoreboardStyles.inningsItem}>
      <div
        className={scoreboardStyles.inningsHeader}
        onClick={() => setOpen(!open)}
      >
        <div>
          <p className={scoreboardStyles.inningsTitle}>{innings.team}</p>
          <p className={scoreboardStyles.inningsSummary}>
            {innings.runs}/{innings.wickets}
          </p>
        </div>
        <div>
          <p className={scoreboardStyles.inningsScore}>
            {innings.runs}/{innings.wickets}
          </p>
          <p className={scoreboardStyles.inningsOvers}>
            {innings.overs} ov
          </p>
        </div>
      </div>

      {open && (
        <div className={scoreboardStyles.expandedInnings}>
          <BattingTable batsmen={innings.batting} />
          <BowlingTable bowlers={innings.bowling} />
        </div>
      )}
    </div>
  );
}

function BattingTable({ batsmen }) {
  if (!batsmen?.length)
    return <p className={scoreboardStyles.noBatsmen}>No batting data</p>;

  return (
    <div>
      <p className={scoreboardStyles.sectionTitle}>Batting</p>
      {batsmen.map((b, i) => (
        <div key={i} className={scoreboardStyles.batsmanItem}>
          <div className={scoreboardStyles.batsmanInfo}>
            <p className={scoreboardStyles.batsmanName}>{b.name}</p>
            <p className={scoreboardStyles.batsmanOutDesc}>{b.dismissal}</p>
          </div>
          <div className={scoreboardStyles.batsmanStats}>
            {b.runs} ({b.balls})
          </div>
        </div>
      ))}
    </div>
  );
}

function BowlingTable({ bowlers }) {
  if (!bowlers?.length)
    return <p className={scoreboardStyles.noBowlers}>No bowling data</p>;

  return (
    <div>
      <p className={scoreboardStyles.sectionTitle}>Bowling</p>
      {bowlers.map((b, i) => (
        <div key={i} className={scoreboardStyles.bowlerItem}>
          <p className={scoreboardStyles.bowlerName}>{b.name}</p>
          <p className={scoreboardStyles.bowlerStats}>
            {b.overs} ov · {b.wickets} wkts · {b.economy}
          </p>
        </div>
      ))}
    </div>
  );
}
