import BentoCard from "@/components/BentoCard";
import { articles } from "@/lib/data";
import { ArrowRight } from "lucide-react";

interface Props {
  className?: string;
}

export default function ArticlesCard({ className }: Props) {
  return (
    <BentoCard className={`flex flex-col pl-4 sm:pl-8 ${className}`}>
      <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Articles</h1>
      {articles.map((article, key) => (
        <div
          key={key}
          className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-300 flex items-center gap-2 my-1 break-words"
        >
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 ${
              article.href === "#"
                ? "cursor-not-allowed text-zinc-400 dark:text-zinc-600"
                : "cursor-pointer hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            }`}
          >
            {article.title}
          </a>
        </div>
      ))}
    </BentoCard>
  );
}
