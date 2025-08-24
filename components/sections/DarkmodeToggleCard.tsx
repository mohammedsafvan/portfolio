"use client";
import BentoCard from "@/components/BentoCard";
import dynamic from "next/dynamic";

const DarkmodeToggle = dynamic(() => import("@/components/DarkmodeToggle"), {
  ssr: false,
});

interface Props {
  className?: string;
}

export default function DarkmodeToggleCard({ className }: Props) {
  return (
    <BentoCard className={`flex justify-center items-center ${className}`}>
      <DarkmodeToggle />
    </BentoCard>
  );
}
