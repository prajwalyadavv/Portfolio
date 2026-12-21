import FadeIn from '@/components/ui/FadeIn'
import ProjectCard, { type ProjectCardProps } from './ProjectCard'

const projects: ProjectCardProps[] = [
    {
        title: 'StockHub',
        description:
            'A full-stack MERN stock trading & portfolio dashboard featuring real-time tracking, holdings management, order history, and secure authentication.',
        // TODO: Update the description & technologies above if StockHub is inventory/warehouse management or uses different tools!
        technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS', "JWT auth", "Chart.js"],
        githubLink: 'https://github.com/prajwalyadavv/StockHub',
        liveLink: 'https://stockhub-trading.vercel.app/',
        image: '/StockHub.png',
    },
    {
        title: 'TripNest',
        description:
            'A full-stack accommodation listing web application featuring user authentication, full CRUD listing management, search and filters, and user reviews & ratings.',
        technologies: ['Node.js', 'Express.js', 'MongoDB', "Tailwind CSS", "Passport.js", "Joi", "MVC architecture"],
        githubLink: 'https://github.com/prajwalyadavv/TripNest',
        liveLink: 'https://tripnest-u5iu.onrender.com/',
        image: '/TripNest.png',
    },
    // {
    //     title: 'UdaanSetu.AI',
    //     description:
    //         'An AI-powered digital career and skill mentor built for rural youth with vernacular support, Google Gemini AI, and RAG. Contributed Frontend and UI/UX engineering.',
    //     technologies: ['TypeScript', 'Google Gemini', 'RAG', 'Firebase', 'UI/UX'],
    //     githubLink: 'https://github.com/dhruvpatel16120/UdaanSetu.AI',
    //     // image: '/projects/udaansetu.png',
    // },

]

export default function Projects() {
    return (
        <section id="projects" className="md:py-24 py-12 w-full border-b-4 border-foreground">
            <div className="max-w-6xl mx-auto px-6 sm:px-10">
                <FadeIn>
                    <div className="text-center mb-20">
                        <span className="font-mono inline-block px-3 py-1.5 text-xs font-black tracking-wider uppercase bg-foreground text-background border-2 border-foreground mb-4 select-none">
                            My Portfolio
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground select-none uppercase font-mono">
                            Featured Projects
                        </h2>
                        <div className="w-24 h-1.5 bg-foreground mx-auto mb-4" />
                        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
                            A selection of projects where I&apos;ve turned ideas and complex problems into
                            working software.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {projects.map((project, index) => (
                        <FadeIn key={project.title} delay={index * 0.15} className="h-full">
                            <ProjectCard {...project} />
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}