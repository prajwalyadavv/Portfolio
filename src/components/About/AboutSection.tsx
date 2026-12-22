import FadeIn from '@/components/ui/FadeIn'
import EducationCard, { type EducationCardProps } from './EducationCard'

const educationJourney: EducationCardProps[] = [
  {
    year: '2025 — Present',
    title: 'Artificial Intelligence and Data Science',
    institution: {
      name: 'Government Engineering College, Rajkot',
      link: 'https://gecrajkot.ac.in/',
      tooltipDescription:
        'A premier government engineering college in Gujarat affiliated with GTU, known for its meritorious students and strong engineering foundation.',
    },
    degree: 'Bachelor of Engineering (B.E.)',
    // achievements: {
    //   honors: [
    //     {
    //       name: 'MERN Stack Certified',
    //       years: '2025 — 2026',
    //       tooltipDescription:
    //         'Completed full-stack web engineering covering MongoDB, Express, React, and Node.js.',
    //     },
    //   ],
    // },
    description:
      'Building a strong foundation in modern, emerging technologies—focusing on Artificial Intelligence, Data Science, Machine Learning, Deep Learning, Neural Networks, and Data Analytics.',
  },
  {
    year: '2022 — 2025',
    title: 'Computer Engineering',
    institution: {
      name: 'Government Polytechnic Ahmedabad',
      link: 'https://www.gpahmedabad.ac.in/',
      tooltipDescription:
        'A leading polytechnic institute in Gujarat, recognised for its meritorious student community and strong foundation in applied engineering.',
    },
    degree: 'Diploma in Computer Engineering',
    description:
      'Built a strong foundation in computer software, hardware, OOP, Relational Databases, Computer Networks, IoT, Cloud Computing, and core computer engineering fundamentals.',
  },
]

// const quickStats = [
//   { value: 'FULL-STACK', label: 'WEB DEV' },
//   { value: 'AI & DS', label: 'SPECIALISATION' },
//   { value: '2+', label: 'Years Coding' },
// ]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 w-full border-b-4 border-foreground">
      {/* About Me Top Grid */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground select-none uppercase font-mono">
              About Me
            </h2>
            <div className="w-16 h-2 bg-foreground mx-auto mt-3" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Bio + Quick Stats */}
          <FadeIn direction="right" delay={0.2}>
            <div className="flex flex-col gap-6 text-left text-foreground bg-card border-4 border-foreground p-6 sm:p-10 shadow-[8px_8px_0px_0px_var(--foreground)]">
              <p className="text-lg leading-relaxed font-medium">
                An engineering student dedicated to building industry-ready software from the ground up. I focus on turning practical ideas into clean, scalable web applications with a strong emphasis on performance and usability.
              </p>
              <p className="text-lg leading-relaxed font-medium">
                Alongside full-stack development, I am continuously expanding my skills in Artificial Intelligence and emerging technologies to solve complex, real-world problems.
              </p>

              {/* Quick Stats Grid
              <div className="grid grid-cols-3 gap-3 mt-4 pt-6 border-t-4 border-foreground">
                {quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center bg-background border-2 border-foreground p-3 shadow-[3px_3px_0px_0px_var(--foreground)]"
                  >
                    <div className="text-xl sm:text-2xl font-black text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-tight text-muted-foreground mt-1.5 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div> */}
            </div>
          </FadeIn>

          {/* Right: Retro Framed Profile Picture */}
          <FadeIn direction="left" delay={0.4}>
            <div className="flex justify-center">
              <div className="relative w-80 h-96 bg-card border-4 border-foreground shadow-[10px_10px_0px_0px_var(--foreground)] p-3 select-none">
                <div className="w-full h-full border-2 border-foreground overflow-hidden bg-muted flex items-center justify-center">
                  <img
                    src="/profile.jpeg"
                    alt="Prajwal Yadav"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Education Journey Timeline */}
      <div className="max-w-4xl mx-auto mt-28 px-6 sm:px-10">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="font-mono inline-block px-3 py-1.5 text-xs font-black tracking-wider uppercase bg-foreground text-background border-2 border-foreground mb-4 select-none">
              My Journey
            </span>
            <h2 className="text-4xl font-black text-foreground mb-4 uppercase ">
              Education &amp; Growth
            </h2>
            <div className="w-24 h-1.5 bg-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-medium">
              My academic path and continuous engineering growth along the way.
            </p>
          </div>
        </FadeIn>

        <div className="relative max-w-3xl mx-auto">
          {/* Continuous Vertical Line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-1 bg-foreground" />

          <div className="space-y-10 md:space-y-14">
            {educationJourney.map((edu, index) => (
              <FadeIn key={edu.year} delay={index * 0.2} direction="right">
                <div className="relative flex items-start">
                  {/* Solid Timeline Circle Node */}
                  <div className="absolute left-4 sm:left-6 w-6 h-6 rounded-full bg-background border-4 border-foreground -translate-x-1/2 mt-8 z-10 shadow-[2px_2px_0px_var(--foreground)]" />

                  <div className="w-full ml-10 sm:ml-14">
                    <EducationCard {...edu} />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}