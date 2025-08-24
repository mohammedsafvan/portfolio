import BentoCard from "@/components/BentoCard";
import { accounts } from "@/lib/data";

interface Props {
  className?: string;
}

export default function AccountsCard({ className }: Props) {
  return (
    <BentoCard className={`border w-full h-full flex justify-center items-center border-zinc-300 dark:border-zinc-800 hover:border-zinc-500 dark:hover:border-zinc-700 transition-all duration-300 rounded-4xl p-6 sm:p-8 mx-auto ${className}`}>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full">
        {accounts.map((account, key) => (
          <a
            key={key}
            target="_blank"
            href={account.href}
            rel="noopener noreferrer"
            className="flex justify-center"
          >
            <div className="w-14 sm:w-16 h-14 sm:h-16 flex justify-center items-center rounded-2xl bg-zinc-200 dark:bg-zinc-900 hover:bg-zinc-300 dark:hover:bg-zinc-800 transition-colors">
              <account.icon className="h-6 w-6 sm:h-7 sm:w-7 text-zinc-700 dark:text-zinc-200" />
            </div>
          </a>
        ))}
      </div>
    </BentoCard>
  );
}
