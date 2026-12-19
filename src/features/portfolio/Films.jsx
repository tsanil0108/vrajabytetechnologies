import { useRef, useState } from "react";
import { films } from "../../data/films";
const chapters = [
  [
    [0, "Meet the crew"],
    [8, "Packing"],
    [16, "On the road"],
    [32, "Call to book"],
  ],
  [
    [0, "The route"],
    [12, "Loading"],
    [16, "Wrapping"],
    [28, "At the new home"],
  ],
];
const fields = [
  ["Platform", "Instagram Reels", "Facebook Ads", "WhatsApp"],
  ["Length", "15 seconds", "30 seconds", "45 seconds", "60 seconds"],
  ["Language", "Hindi", "English", "Marathi", "Hinglish", "Let’s discuss"],
];
function Brief({ open }) {
  const [choices, set] = useState(fields.map((f) => f[1]));
  return (
    <div className="wrap videoPlan" id="video-plan">
      <div>
        <label>YOUR VIDEO BRIEF</label>
        <h2>
          What should people <em>remember?</em>
        </h2>
        <p>
          For a mover, it might be the care taken with a favourite piece of
          furniture. Tell us the one thing you want people to see. We’ll plan
          the opening shot, write the script and edit the AI-generated scenes
          around it.
        </p>
        <p>
          Pricing depends on the scenes, voiceover and number of versions. We’ll
          confirm the cost before production.
        </p>
      </div>
      <div className="planForm">
        <h3>Plan your video</h3>
        {fields.map(([label, ...opts], i) => (
          <label key={label}>
            {label}
            <select
              value={choices[i]}
              onChange={(e) =>
                set(choices.map((c, k) => (i === k ? e.target.value : c)))
              }
            >
              {opts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
        <button
          className="btn"
          onClick={() => open("Video brief • " + choices.join(" / "))}
        >
          Get a video quote ↗
        </button>
      </div>
    </div>
  );
}
function Film({ film, index }) {
  const [title, desc, length] = film;
  const player = useRef(null);
  const pending = useRef(null);
  const [active, mark] = useState(-1);
  const [error, warn] = useState(false);
  const cuts = chapters[index];
  async function jump(time) {
    const v = player.current;
    try {
      if (v.getBoundingClientRect().top < 85)
        v.scrollIntoView({ block: "center" });
      if (v.readyState === 0) pending.current = time;
      else v.currentTime = time;
      await v.play();
    } catch (e) {
      if (e.name !== "AbortError") warn(true);
    }
  }
  return (
    <figure>
      <div className="playerWrap">
        <video
          ref={player}
          controls
          playsInline
          preload="none"
          width="540"
          height="960"
          onLoadedMetadata={(e) => {
            if (pending.current !== null) {
              e.currentTarget.currentTime = pending.current;
              pending.current = null;
            }
          }}
          onPlay={(e) => {
            warn(false);
            for (const v of e.currentTarget
              .closest("#films")
              .querySelectorAll("video"))
              if (v !== e.currentTarget) v.pause();
          }}
          onTimeUpdate={(e) =>
            mark(cuts.findLastIndex(([s]) => s <= e.currentTarget.currentTime))
          }
          poster={"/media/cover" + index + ".webp"}
          src={"/media/move" + index + ".mp4"}
          aria-label={title}
          aria-describedby={"film" + index}
        />
      </div>
      <figcaption>
        <small>
          FILM 0{index + 1} / {length} / 9:16
        </small>
        <h3>{title}</h3>
        <p id={"film" + index}>{desc}</p>
        <div className="cuts">
          {cuts.map(([time, name], i) => (
            <button
              key={name}
              onClick={() => jump(time)}
              aria-pressed={active === i}
            >
              <span>0:{String(time).padStart(2, "0")}</span>
              {name}
            </button>
          ))}
        </div>
        {error && (
          <p role="status">
            Playback unavailable here. Try opening the video below.
          </p>
        )}
        <a
          href={"/media/move" + index + ".mp4"}
          target="_blank"
          rel="noreferrer"
        >
          Open video ↗
        </a>
      </figcaption>
    </figure>
  );
}
export default function Films({ detail = false, open }) {
  return (
    <section id="films" className="filmSection">
      <div className="wrap filmLayout">
        <div className="filmIntro">
          <label>● CLIENT FILMS / AI VIDEO</label>
          <h2>
            AI-generated <em>video ads.</em>
          </h2>
          <p>
            How do you show a family their belongings will travel safely? Watch
            how two moving companies tell that story in under 40 seconds.
          </p>
          <p className="watchHint">
            Pick a scene below either film to jump straight to it.
          </p>
          <a
            className="btn"
            href={
              detail
                ? "#video-plan"
                : "/services/ai-video-production/#video-plan"
            }
          >
            Plan your video ↗
          </a>
          {!detail && (
            <a className="filmMore" href="/services/ai-video-production/">
              Explore video production ↗
            </a>
          )}
        </div>
        {films.map((film, index) => (
          <Film key={film[0]} film={film} index={index} />
        ))}
      </div>
      {detail && <Brief open={open} />}
    </section>
  );
}
