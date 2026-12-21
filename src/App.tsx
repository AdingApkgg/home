import { useLayoutEffect, useRef } from "react";
import { AboutIntro } from "@/components/about-intro";
import { AppBackground } from "@/components/app-background";
import { AppFooter } from "@/components/app-footer";
import { AppLoading } from "@/components/app-loading";
import { CommentsPanel } from "@/components/comments-panel";
import { Hero } from "@/components/hero";
import { LinkGrid } from "@/components/link-grid";
import { MusicPanel } from "@/components/music-panel";
import { SettingsDialog } from "@/components/settings-panel";
import { ThemeProvider } from "@/components/theme-provider";
import { TopBar } from "@/components/top-bar";
import { choreographPage } from "@/lib/fx/choreograph";
import { prefersReducedMotion, revealPage } from "@/lib/fx/reveal";
import { getAnniversary, getHello } from "@/lib/get-time";
import { isBuildPrerender, isPrerendered } from "@/lib/prerender";
import { toast } from "@/lib/toast";
import { useMain } from "@/store/main";

export function App() {
  const imgLoaded = useMain((s) => s.imgLoaded);
  const fxOn = useMain((s) => s.fx);
  // 预渲染过的页面首帧已有内容，别因为图片没 load 完就整块撤掉。
  const ready = imgLoaded || isPrerendered();

  // 首屏入场只跑一次，首屏以下交给滚动编排：预渲染页、关掉动效、系统要求减少动效都直接落位。
  const revealedRef = useRef(false);
  useLayoutEffect(() => {
    if (!ready || revealedRef.current) return;
    revealedRef.current = true;
    // 构建期快照什么也不写：不落位、不留内联样式，hydration 时服务端与客户端一致。
    if (isBuildPrerender()) return;
    revealPage({ reduced: !fxOn || prefersReducedMotion() });
  }, [ready, fxOn]);

  useLayoutEffect(() => {
    if (!ready || isBuildPrerender() || !fxOn) return;
    const choreo = choreographPage();
    return () => choreo.dispose();
  }, [ready, fxOn]);

  const greetedRef = useRef(false);
  const handleLoadComplete = () => {
    if (greetedRef.current) return;
    greetedRef.current = true;
    toast(`${getHello()}，欢迎回来`);
    const anniv = getAnniversary();
    if (anniv) toast(`今天是${anniv}`, { duration: 10000 });
  };

  return (
    <>
      <ThemeProvider />
      <AppLoading />
      <AppBackground onLoadComplete={handleLoadComplete} />

      {ready && <TopBar />}

      {/* 通读进度：页顶一条细线，跟着滚动位置长。动效关闭时它只是不涨。 */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-40 h-px">
        <div
          data-scroll-rule
          className="h-px w-full origin-left bg-ring/60"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {ready && (
        // 宽一点的版心 + 12 栏栅格：主体是索引表，不是居中的一列卡片。
        <main
          className={`mx-auto w-full max-w-[70rem] px-5 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[calc(5rem+env(safe-area-inset-top))] transition-opacity duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-8 sm:pt-[calc(6rem+env(safe-area-inset-top))] lg:px-10 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col gap-14 sm:gap-16 lg:gap-20">
            <Hero />
            <AboutIntro />
            <LinkGrid />
            <AppFooter />
          </div>
        </main>
      )}

      {ready && <MusicPanel />}

      {/*
        Dialogs are always rendered. They have their own open-state gates and
        must not unmount when imgLoaded briefly flips to false during a
        wallpaper swap — otherwise the open dialog would disappear.
      */}
      <SettingsDialog />
      <CommentsPanel />
    </>
  );
}
