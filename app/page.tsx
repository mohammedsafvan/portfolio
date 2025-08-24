import ProfileImageCard from "@/components/sections/ProfileImageCard";
import IntroCard from "@/components/sections/IntroCard";
import AccountsCard from "@/components/sections/AccountsCard";
import TechStackCard from "@/components/sections/TechStackCard";
import ResumeCard from "@/components/sections/ResumeCard";
import ArticlesCard from "@/components/sections/ArticlesCard";
import AboutCard from "@/components/sections/AboutCard";
import ExperienceCard from "@/components/sections/ExperienceCard";
import ProjectsCard from "@/components/sections/ProjectsCard";
import DarkmodeToggleCard from "@/components/sections/DarkmodeToggleCard";

export default function Home() {
  return (
    <div className="mt-8 p-6 text-zinc-800 dark:text-zinc-200 flex justify-center min-h-screen items-center">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 auto-rows-[19rem]">
        <ProfileImageCard className="order-1 sm:order-2 sm:col-span-2 md:col-span-1 md:col-start-2 lg:col-span-1" />

        <IntroCard className="order-2 sm:order-1 sm:col-span-2 md:col-span-3 lg:col-span-2" />

        <AccountsCard className="order-3 sm:col-span-2 md:col-span-3 lg:col-span-1" />

        <TechStackCard className="order-4 lg:order-1 sm:col-span-2 md:col-span-3 lg:col-span-1 lg:col-start-5 lg:row-start-1" />

        <ResumeCard className="order-7 sm:col-span-2 md:col-span-3 lg:col-span-1 lg:col-start-1 lg:row-start-2" />

        <ArticlesCard className="order-4 sm:col-span-2 md:col-span-3 lg:col-span-2" />

        <AboutCard className="order-3 sm:col-span-2 md:col-span-3 lg:col-span-2" />

        <ExperienceCard className="order-6 sm:col-span-2 md:col-span-3 lg:col-span-2" />

        <ProjectsCard className="order-3 sm:col-span-2 md:col-span-3 lg:col-span-2" />

        <DarkmodeToggleCard className="order-8 sm:col-span-2 md:col-span-3 lg:col-span-1" />
      </div>
    </div>
  );
}
