type Props = {
  activity: any;
};

export default function ActivityCard({ activity }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ddd",

        padding: 20,

        marginBottom: 16,
      }}
    >
      <h2>{activity.activity}</h2>

      <p>Score: {activity.score}</p>

      <p>Rating: {activity.rating}</p>

      <p>Best Day: {activity.bestDay}</p>
    </div>
  );
}
