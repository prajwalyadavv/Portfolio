import FadeIn from '@/components/ui/FadeIn'
import ExperienceCard, { type ExperienceCardProps } from './ExperienceCard'

const experiences: ExperienceCardProps[] = [
    {
        role: 'Google Student Ambassador',
        company: 'Google Gemini · Campus Program',
        duration: 'May 2026 — Sep 2026',
        description:
            'Represented Google Gemini on campus by promoting AI literacy, driving student engagement, and organizing tech-focused workshops, initiatives, and developer community events.',
        technologies: ['Google Gemini', 'Community Leadership', 'Public Speaking'],
        projectLink: '/GSA_Semester1_Completion_Certificate_Prajwal (1).pdf',
        linkLabel: 'View Certificate',
    },
    {
        role: 'Data Analytics Intern',
        company: 'CSRBOX (in collab. with IBM SkillsBuild)',
        duration: 'Jun 2024 — Aug 2024',
        description:
            'Completed an industry-focused Data Analytics internship with IBM SkillsBuild and CSRBOX. Cleaned, transformed, and analyzed raw datasets using Python (Pandas & NumPy) to extract actionable insights across real-world industry case studies.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Data Cleaning', 'Data Analysis'],
        projectLink: '/IBM SkillsBuild Data Analytics Summer Internship Certificate.pdf',
        linkLabel: 'View Certificate',
    },
    {
        role: 'PHP Web Developer Intern',
        company: 'Icon Web Solution · Ahmedabad',
        duration: 'Aug 2023',
        description:
            'Completed industrial web development training as a Junior PHP Developer. Built backend workflows to fetch and cleanse data from multiple online sources, integrated APIs on top of processed data, and worked with HTML and CSS.',
        technologies: ['PHP', 'REST APIs', 'HTML5', 'CSS3', 'Data Integration'],
        projectLink: '/image.png',
        linkLabel: 'View Certificate',
    },
]

export default function Experience() {
    return (
        <section id="experience" className="md:py-24 py-12 w-full border-b-4 border-foreground">
            <div className="max-w-4xl mx-auto px-6 sm:px-10">
                <FadeIn>
                    <div className="text-center mb-20">
                        <span className="font-mono inline-block px-3 py-1.5 text-xs font-black tracking-wider uppercase bg-foreground text-background border-2 border-foreground mb-4 select-none">
                            My Path
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground select-none uppercase font-mono">
                            Experience
                        </h2>
                        <div className="w-16 h-2 bg-foreground mx-auto mt-3 mb-4" />
                        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
                            My professional journey and the technical milestones I&apos;ve achieved along the way.
                        </p>
                    </div>
                </FadeIn>

                {/* Left-Aligned Vertical Timeline */}
                <div className="relative max-w-3xl mx-auto">
                    <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-1 bg-foreground" />

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <FadeIn key={`${exp.role}-${exp.duration}`} delay={index * 0.2}>
                                <div className="relative flex items-start">
                                    {/* Solid Timeline Circle Marker */}
                                    <div className="absolute left-4 sm:left-6 w-6 h-6 rounded-full bg-background border-4 border-foreground -translate-x-1/2 top-8 z-10 shadow-[2px_2px_0px_var(--foreground)]" />

                                    <div className="w-full ml-10 sm:ml-14">
                                        <ExperienceCard {...exp} />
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