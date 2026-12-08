import Photo from "@/components/ui/Photo";
import Tilt from "@/components/ui/Tilt";
import type { Activity } from "@/data/activities";

export default function ActivityCard({
  activity,
  onBook,
}: {
  activity: Activity;
  onBook: () => void;
}) {
  return (
    <Tilt className="act">
      <article className="act-card">
        <Photo id={activity.image} sizes="(max-width: 700px) 80vw, 320px" />
        <div className="act-text">
          <span className="act-tag">{activity.addon ? "Add-on" : "Included"}</span>
          <h3>{activity.name}</h3>
          <p>{activity.line}</p>
          <button type="button" className="btn btn-light" onClick={onBook}>
            {activity.addon ? "Add to cart" : "Book"}
            <span className="visually-hidden"> {activity.name}</span>
          </button>
        </div>
      </article>
    </Tilt>
  );
}
