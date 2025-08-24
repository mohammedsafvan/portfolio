import BentoCard from "@/components/BentoCard";
import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@/components/ui/kibo-ui/marquee";
import { techStack } from "@/lib/data";
import Image from "next/image";

interface Props {
  className?: string;
}

export default function TechStackCard({ className }: Props) {
  return (
    <BentoCard
      className={`flex justify-center items-center overflow-hidden ${className}`}
    >
      <Marquee>
        <MarqueeContent>
          {techStack.map((tech, index) => (
            <MarqueeItem className="h-16 w-16" key={index}>
              <Image
                alt={tech.label}
                src={tech.icon}
                width={64}
                height={64}
                sizes="64px"
                className="rounded-full"
              />
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </BentoCard>
  );
}
