"use client";

export default function LockSpline() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[36px] border border-white/10 bg-black/60 backdrop-blur-md">
      <iframe
        src="https://my.spline.design/YOUR-SCENE-URL/"
        frameBorder="0"
        width="100%"
        height="100%"
        className="rounded-[36px]"
        allow="autoplay; fullscreen"
      />

      {/* subtle gloss overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.15),transparent_45%)]" />
    </div>
  );
}
