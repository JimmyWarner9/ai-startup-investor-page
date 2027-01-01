import { useRef, useState } from 'react';
import { VIDEO_POSTER, VIDEO_URL } from '../constants';

function VideoSection() {
  const player = useRef(null);
  const [failed, setFailed] = useState(false);

  function retry() {
    setFailed(false);
    player.current.focus({ preventScroll: true });
    player.current.load();
  }

  return (
    <section className="video-section" id="about" aria-labelledby="video-heading">
      <div className="container video-layout">
        <div className="video-copy">
          <p className="section-kicker">About me</p>
          <h2 id="video-heading">Turning complex ideas into focused, working products.</h2>
          <p>I combine applied AI, clean engineering, and thoughtful design to move from ambiguous problem to useful outcome.</p>
        </div>
        <div>
          <div className="video-frame">
            <video
              ref={player}
              src={VIDEO_URL}
              onError={() => setFailed(true)}
              onLoadedMetadata={() => setFailed(false)}
              poster={VIDEO_POSTER}
              controls
              preload="metadata"
              aria-label="Founder introduction video"
              className="video-player"
            />
          </div>
          {failed && (
            <div role="status">
              <p>The introduction video couldn't load.</p>
              <button type="button" className="button button-primary" onClick={retry}>
                Retry video
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default VideoSection;