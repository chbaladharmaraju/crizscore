import { scoreboardStyles } from "../assets/dummyStyles";

export default function ScoreBoard({ data }) {
  return (
    <div className={scoreboardStyles.container}>
      <div className={scoreboardStyles.innerContainer}>
        <div className={scoreboardStyles.header}>
          <div className={scoreboardStyles.title}>Scoreboard</div>
        </div>
        <div className={scoreboardStyles.content}>
          {data.score}
        </div>
      </div>
    </div>
  );
}
