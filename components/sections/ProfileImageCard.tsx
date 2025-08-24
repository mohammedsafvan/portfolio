import Image from "next/image";
import BentoCard from "@/components/BentoCard";

interface Props {
  className?: string;
}

export default function ProfileImageCard({ className }: Props) {
  return (
    <BentoCard className={`relative overflow-hidden ${className}`} noPadding>
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-0" />
      <Image
        alt="profile"
        fill
        src={"/profile.jpg"}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
        priority
        className="rounded-4xl p-0.5 bg-black object-cover"
      />
    </BentoCard>
  );
}
