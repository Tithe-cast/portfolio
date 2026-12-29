const highlights = [
  ['Role', 'Full-Stack Web Developer'],
  ['Stack', 'TypeScript, React, Next.js, Node.js, MongoDB, PostgreSQL'],
  ['Location', 'Dhaka, Bangladesh'],
];

export default function VideoResume() {
  return (
    <section id="video-resume" className="max-w-[1280px] mx-auto px-6 py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tight text-on-background">
            Meet Me in{' '}
            <span className="bg-linear-to-r from-[#6366f1] to-[#2dd4bf] bg-clip-text text-transparent">About a Minute</span>
          </h2>
          <p className="mt-4 leading-relaxed text-on-surface-variant">
            My journey, projects, skills and goals in one short video.
          </p>
          <dl className="mt-6 divide-y divide-primary/20 border-y border-primary/20">
            {highlights.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-on-surface-variant">{label}</dt>
                <dd className="text-right font-bold text-on-background">{value}</dd>
              </div>
            ))}
          </dl>
          <a href="#contact" className="quick-btn mt-6 inline-block font-bold">Get in touch</a>
        </div>

        <figure>
          <div className="rounded-3xl bg-linear-to-br from-[#6366f1] to-[#2dd4bf] p-[2px] shadow-2xl shadow-indigo-500/20">
            <video
              className="block w-full aspect-video rounded-[22px] bg-[#0b0a1d]"
              controls
              playsInline
              preload="metadata"
              poster="/video-resume-poster.png"
              aria-label="Syeda Sima video resume"
            >
              <source src="/video-resume.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>
          <figcaption className="mt-3 text-center text-xs text-on-surface-variant">
            Slide presentation with AI-generated narration
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
