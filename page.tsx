import Clock from "@/app/components/Clock";
import ListenerCount from "@/app/components/ListenerCount";
import SocialLinks from "@/app/components/SocialLinks";
import Player from "@/app/components/Player";

const safeTop = { paddingTop: "max(1rem, env(safe-area-inset-top))" };
const safeBottom = { paddingBottom: "max(1rem, env(safe-area-inset-bottom))" };
const safeLeft = { paddingLeft: "max(1rem, env(safe-area-inset-left))" };
const safeRight = { paddingRight: "max(1rem, env(safe-area-inset-right))" };

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* 1. Fixed background scene, landscape by default, portrait swap in CSS */}
      <div className="hero-bg fixed inset-0 -z-20 bg-cover bg-center" aria-hidden="true" />
      <div
        className="fixed inset-0 -z-20 bg-gradient-to-b from-black/35 via-black/20 to-black/60"
        aria-hidden="true"
      />

      {/* 2. Fixed film-grain overlay */}
      <div className="grain-overlay fixed inset-0 -z-10" aria-hidden="true" />

      {/* 3. Fixed top row: clock / listener count / social links */}
      <div
        className="fixed inset-x-0 top-0 z-10 grid grid-cols-3 items-start"
        style={{ ...safeTop, ...safeLeft, ...safeRight }}
      >
        <div className="justify-self-start">
          <Clock />
        </div>
        <div className="justify-self-center pt-0.5">
          <ListenerCount />
        </div>
        <div className="justify-self-end">
          <SocialLinks />
        </div>
      </div>

      {/* 4. Player, bottom-anchored */}
      <div
        className="fixed inset-x-0 bottom-0 z-10 flex justify-center"
        style={{ ...safeBottom, ...safeLeft, ...safeRight }}
      >
        <Player />
      </div>
    </main>
  );
}
