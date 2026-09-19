import { VIDEO_POSTER, VIDEO_URL } from '../constants';

function VideoSection() {
  return (
    <section className="video-section" aria-labelledby="video-heading">
      <div className="container">
        <h2 id="video-heading" className="section-title">Introduction</h2>
        <div className="video-grid">
          <div className="video-image">
            <img src="/logo.png" alt="Muhammad Hakimi" width="400" height="400" className="founder-image" />
          </div>
          <div className="video-frame">
            <video
              width="400"
              height="400"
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
      </div>
    </section>
  );
}

export default VideoSection;