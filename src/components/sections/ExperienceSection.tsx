import { motion } from 'framer-motion'
import { stagger, fadeUp, viewport } from '../../animations/variants'
import { EXPERIENCES, PUBLICATION } from '../../data/experience'

export default function ExperienceSection() {
  return (
    <section id="experience" className="snap-section experience-snap">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-col gap-10"
        >
          {/* Header */}
          <div className="flex flex-col gap-2">
            <motion.span variants={fadeUp} className="eyebrow">Experience</motion.span>
            <motion.h2 variants={fadeUp} className="heading">Where I've shown up.</motion.h2>
          </div>

          {/* Publication */}
          <motion.div variants={fadeUp} className="card p-4 sm:p-5 flex flex-col gap-2">
            <span className="eyebrow">Publication</span>
            <h3 className="text-base font-semibold tracking-tight" style={{ color: 'var(--white)' }}>
              {PUBLICATION.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {PUBLICATION.role} · {PUBLICATION.venue}
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative flex flex-col gap-4">
            {/* vertical line */}
            <div
              className="absolute left-0 top-3 bottom-3 w-px hidden lg:block"
              style={{ background: 'var(--border)' }}
            />

            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.role}
                variants={fadeUp}
                className="relative lg:pl-9 group"
              >
                {/* dot */}
                <div
                  className="absolute left-0 top-[22px] w-2 h-2 rounded-full -translate-x-[3px] hidden lg:block
                             transition-all duration-300 group-hover:scale-150"
                  style={{ background: 'var(--subtle)', border: '1px solid var(--border)' }}
                />

                <div className="card p-4 sm:p-5 flex flex-col gap-4 group-hover:border-white/10 transition-colors duration-300 relative">
                  {/* index */}
                  <span className="absolute top-5 right-5 font-mono text-[0.62rem]"
                        style={{ color: 'rgba(255,255,255,0.05)' }}>
                    0{i + 1}
                  </span>

                  {/* top row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pr-6">
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-base font-semibold tracking-tight" style={{ color: 'var(--white)' }}>
                        {exp.role}
                      </h3>
                      <span className="font-mono text-[0.63rem] tracking-wide" style={{ color: 'var(--muted)' }}>
                        {exp.company}
                      </span>
                      {exp.sub && (
                        <span className="font-mono text-[0.6rem]" style={{ color: 'var(--muted)' }}>
                          {exp.sub}
                        </span>
                      )}
                    </div>
                    {exp.period && (
                      <span
                        className="font-mono text-[0.6rem] tracking-widest uppercase px-2.5 py-1
                                   rounded-full whitespace-nowrap self-start"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid var(--border)',
                          color: 'var(--muted)',
                        }}
                      >
                        {exp.period}
                      </span>
                    )}
                  </div>

                  <div className="rule" />

                  {/* Single-period entries: existing two-line layout, unchanged */}
                  {!exp.subEntries && exp.lines && (
                    <div className="flex flex-col gap-2">
                      {exp.lines.map((line, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full mt-[0.45rem] flex-shrink-0"
                                style={{ background: 'var(--subtle)' }} />
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {line}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Multi-period entries: nested sub-timeline */}
                  {exp.subEntries && (
                    <div className="relative flex flex-col gap-5 pl-4 sm:pl-5">
                      {/* nested vertical line */}
                      <div
                        className="absolute left-0 top-1.5 bottom-1.5 w-px"
                        style={{ background: 'var(--border)' }}
                      />

                      {exp.subEntries.map((sub, k) => (
                        <div key={sub.period} className="relative flex flex-col gap-2">
                          {/* nested dot */}
                          <div
                            className="absolute -left-5 top-1 w-1.5 h-1.5 rounded-full -translate-x-[2.5px]"
                            style={{ background: 'var(--subtle)', border: '1px solid var(--border)' }}
                          />

                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                            <span className="font-mono text-[0.62rem]" style={{ color: 'var(--muted)' }}>
                              {sub.sub}
                            </span>
                            <span
                              className="font-mono text-[0.58rem] tracking-widest uppercase px-2 py-0.5
                                         rounded-full whitespace-nowrap self-start"
                              style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid var(--border)',
                                color: 'var(--muted)',
                              }}
                            >
                              {sub.period}
                            </span>
                          </div>

                          <div className="flex flex-col gap-2">
                            {sub.lines.map((line, j) => (
                              <div key={j} className="flex items-start gap-3">
                                <span className="w-1 h-1 rounded-full mt-[0.45rem] flex-shrink-0"
                                      style={{ background: 'var(--subtle)' }} />
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                                  {line}
                                </p>
                              </div>
                            ))}
                          </div>

                          {k < exp.subEntries!.length - 1 && (
                            <div className="rule mt-1" style={{ opacity: 0.5 }} />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
