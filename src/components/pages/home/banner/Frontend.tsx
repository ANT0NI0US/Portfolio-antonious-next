export default function Frontend() {
  return (
    <div className="flex items-center gap-3">
      <div className="before-content relative flex w-fit items-center">
        <span className="text-light mix-blend-difference text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
          Full Stack Developer
        </span>
      </div>
      <span aria-hidden="true" className="bg-light/25 h-3.5 w-px" />
      <span className="text-primary font-mono text-xs tracking-[6px] uppercase sm:text-sm">
        MERN Stack
      </span>
    </div>
  );
}
