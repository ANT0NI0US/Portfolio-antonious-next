import CursorPulse from "@/components/ui/CursorPulse";

export default function BannerHero() {
  return (
    <div className="flex flex-col items-start gap-3 text-left">
      <p className="text-light/55 flex items-center gap-1 font-mono text-sm sm:text-base lg:text-lg">
        <span className="text-light/40">&gt;</span>
        const dev
        <span className="text-light/40">=</span>
        <span className="text-primary">&quot;Antonious Nasr&quot;</span>
        <span className="text-light/40">;</span>
        <CursorPulse className="h-5" />
      </p>

      <h1 className="text-light max-w-2xl text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl 2xl:text-6xl">
        Crafting high-performance web apps with modern technologies
      </h1>
    </div>
  );
}
