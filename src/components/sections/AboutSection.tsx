import { motion } from 'framer-motion'
import { stagger, fadeUp, viewport } from '../../animations/variants'

const KEYWORDS = ['FAST-NUCES', 'Teaching Assistant', 'Enigmatix Global', 'React', 'TypeScript', 'Supabase']

const PARA = `I'm a Software Engineering student at FAST-NUCES, Faisalabad, building modern, scalable web apps with React, TypeScript, and Supabase, and exploring full-stack work with Node.js, Express, and Flask. Alongside that I've picked up real-world experience as a Teaching Assistant at FAST-NUCES and through a Web Development Internship at Enigmatix Global, both of which sharpened how I turn everyday problems into clean, working software. What drives me is the gap between "it works" and "it works well" — and closing it.`

function highlight(text: string) {
  const parts = text.split(new RegExp(`(${KEYWORDS.join('|')})`, 'g'))
  return parts.map((p, i) =>
    KEYWORDS.includes(p)
      ? <strong key={i} style={{ color: 'var(--white)', fontWeight: 600 }}>{p}</strong>
      : p
  )
}

const STATS = [
  { v: '2+', l: 'Years building'      },
  { v: '9',  l: 'Projects shipped'    },
  { v: '2',  l: 'TA semesters'        },
  { v: '1',  l: 'Internship'          },
  { v: '8+', l: 'Tech stack'          },
  { v: '6+', l: 'Live deployments'    },
]

const NOW = [
  { icon: '📍', text: 'Chiniot-Faisalabad, Pakistan' },
  { icon: '🎓', text: 'BS Software Engineering — FAST-NUCES · 3rd Year'    },
  { icon: '🔍', text: 'Open to internship opportunities' },
  { icon: '📸', text: 'Photography Head · FAST Photography Society'  },
]

export default function AboutSection() {
  return (
    <section id="about" className="snap-section">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-start">

          {/* LEFT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="flex flex-col gap-6"
          >
            <motion.span variants={fadeUp} className="eyebrow">About</motion.span>
            <motion.h2 variants={fadeUp} className="heading">
              Student by day,<br />builder by night.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base leading-[1.85]"
              style={{ color: 'var(--white)' }}
            >
              {highlight(PARA)}
            </motion.p>
          </motion.div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4">
            {/* Stats */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="grid grid-cols-3 gap-2 sm:gap-3"
            >
              {STATS.map(s => (
                <motion.div key={s.l} variants={fadeUp} className="card p-3 sm:p-5">
                  <p className="text-xl sm:text-[1.8rem] font-bold tracking-tight" style={{ color: 'var(--white)' }}>{s.v}</p>
                  <p className="font-mono text-[0.6rem] sm:text-xs tracking-widest uppercase mt-1" style={{ color: 'var(--muted)' }}>{s.l}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Currently card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="card p-5 flex flex-col gap-4"
            >
              <span className="eyebrow" style={{ marginBottom: 0 }}>Currently</span>
              <div className="flex flex-col gap-3">
                {NOW.map(item => (
                  <div key={item.text} className="flex items-center gap-3">
                    <span className="text-base leading-none">{item.icon}</span>
                    <span className="text-sm" style={{ color: 'var(--muted)' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
