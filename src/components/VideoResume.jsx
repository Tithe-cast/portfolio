export default function VideoResume() {
  return (
    <section id="video-resume" className="max-w-3xl mx-auto px-6 py-20">
      <h2 className="text-h2 font-heading text-center text-on-background mb-8">Video Resume</h2>
      <video
        className="w-full aspect-video rounded-3xl"
        controls
        playsInline
        preload="metadata"
        poster="/video-resume-poster.png"
      >
        <source src="/video-resume.mp4" type="video/mp4" />
        Your browser does not support video.
      </video>
    </section>
  );
}
