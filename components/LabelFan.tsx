"use client";

/** Fanned label tags — matches the mockup illustration */
export default function LabelFan() {
  const tags = [
    { rot: -28, z: 1, delay: "0s" },
    { rot: -14, z: 2, delay: "0.05s" },
    { rot: 0, z: 5, delay: "0.1s" },
    { rot: 14, z: 3, delay: "0.15s" },
    { rot: 28, z: 1, delay: "0.2s" },
  ];

  return (
    <div className="label-fan relative mx-auto h-44 w-full max-w-[280px] sm:h-52 sm:max-w-[320px]">
      <div className="absolute inset-0 flex items-end justify-center">
        {tags.map((t, i) => (
          <div
            key={i}
            className="label-tag absolute bottom-0 h-32 w-[72px] sm:h-36 sm:w-20 animate-fade-up"
            style={{
              transform: `rotate(${t.rot}deg) translateY(8px)`,
              zIndex: t.z,
              animationDelay: t.delay,
              transformOrigin: "bottom center",
            }}
          >
            {/* hole punch */}
            <div className="absolute left-1/2 top-2.5 h-3 w-3 -translate-x-1/2 rounded-full bg-white/90 shadow-inner" />
            {/* lines */}
            <div className="absolute left-3 right-3 top-9 space-y-1.5 opacity-40">
              <div className="h-1 rounded-full bg-white/70" />
              <div className="h-1 w-2/3 rounded-full bg-white/50" />
              <div className="h-1 w-1/2 rounded-full bg-white/40" />
            </div>
            {/* label text */}
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-[9px] font-bold tracking-wider text-white/90 sm:text-[10px]">
                LABEL
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
