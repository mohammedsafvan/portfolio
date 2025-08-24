import Link from "next/link";
import BentoCard from "@/components/BentoCard";

interface Props {
  className?: string;
}

export default function IntroCard({ className }: Props) {
  return (
    <BentoCard className={`flex flex-col justify-center space-y-3 ${className}`}>
      <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-gray-100 pl-4 sm:pl-8 break-words">
        Hi, I&apos;m <span className="font-bold">Mohammed Safvan</span>
      </h1>
      <span className="pl-4 sm:pl-8 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 break-words">
        Software Engineer, currently working at{" "}
        <Link href="https://www.zackriya.com/">
          <span className="underline">Zackriya Solutions</span>
        </Link>
        , Trivandrum.
      </span>
    </BentoCard>
  );
}
