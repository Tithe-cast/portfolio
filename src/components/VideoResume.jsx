export default function VideoResume() {
  return (
    <section id="video-resume" className="max-w-3xl mx-auto px-6 py-20">
      <h2 className="text-h2 font-heading text-center text-on-background mb-8">Video Resume</h2>
      <iframe
        className="w-full aspect-video rounded-3xl"
        src="https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID"
        title="Syeda Sima video resume"
        allowFullScreen
      />
    </section>
  );
}