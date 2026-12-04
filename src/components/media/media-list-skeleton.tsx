import { cn } from "@/lib/utils";

type MediaListSkeletonProps = {
  type: "Movies" | "Series";
};

const visibilityClasses = [
  "",
  "",
  "hidden sm:block",
  "hidden md:block",
  "hidden lg:block",
  "hidden xl:block",
  "hidden xl:block",
];

function MediaListSkeleton({ type }: MediaListSkeletonProps) {
  const posterAspect = type === "Movies" ? "aspect-[165/256]" : "aspect-[182/256]";

  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4"
    >
      {visibilityClasses.map((visibility, index) => (
        <div key={index} className={visibility}>
          <div className="border border-neutral-800 rounded-2xl overflow-hidden">
            <div className={cn("w-full animate-pulse bg-neutral-800/60", posterAspect)} />
          </div>
          <div className="flex flex-col gap-2 mt-2 px-1">
            <div className="h-3 w-3/4 rounded-full bg-neutral-800/60 animate-pulse" />
            <div className="h-3 w-1/2 rounded-full bg-neutral-800/60 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

export { MediaListSkeleton };
