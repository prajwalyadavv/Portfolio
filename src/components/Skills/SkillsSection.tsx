import {
    AmazonWebServices,
    CSS,
    Docker,
    Expressjs,
    Firebase,
    Git,
    GitHub,
    HTML5,
    JavaScript,
    MongoDB,
    MySQL,
    Nextjs,
    Nodejs,
    PostgreSQL,
    Postman,
    Prisma,
    Python,
    React,
    // Shadcnui,
    // Supabase,
    TailwindCSS,
    // TanStack,
    TypeScript,
} from '@/components/ui/DevIcons'
import FadeIn from '@/components/ui/FadeIn'
import SkillCard, { type SkillCardProps } from './SkillCard'

interface SkillCategory {
    title: string
    skills: SkillCardProps[]
}

const categories: SkillCategory[] = [
    {
        title: 'Languages',
        skills: [
            // { name: 'C', svgPath: '/c.svg' },
            { name: 'Java', svgPath: '/java.svg' },
            { name: 'JavaScript', Icon: JavaScript },
            { name: 'TypeScript', Icon: TypeScript },
            { name: 'Python', Icon: Python },
        ],
    },
    {
        title: 'Frontend',
        skills: [
            { name: 'HTML5', Icon: HTML5 },
            { name: 'CSS', Icon: CSS },
            { name: 'React.js', Icon: React },
            { name: 'Next.js', Icon: Nextjs },
            { name: 'TailwindCSS', Icon: TailwindCSS },
            { name: 'Redux', svgPath: '/redux.svg' },
            // { name: 'Vite', svgPath: '/vite.svg' },
        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Node.js', Icon: Nodejs },
            { name: 'Express.js', Icon: Expressjs },
            { name: 'Prisma', Icon: Prisma },
            { name: 'Firebase', Icon: Firebase },
            { name: 'REST APIs' },
        ],
    },
    {
        title: 'Database',
        skills: [
            { name: 'MongoDB', Icon: MongoDB },
            { name: 'MySQL', Icon: MySQL },
            { name: 'PostgreSQL', Icon: PostgreSQL },
        ],
    },
    {
        title: 'Tools & DevOps',
        skills: [
            { name: 'Git', Icon: Git },
            { name: 'GitHub', Icon: GitHub },
            { name: 'Postman', Icon: Postman },
            { name: 'Docker', Icon: Docker },
            { name: 'AWS', Icon: AmazonWebServices },
            { name: 'Jest', svgPath: '/jest.svg' },
        ],
    },
]

export default function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32 w-full border-b-4 border-foreground">
            <div className="max-w-6xl mx-auto px-6 sm:px-10">
                <FadeIn>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground select-none uppercase font-mono">
                            My Tech Stack
                        </h2>
                        <div className="w-20 h-2 bg-foreground mx-auto mt-3" />
                        <p className="text-muted-foreground text-base sm:text-lg mt-4 font-medium">
                            Technical tools which bring my ideas to life.
                        </p>
                    </div>
                </FadeIn>

                {categories.map((category, index) => (
                    <div
                        key={category.title}
                        className="flex flex-col md:flex-row items-stretch gap-6 md:gap-8 mb-12 border-b-2 border-dashed border-foreground/15 pb-8 last:border-b-0 last:pb-0"
                    >
                        {/* Category Left Header Block */}
                        <div className="w-full md:w-1/4 shrink-0 flex items-center md:items-start">
                            <FadeIn delay={index * 0.1}>
                                <div className="inline-flex items-center gap-2 bg-foreground text-background px-4 py-2 border-3 border-foreground shadow-[3px_3px_0px_var(--foreground)] font-mono text-sm sm:text-base font-black uppercase tracking-wider select-none">
                                    {category.title}
                                </div>
                            </FadeIn>
                        </div>

                        {/* Category Skills Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:flex xl:flex-wrap gap-4 w-full justify-start items-center">
                            {category.skills.map((skill, idx) => (
                                <FadeIn
                                    key={skill.name}
                                    delay={index * 0.1 + idx * 0.05}
                                    className="w-full xl:w-auto"
                                >
                                    <SkillCard {...skill} />
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}