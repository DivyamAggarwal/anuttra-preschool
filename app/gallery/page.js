// app/gallery/page.js

const TOTAL_IMAGES = 3;   // update count
const TOTAL_VIDEOS = 10;    // update count

export default function GalleryPage() {
  return (
    <section className="gallery-page">
      <div className="container">

        {/* IMAGE GALLERY */}
        <div className="gallery-header">
          <h1>Our Classrooms & Campus</h1>
          <p>
            A glimpse into the joyful, safe, and creative environment where
            children learn, play, and grow at Anuttra Preschool.
          </p>
        </div>

        <div className="gallery-grid">
          {Array.from({ length: TOTAL_IMAGES }).map((_, index) => (
            <div key={index} className="gallery-item">
              <img
                src={`/image${index + 1}.jpg`}
                alt={`Preschool activity ${index + 1}`}
              />
            </div>
          ))}
        </div>

        {/* VIDEO GALLERY */}
        <div className="gallery-header" style={{ marginTop: 60 }}>
          <h2>Learning in Action</h2>
          <p>
            Watch our children explore, learn, and enjoy meaningful moments
            through play, creativity, and guided activities.
          </p>
        </div>

        <div className="video-grid">
          {Array.from({ length: TOTAL_VIDEOS }).map((_, index) => (
            <div key={index} className="video-item">
              <video
                src={`/i${index + 1}.mp4`}
                controls
                preload="metadata"
                // poster={`/images/video-poster${index + 1}.jpg`}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
