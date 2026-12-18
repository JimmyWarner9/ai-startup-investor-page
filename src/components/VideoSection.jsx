import { VIDEO_POSTER, VIDEO_URL } from '../constants';

function VideoSection() {
  return (
    <section className="video-section" id="about" aria-labelledby="video-heading">
      <div className="container video-layout">
        <div className="video-copy">
          <p className="section-kicker">About me</p>
          <h2 id="video-heading">Turning complex ideas into focused, working products.</h2>
          <p>I combine applied AI, clean engineering, and thoughtful design to move from ambiguous problem to useful outcome.</p>
        </div>
        <div className="video-frame">
            <video
              poster={VIDEO_POSTER}
              controls
              preload="metadata"
              aria-label="Founder introduction video"
              className="video-player"
            >
              <source src={VIDEO_URL} type="video/mp4" />
            </video>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;