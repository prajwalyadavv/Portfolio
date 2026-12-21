import { Briefcase, ExternalLink } from 'lucide-react'

export interface ExperienceCardProps {
    role: string
    company: string
    duration: string
    description: string
    technologies: string[]
    projectLink?: string
    linkLabel?: string
}

export default function ExperienceCard({
    role,
    company,
    duration,
    description,
    technologies,
    projectLink,
    linkLabel = 'View Project',
}: ExperienceCardProps) {
    return (
        <div className="group relative w-full">
            <div className="relative bg-card text-foreground p-6 md:p-8 rounded-none border-4 border-foreground shadow-[6px_6px_0px_0px_var(--foreground)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0px_0px_var(--foreground)] active:translate-x-0 active:translate-y-0 active:shadow-[6px_6px_0px_0px_var(--foreground)] transition-all duration-300 ease-out">
                {/* Header Row: Role, Company & Duration Badge */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                        <h3 className="text-xl md:text-2xl font-black tracking-tight text-foreground leading-snug">
                            {role}
                        </h3>
                        <div className="flex items-center gap-2 mt-1.5 text-muted-foreground font-semibold text-sm sm:text-base">
                            <Briefcase className="size-4 shrink-0 text-foreground" />
                            <span>{company}</span>
                        </div>
                    </div>

                    <span className="self-start shrink-0 font-mono text-xs font-black tracking-wider uppercase bg-foreground/10 text-foreground px-3 py-1 border-2 border-foreground select-none">
                        {duration}
                    </span>
                </div>

                {/* Divider */}
                <div className="w-full h-1 bg-foreground/10 my-4" />

                {/* Description */}
                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed font-medium mb-6">
                    {description}
                </p>

                {/* Footer: Tech Stack Chips + Optional Project Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {technologies.map((tech) => (
                            <span
                                key={tech}
                                className="font-mono text-xs font-bold px-2.5 py-1 bg-background text-foreground border-2 border-foreground shadow-[2px_2px_0px_var(--foreground)] select-none"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {projectLink && (
                        <a
                            href={projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-black uppercase tracking-wider px-3 py-1.5 bg-foreground text-background border-2 border-foreground hover:bg-card hover:text-foreground transition-colors"
                        >
                            {linkLabel}
                            <ExternalLink className="size-3.5" />
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}