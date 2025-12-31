import Link from "next/link";
import Typewriter from "@/components/Typewriter";
import Gallery from "@/components/Gallery";
import { ArrowRight } from "lucide-react";
import { getAchievementImages } from "@/lib/achievements";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] text-center px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">Vivek</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-light text-muted-foreground h-[60px]">
            I am  <Typewriter words={["AI/ML Engineer", "SIH 2025 Winner", "Generative AI Dev", "Cybersecurity Analyst"]} />
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground/80 max-w-2xl mx-auto">
            Building intelligent systems and secure scalable applications.
            Transforming ideas into reality through code and innovation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <Link
              href="/work"
              className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-md transition-all duration-300 neon-border hover:bg-secondary/10"
            >
              <div className="absolute inset-0 w-0 bg-secondary/10 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
              <span className="relative text-secondary font-bold flex items-center gap-2">
                View My Work <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="px-8 py-3 text-foreground/80 hover:text-white font-medium border border-transparent hover:border-gray-700 rounded-md transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      <Gallery initialImages={getAchievementImages()} />
    </div>
  );
}
