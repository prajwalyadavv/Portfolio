import { ExternalLink, Terminal } from 'lucide-react'
import { AiFillGithub } from 'react-icons/ai'

export interface ProjectCardProps {
    title: string
    description: string
    technologies: string[]
    githubLink?: string
    liveLink?: string
    image?: string
}

export default function ProjectCard({
    title,
    description,
    technologies,
    githubLink,
    liveLink,
    image,
}: ProjectCardProps) {
    return (
        <article className="group h-full flex flex-col bg-card text-foreground rounded-none border-4 border-foreground shadow-[6px_6px_0px_0px_var(--foreground)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_var(--foreground)] active:translate-x-0 active:translate-y-0 active:shadow-[6px_6px_0px_0px_var(--foreground)] transition-all duration-300 ease-out overflow-hidden">
            {/* 16:9 Project Preview Container + Floating Top-Right Links */}
            <div className="aspect-video w-full border-b-4 border-foreground bg-background overflow-hidden relative">
                {image ? (
                    <img
                        src={image}
                        alt={`${title} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-muted-foreground font-mono select-none">
                        <Terminal className="size-8 text-foreground/60" />
                        <span className="text-xs font-bold uppercase tracking-widest">
                            preview_pending.exe
                        </span>
                    </div>
                )}

                {/* Top-Right Floating GitHub & Live Link Buttons */}
                {(githubLink || liveLink) && (
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                        {githubLink && (
                            <a
                                href={githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View GitHub Repository"
                                aria-label={`View ${title} source code on GitHub`}
                                className="p-2 border-2 border-foreground bg-card text-foreground rounded-none shadow-[3px_3px_0px_var(--foreground)] hover:bg-foreground hover:text-background hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--foreground)] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center"
                            >
                                <AiFillGithub className="size-5" />
                            </a>
                        )}
                        {liveLink && (
                            <a
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Open Live Demo"
                                aria-label={`Visit ${title} live demo`}
                                className="p-2 border-2 border-foreground bg-card text-foreground rounded-none shadow-[3px_3px_0px_var(--foreground)] hover:bg-foreground hover:text-background hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--foreground)] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center"
                            >
                                <ExternalLink className="size-5" />
                            </a>
                        )}
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-1 gap-4">
                <div>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-foreground leading-snug mb-2">
                        {title}
                    </h3>
                    <p className="text-sm sm:text-base text-foreground/80 leading-relaxed font-medium">
                        {description}
                    </p>
                </div>

                {/* Bottom-Aligned Uppercase Tech Stack Tags */}
                <div className="mt-auto pt-4 border-t-2 border-dashed border-foreground/20 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-background text-foreground border-2 border-foreground select-none"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    )
}