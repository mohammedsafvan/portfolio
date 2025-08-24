import { Button } from "@/components/ui/button";
import BentoCard from "@/components/BentoCard";
import { Download } from "lucide-react";

interface Props {
  className?: string;
}

export default function ResumeCard({ className }: Props) {
  return (
    <BentoCard className={`flex justify-center items-center ${className}`}>
      <Button asChild variant="outline" className="f">
        <a download href="/Mohammed Safvan.pdf">
          <Download className="w-5 h-5" />
          <span>Resume</span>
          <span className="hidden md:inline">📄</span>
        </a>
      </Button>
    </BentoCard>
  );
}
