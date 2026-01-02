import { playerListStyles } from "../assets/dummyStyles";

export default function PlayerList({ players = [] }) {
  if (!players.length) return null;

  return (
    <div className={playerListStyles.listContainer}>
      {players.map((p) => (
        <div key={p.name} className={playerListStyles.playerItem}>
          <div className={playerListStyles.playerName}>{p.name}</div>
        </div>
      ))}
    </div>
  );
}
