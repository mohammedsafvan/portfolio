import BentoCard from "@/components/BentoCard";
import { projects } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { Marquee, MarqueeContent } from "@/components/ui/kibo-ui/marquee";

interface Props {
  className?: string;
}

export default function ProjectsCard({ className }: Props) {
  return (
    <BentoCard className={`flex flex-col pl-4 sm:pl-8 ${className}`}>
      <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Projects</h1>
      <div className="space-y-3">
        {projects.map((project, key) => (
          <a
            key={key}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col group"
          >
            <div className="flex items-center gap-2 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-nowrap">{project.title}</span>
              <Marquee>
                <MarqueeContent>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">{project.description}</span>
                </MarqueeContent>
              </Marquee>
            </div>
          </a>
        ))}
      </div>
    </BentoCard>
  );
}
