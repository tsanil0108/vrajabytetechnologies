import { useRef } from "react";
import { films } from "../../data/films";
export default function Films({ detail = false }) {
  const gallery = useRef(null);
  function exclusive(event) {
    for (const player of gallery.current.querySelectorAll("video")) {
      if (player !== event.currentTarget) player.pause();
    }
  }
  return (
    <section id="films" className="filmSection">
      <div className="wrap filmLayout" ref={gallery}>
        <div className="filmIntro">
          <label>● CLIENT FILMS / 9:16</label>
          <h2>
            AI-generated <em>video ads.</em>
          </h2>
          <p>
            Show customers what your service looks like before they call. We
            create vertical videos for Instagram Reels, Facebook ads and
            WhatsApp, from the opening scene to the final call to action.
          </p>
          <ul>
            <li>Script and storyboard</li>
            <li>AI-generated scenes and editing</li>
            <li>Brand details and a closing offer</li>
          </ul>
          <a
            className="btn"
            href={detail ? "#contact" : "/services/ai-video-production/"}
          >
            {detail ? "Request a video quote" : "Plan your video"} ↗
          </a>
        </div>
        {films.map(([title, desc, length], i) => (
          <figure key={title}>
            <div className="playerWrap">
              <video
                controls
                playsInline
                preload="none"
                width="540"
                height="960"
                onPlay={exclusive}
                poster={"/media/cover" + i + ".webp"}
                src={"/media/move" + i + ".mp4"}
                aria-label={title}
                aria-describedby={"film" + i}
              />
            </div>
            <figcaption>
              <small>
                AI CLIENT FILM 0{i + 1} · {length}
              </small>
              <h3>{title}</h3>
              <p id={"film" + i}>{desc}</p>
              <a
                href={"/media/move" + i + ".mp4"}
                target="_blank"
                rel="noreferrer"
              >
                Open video ↗
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
