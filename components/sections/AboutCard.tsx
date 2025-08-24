import BentoCard from "@/components/BentoCard";

interface Props {
  className?: string;
}

export default function AboutCard({ className }: Props) {
  return (
    <BentoCard className={`flex flex-col space-y-2 justify-center m-auto pl-4 sm:pl-8 ${className}`}>
      <span className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 break-words">
        I’m a developer who enjoys building, messing with Linux, and diving into low-level code. <br />
        Always learning 💻.
      </span>
    </BentoCard>
  );
}
