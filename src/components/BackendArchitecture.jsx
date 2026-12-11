"use client";

import { motion } from "framer-motion";

const BackendArchitecture = () => {
  const features = [
    {
      title: "Scalable APIs",
      desc: "Architecting RESTful and GraphQL APIs designed for high traffic and low latency.",
      icon: "api",
      color: "text-indigo-400"
    },
    {
      title: "Secure Auth",
      desc: "Implementing JWT, OAuth2, and multi-factor authentication systems for data security.",
      icon: "security",
      color: "text-teal-400"
    },
    {
      title: "Data Modeling",
      desc: "Optimizing database schemas in MongoDB and PostgreSQL for complex relational data.",
      icon: "database",
      color: "text-indigo-400"
    },
    {
      title: "Performance",
      desc: "Caching strategies with Redis and server-side optimizations for blazing fast response.",
      icon: "speed",
      color: "text-teal-400"
    }
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-[120px] relative overflow-hidden" id="backend">
      {/* Cinematic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[120px] -z-10 opacity-50" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/5 blur-[100px] -z-10" />

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent font-bold tracking-[0.3em] uppercase text-[10px]">
            Server-Side Mastery
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-on-background mt-3 mb-6 leading-tight">
            Building the <br /> <span className="text-indigo-400">Engine Room</span>
          </h2>
          <p className="text-on-surface-variant/70 text-lg leading-relaxed mb-10 max-w-lg">
            I don't just build websites; I engineer high-performance backends. From complex database architectures to secure authentication layers, I ensure your application is powerful and scalable.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${feature.color} group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </span>
                  <h3 className="font-bold text-on-background group-hover:text-indigo-400 transition-colors">{feature.title}</h3>
                </div>
                <p className="text-sm text-on-surface-variant/60 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual Diagram Representation - Theme Applied */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="glass-card p-8 md:p-12 relative overflow-hidden bg-[#12112e]/90 border border-indigo-400/10 shadow-3xl rounded-[40px]"
          >
            {/* Diagram Background Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-teal-400/10 z-0" />

             <div className="space-y-8 relative z-10">
                {/* Client Layer */}
                <div className="flex justify-center">
                   <div className="px-6 py-3 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-bold text-xs uppercase tracking-widest backdrop-blur-md">
                     Frontend Client (React/Next.js)
                   </div>
                </div>

                <div className="flex justify-center py-2">
                   <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-500/50 to-transparent" />
                </div>

                {/* API Gateway */}
                <div className="flex justify-center">
                   <div className="px-8 py-4 rounded-2xl bg-[#171638] border border-white/10 text-white font-bold text-sm shadow-2xl flex items-center gap-3 backdrop-blur-xl group hover:border-indigo-400/40 transition-all">
                     <span className="material-symbols-outlined text-indigo-400 group-hover:animate-spin">api</span>
                     REST / GraphQL API Gateway
                   </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                   <div className="h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
                   <div className="h-[1px] bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />
                   <div className="h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
                </div>

                {/* Microservices / Handlers */}
                <div className="grid grid-cols-3 gap-4">
                   <div className="p-3 rounded-lg bg-[#171638]/80 border border-white/5 text-[10px] text-center text-teal-200/70 font-medium">Auth Service</div>
                   <div className="p-3 rounded-lg bg-[#171638]/80 border border-white/5 text-[10px] text-center text-indigo-200/70 font-medium">Data Logic</div>
                   <div className="p-3 rounded-lg bg-[#171638]/80 border border-white/5 text-[10px] text-center text-teal-200/70 font-medium">File Storage</div>
                </div>

                <div className="flex justify-center py-2">
                   <div className="w-0.5 h-8 bg-gradient-to-t from-teal-400/50 to-transparent" />
                </div>

                {/* Database Layer */}
                <div className="flex justify-center">
                   <div className="px-8 py-4 rounded-full bg-teal-400/10 border border-teal-400/25 text-teal-300 font-black text-sm flex items-center gap-3 backdrop-blur-md shadow-lg shadow-teal-400/5">
                     <span className="material-symbols-outlined">database</span>
                     MongoDB / PostgreSQL
                   </div>
                </div>
             </div>

             {/* Animated Pulsing Orbs */}
             <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-indigo-600/15 rounded-full blur-3xl animate-pulse" />
             <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-teal-400/10 rounded-full blur-3xl animate-pulse delay-700" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BackendArchitecture;