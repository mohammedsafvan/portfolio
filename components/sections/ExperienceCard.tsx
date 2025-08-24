import BentoCard from "@/components/BentoCard";
import { experience } from "@/lib/data";
import Image from "next/image";

interface Props {
  className?: string;
}

export default function ExperienceCard({ className }: Props) {
  return (
    <BentoCard
      className={`p-6 flex flex-col items-start space-y-4 ${className}`}
    >
      <h2 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
        Experience
      </h2>
      <div className="flex flex-col items-start space-y-4 w-full">
        {experience.map((exp, key) => (
          <div key={key} className="flex w-full ">
            <a
              key={key}
              href={exp.companyProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2"
            >
              <Image
                src={exp.companyLogo}
                alt={`${exp.companyName} Logo`}
                width={48}
                height={48}
                sizes="48px"
                className="rounded-full object-cover"
              />
            </a>
            <div className="flex justify-between w-full items-center">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
                  {exp.companyName}
                </span>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  {exp.role}
                </span>
              </div>
              <span className="text-sm text-zinc-600 dark:text-zinc-400 hidden md:inline">
                {exp.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
