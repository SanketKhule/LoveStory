"use client";

import Image from "next/image";
import Lenis from "lenis";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Album,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Images,
  Music2,
  Pause,
  Play,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import mainImage from "../assets/main.png";
import memory01Image from "../assets/MEMORY 01.png";
import memory02Image from "../assets/MEMORY 02.png";
import memory03Image from "../assets/MEMORY 03.png";
import memory04Image from "../assets/MEMORY 04.png";
import memory05Image from "../assets/MEMORY 05.png";
import memory06Image from "../assets/MEMORY 06.png";
import memory07Image from "../assets/MEMORY 07.png";
import memory08Image from "../assets/MEMORY 08.png";
import memory10Image from "../assets/MEMORY 10.png";

const heroImage = mainImage;

const galleryPhotos = [
  {
    src: heroImage,
    title: "The Quiet Kiss",
    chapter: "Bike Ride",
    size: "tall",
    alt: "Bride and groom sharing a quiet kiss on a spiral staircase",
  },
  {
    src:memory04Image,
    title: "Golden Walk Home",
    chapter: "Caffe",
    size: "wide",
    alt: "Bride and groom walking together at sunset",
  },
  {
    src: memory05Image,
    title: "The Promise",
    chapter: "Home",
    size: "wide",
    alt: " rings resting on a textured surface",
  },
  {
    src: memory06Image,
    title: "Ivory Portrait",
    chapter: "Caffe",
    size: "tall",
    alt: "Elegant love story portrait of a couple in soft ivory tones",
  },
  {
    src: memory01Image,
    title: "Yes, Forever",
    chapter: "Engagement",
    size: "tall",
    alt: "Close-up of an engagement ring held tenderly",
  },
  {
    src: memory02Image,
    title: "Birthday Celebration",
    chapter: "Celebration",
    size: "wide",
    alt: "Couple dancing in a warm forest path",
  },
  {
    src: memory03Image,
    title: "Dipawali Lights",
    chapter: "Celebration",
    size: "tall",
    alt: "Couple seen softly through a love story veil",
  },
  {
    src: memory07Image,
    title: "Confetti Breath",
    chapter: "Celebration",
    size: "tall",
    alt: "Couple kissing as confetti floats around them",
  },
  {
    src: memory08Image,
    title: "After the Vows",
    chapter: "Celebration",
    size: "wide",
    alt: "Black and white image of a couple walking through a garden after the love story",
  },
] as const;

const timeline = [
  {
    year: "Chapter 01",
    title: "The First Look",
    copy: "Before life became our life, there was a moment where the Class-room went quiet and my heart chose you without negotiation.",
  },
  {
    year: "Chapter 02",
    title: "The Yes",
    copy: "A small ring, a trembling breath, and the feeling that the future had gently opened its doors for us.",
  },
  {
    year: "Chapter 03",
    title: "The Day",
    copy: "Every flower, every hand held, every glance across the room kept saying the same thing: we made it here together.",
  },
  {
    year: "Chapter 04",
    title: "The Always",
    copy: "Marriage did not begin at the altar. It began in every ordinary day where choosing you felt like coming home.",
  },
] as const;

const highlights = [
  "The walk that made time slow down",
  "The vows that felt like a private universe",
  "The first dance under soft gold light",
  "The laugh we tried to hide and never could",
] as const;

const futureNotes = [
  {
    title: "A Home With Warm Light",
    copy: "A place where your laugh is the sound the day waits for.",
  },
  {
    title: "Small Rituals",
    copy: "Morning tea, late drives, shared playlists, and hands that find each other without looking.",
  },
  {
    title: "The Long Version",
    copy: "Not a perfect life. A loyal one. A beautiful one. One we keep writing slowly.",
  },
] as const;

const chapters = ["All", "Engagement", "Caffe", "Celebration", "Home",] as const;
const YOUTUBE_VIDEO_ID = "XuI3FPgoVyQ";

type Chapter = (typeof chapters)[number];
type YouTubePlayer = {
  destroy: () => void;
  pauseVideo: () => void;
  playVideo: () => void;
  setVolume: (volume: number) => void;
};

type YouTubeNamespace = {
  Player: new (
    elementId: string,
    options: {
      events?: {
        onError?: () => void;
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
      };
      playerVars?: Record<string, number | string>;
      videoId: string;
    },
  ) => YouTubePlayer;
  PlayerState: {
    ENDED: number;
    PAUSED: number;
    PLAYING: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
};

export default function Home() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [activeChapter, setActiveChapter] = useState<Chapter>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [shareStatus, setShareStatus] = useState("Share memories");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.4 });
  const heroX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const heroY = useTransform(smoothY, [-1, 1], [-16, 16]);

  const particles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        x: `${(index * 29) % 100}%`,
        y: `${(index * 47) % 100}%`,
        size: `${3 + (index % 5)}px`,
        delay: `${(index % 9) * -0.8}s`,
        duration: `${8 + (index % 7)}s`,
        opacity: 0.18 + (index % 4) * 0.08,
      })),
    [],
  );

  const visiblePhotos = useMemo(
    () =>
      activeChapter === "All"
        ? galleryPhotos
        : galleryPhotos.filter((item) => item.chapter === activeChapter),
    [activeChapter],
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      anchors: true,
      duration: 1.35,
      lerp: 0.08,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, filter: "blur(16px)", y: 54 },
          {
            autoAlpha: 1,
            duration: 1.15,
            ease: "power3.out",
            filter: "blur(0px)",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
            y: 0,
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-mask-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(18% 12% round 24px)", scale: 1.08 },
          {
            clipPath: "inset(0% 0% round 24px)",
            duration: 1.35,
            ease: "power3.out",
            scale: 1,
            scrollTrigger: {
              trigger: element,
              start: "top 78%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const distance = Number(element.dataset.parallax ?? 42);
        gsap.to(element, {
          ease: "none",
          scrollTrigger: {
            end: "bottom top",
            scrub: true,
            start: "top bottom",
            trigger: element.parentElement ?? element,
          },
          y: -distance,
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scene]").forEach((element) => {
        gsap.fromTo(
          element,
          { "--scene-glow": "0%" },
          {
            "--scene-glow": "100%",
            ease: "none",
            scrollTrigger: {
              end: "bottom 35%",
              scrub: true,
              start: "top 80%",
              trigger: element,
            },
          },
        );
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedPhoto === null ? "" : "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (selectedPhoto === null) {
        return;
      }

      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedPhoto((current) =>
          current === null ? current : (current + 1) % visiblePhotos.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedPhoto((current) =>
          current === null
            ? current
            : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedPhoto, visiblePhotos.length]);

  useEffect(
    () => () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    },
    [],
  );

  const handleHeroPointer = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetHeroPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleTilt = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    card.style.setProperty("--tilt-x", `${-y * 8}deg`);
    card.style.setProperty("--tilt-y", `${x * 10}deg`);
    card.style.setProperty("--lift", "-10px");
  };

  const resetTilt = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;

    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--lift", "0px");
  };

  const loadYouTubeApi = () =>
    new Promise<YouTubeNamespace>((resolve, reject) => {
      if (window.YT?.Player) {
        resolve(window.YT);
        return;
      }

      const onReady = () => {
        if (window.YT?.Player) {
          resolve(window.YT);
          return;
        }

        reject(new Error("YouTube API failed to initialize."));
      };

      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        onReady();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]',
      );

      if (existingScript) {
        existingScript.addEventListener("load", onReady, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("Could not load YouTube API."));
      document.body.appendChild(script);
    });

  const createYouTubePlayer = async () => {
    const YT = await loadYouTubeApi();

    return new Promise<YouTubePlayer>((resolve, reject) => {
      const player = new YT.Player("yt-background-music-player", {
        events: {
          onError: () => reject(new Error("Unable to initialize YouTube player.")),
          onReady: () => {
            player.setVolume(48);
            resolve(player);
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              setIsMusicPlaying(true);
              return;
            }

            if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
              setIsMusicPlaying(false);
            }
          },
        },
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: YOUTUBE_VIDEO_ID,
          rel: 0,
        },
        videoId: YOUTUBE_VIDEO_ID,
      });
    });
  };

  const startMusic = async () => {
    if (!playerRef.current) {
      try {
        playerRef.current = await createYouTubePlayer();
      } catch (error) {
        console.error(error);
        return;
      }
    }

    playerRef.current.playVideo();
    setIsMusicPlaying(true);
  };

  const stopMusic = () => {
    playerRef.current?.pauseVideo();
    setIsMusicPlaying(false);
  };

  const toggleMusic = () => {
    if (isMusicPlaying) {
      stopMusic();
      return;
    }

    void startMusic();
  };

  const downloadAlbum = () => {
    const albumMarkup = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Forever Love Album</title></head>
<body style="font-family: Georgia, serif; background: #050403; color: #fff8ec; padding: 48px; line-height: 1.7;">
<h1>Forever Love Album</h1>
<p>For my wife, the person who turned every ordinary day into a place I want to stay.</p>
${timeline.map((item) => `<h2>${item.title}</h2><p>${item.copy}</p>`).join("")}
<h2>Love Letter</h2>
<p>I would choose you in the loud days, the quiet days, and every small day between. This is not just a love album. It is proof that the best part of my life has your name written through it.</p>
</body>
</html>`;

    const blob = new Blob([albumMarkup], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "forever-love-album.html";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const shareMemories = async () => {
    const shareData = {
      text: "A cinematic love story made for the person I love most.",
      title: "Forever Story",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus("Shared");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Link copied");
      }
    } catch {
      setShareStatus("Share memories");
    }

    window.setTimeout(() => setShareStatus("Share memories"), 2200);
  };

  const openLightbox = (index: number) => setSelectedPhoto(index);
  const selected = selectedPhoto === null ? null : visiblePhotos[selectedPhoto];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    description:
      "A luxury cinematic Love story website with love story timeline, gallery, letter, music, and album download.",
    image: galleryPhotos.map((item) => item.src),
    name: "Forever Story",
  };

  return (
    <div ref={rootRef} className="luxury-shell min-h-screen overflow-hidden">
      <div aria-hidden="true" className="h-0 w-0 overflow-hidden" id="yt-background-music-player" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="film-grain" />
        <div className="cinematic-vignette" />
        {particles.map((particle) => (
          <span
            aria-hidden="true"
            className="particle"
            key={particle.id}
            style={
              {
                "--delay": particle.delay,
                "--duration": particle.duration,
                "--opacity": particle.opacity,
                "--size": particle.size,
                "--x": particle.x,
                "--y": particle.y,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-black/35 px-4 py-3 backdrop-blur-2xl sm:px-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a className="group flex items-center gap-3" href="#hero" aria-label="Go to hero">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d8b56d]/40 bg-[#d8b56d]/10 text-[#f4d990]">
              <Album size={18} />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-xl text-ivory">Forever</span>
              <span className="block text-[10px] uppercase tracking-[0.36em] text-champagne/75">
                Love Story
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            <div className="flex items-center gap-6 text-xs uppercase tracking-[0.28em] text-ivory/68">
              <a className="nav-link" href="#story">
                Story
              </a>
              <a className="nav-link" href="#memories">
                Memories
              </a>
              <a className="nav-link" href="#gallery">
                Gallery
              </a>
              <a className="nav-link" href="#letter">
                Letter
              </a>
            </div>
            <div className="hidden items-center gap-2 lg:flex">
              <button
                className="control-button header-control"
                onClick={toggleMusic}
                type="button"
                aria-label={isMusicPlaying ? "Pause background music" : "Play background music"}
              >
                {isMusicPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span>{isMusicPlaying ? "Playing" : "Music"}</span>
              </button>
              <button className="control-button header-control" onClick={downloadAlbum} type="button">
                <Download size={16} />
                <span>Album</span>
              </button>
              <button
                className="control-button header-control"
                onClick={() => void shareMemories()}
                type="button"
              >
                <Share2 size={16} />
                <span>{shareStatus}</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      <aside className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-black/55 p-2 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:bottom-6 lg:hidden">
        <button
          className="control-button"
          onClick={toggleMusic}
          type="button"
          aria-label={isMusicPlaying ? "Pause background music" : "Play background music"}
        >
          {isMusicPlaying ? <Pause size={17} /> : <Play size={17} />}
          <span className="hidden sm:inline">
            {isMusicPlaying ? "Playing" : "Music"}
          </span>
        </button>
        <button className="control-button" onClick={downloadAlbum} type="button">
          <Download size={17} />
          <span className="hidden sm:inline">Album</span>
        </button>
        <button className="control-button" onClick={() => void shareMemories()} type="button">
          <Share2 size={17} />
          <span className="hidden sm:inline">{shareStatus}</span>
        </button>
      </aside>

      <main className="relative z-10">
        <section
          id="hero"
          className="relative min-h-screen overflow-hidden"
          onMouseMove={handleHeroPointer}
          onMouseLeave={resetHeroPointer}
        >
          <motion.div className="absolute inset-0" style={{ x: heroX, y: heroY, scale: 1.06 }}>
            <Image
              alt="Bride and groom sharing a quiet kiss on a cinematic spiral staircase"
              className="object-cover"
              fill
              priority
              quality={90}
              sizes="100vw"
              src={heroImage}
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,2,2,0.86),rgba(2,2,2,0.34)_46%,rgba(2,2,2,0.72)),linear-gradient(180deg,rgba(0,0,0,0.15),rgba(0,0,0,0.94))]" />

          <div className="relative flex min-h-screen items-end px-5 pb-32 pt-32 sm:px-8 sm:pb-36 lg:px-14">
            <div className="mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-[1.05fr_0.75fr]">
              <div>
                <motion.p
                  className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#d8b56d]/30 bg-[#d8b56d]/10 px-4 py-2 text-xs uppercase tracking-[0.36em] text-champagne"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <Sparkles size={14} />
                  For the woman I get to call my wife
                </motion.p>
                <motion.h1
                  className="max-w-5xl font-serif text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[0.88] text-ivory"
                  initial={{ opacity: 0, y: 56, filter: "blur(14px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  Our Forever
                  <span className="gold-text block">Begins Here</span>
                </motion.h1>
                <motion.p
                  className="mt-8 max-w-2xl text-base leading-8 text-ivory/78 sm:text-lg"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.9 }}
                >
                  A private cinematic love album made from the moments that still make
                  my heart pause: your smile, our vows, and the quiet certainty that I
                  would choose you again.
                </motion.p>
                <motion.div
                  className="mt-9 flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.8 }}
                >
                  <a className="primary-button" href="#story">
                    Begin the story
                  </a>
                  <button className="secondary-button" onClick={toggleMusic} type="button">
                    <Music2 size={17} />
                    {isMusicPlaying ? "Pause the score" : "Play the score"}
                  </button>
                </motion.div>
              </div>

              <motion.div
                className="hero-note hidden rounded-[2rem] border border-white/15 bg-black/32 p-6 shadow-2xl shadow-black/45 backdrop-blur-2xl lg:block"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                <p className="text-xs uppercase tracking-[0.36em] text-champagne/80">Scene 01</p>
                <p className="mt-5 font-serif text-4xl leading-tight text-ivory">
                  You were never just the bride in the frame. You were the whole
                  light of the room.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                  {["Love", "Vows", "Always"].map((item) => (
                    <span
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-xs uppercase tracking-[0.22em] text-ivory/72"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="story" className="scene-section" data-scene>
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="eyebrow" data-reveal>
                  Our love story
                </p>
                <h2 className="section-title" data-reveal>
                  The moments that made us inevitable.
                </h2>
                <p className="section-copy" data-reveal>
                  Not every chapter was loud. Some of the best ones were simply your
                  hand finding mine, a look across the room, a promise said softly and
                  meant completely.
                </p>
              </div>

              <div className="relative">
                <div className="timeline-line" />
                {timeline.map((item, index) => (
                  <motion.article
                    className="timeline-card tilt-card"
                    data-reveal
                    key={item.title}
                    onMouseLeave={resetTilt}
                    onMouseMove={handleTilt}
                    whileHover={{ scale: 1.015 }}
                  >
                    <span className="timeline-dot" />
                    <p className="text-xs uppercase tracking-[0.36em] text-champagne/80">
                      {item.year}
                    </p>
                    <h3 className="mt-4 font-serif text-4xl text-ivory">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-ivory/70 sm:text-base">
                      {item.copy}
                    </p>
                    <span className="absolute right-6 top-6 font-serif text-6xl text-white/[0.035]">
                      0{index + 1}
                    </span>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="memories" className="scene-section border-y border-white/10" data-scene>
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
            <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="eyebrow" data-reveal>
                  Love Story memories
                </p>
                <h2 className="section-title max-w-4xl" data-reveal>
                  The yes that changed the shape of every tomorrow.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-ivory/68" data-reveal>
                A proposal is a second, but the feeling keeps echoing through every
                choice after it.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {galleryPhotos.slice(4, 7).map((item, index) => (
                <motion.article
                  className="memory-card tilt-card"
                  data-reveal
                  key={item.title}
                  onMouseLeave={resetTilt}
                  onMouseMove={handleTilt}
                >
                  <div
                    className={`relative overflow-hidden rounded-3xl ${
                      index === 1 ? "aspect-[1.05/1]" : "aspect-[0.88/1]"
                    }`}
                    data-mask-reveal
                  >
                    <Image
                      alt={item.alt}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      src={item.src}
                    />
                  </div>
                  <div className="mt-6">
                    <p className="text-xs uppercase tracking-[0.32em] text-champagne/75">
                      Memory 0{index + 1}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-ivory">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-ivory/65">
                      A frame for the breath before forever became real.
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden" data-scene>
          <div className="absolute inset-0 opacity-45" data-parallax="65">
            <Image
              alt="Couple walking at sunset after the love story"
              className="object-cover"
              fill
              sizes="100vw"
              src={galleryPhotos[1].src}
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,3,0.94),rgba(5,4,3,0.72),rgba(5,4,3,0.94))]" />
          <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:px-14 lg:py-40">
            <div className="max-w-3xl">
              <p className="eyebrow" data-reveal>
                Love story highlights
              </p>
              <h2 className="section-title" data-reveal>
                A day made of gold, breath, and tiny miracles.
              </h2>
            </div>

            <div className="mt-16 grid gap-4 md:grid-cols-4">
              {highlights.map((highlight, index) => (
                <div className="highlight-card" data-reveal key={highlight}>
                  <span className="font-serif text-5xl text-champagne/70">0{index + 1}</span>
                  <p className="mt-8 text-base leading-7 text-ivory/78">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="scene-section" data-scene>
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
            <div className="mb-10 grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow" data-reveal>
                  Interactive gallery
                </p>
                <h2 className="section-title" data-reveal>
                  Touch a frame. Step back into the feeling.
                </h2>
              </div>

              <div className="flex flex-wrap justify-start gap-2 lg:justify-end" data-reveal>
                {chapters.map((chapter) => (
                  <button
                    className={`chapter-pill ${activeChapter === chapter ? "is-active" : ""}`}
                    key={chapter}
                    onClick={() => {
                      setActiveChapter(chapter);
                      setSelectedPhoto(null);
                    }}
                    type="button"
                  >
                    {chapter}
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="gallery-grid">
              <AnimatePresence mode="popLayout">
                {visiblePhotos.map((item, index) => (
                  <motion.button
                    className={`gallery-tile ${item.size === "tall" ? "gallery-tile-tall" : ""}`}
                    data-mask-reveal
                    key={item.title}
                    layout
                    onClick={() => openLightbox(index)}
                    type="button"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Image
                      alt={item.alt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      src={item.src}
                    />
                    <span className="gallery-overlay">
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-champagne">
                        <Images size={15} />
                        {item.chapter}
                      </span>
                      <span className="mt-2 block font-serif text-3xl text-ivory">
                        {item.title}
                      </span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section id="letter" className="scene-section border-y border-white/10" data-scene>
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-14 lg:py-32">
            <div className="relative min-h-[520px] overflow-hidden rounded-[2rem]" data-mask-reveal>
              <Image
                alt="Love story rings as a symbol of a lasting promise"
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                src={memory10Image}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.76))]" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-xs uppercase tracking-[0.36em] text-champagne/80">
                  Personal love letter
                </p>
                <p className="mt-4 font-serif text-4xl text-ivory">
                  Written for the woman behind every vow.
                </p>
              </div>
            </div>

            <article className="letter-panel" data-reveal>
              <p className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">
                My love,
              </p>
              <div className="mt-8 space-y-6 text-base leading-8 text-ivory/76 sm:text-lg">
                <p>
                  I would choose you in a crowded room, on a random Tuesday, in every
                  lifetime. I would choose you in the loud days, the quiet days, and
                  every small day between. This is not just a  album. It is proof
                  that the best part of my life has your name written through it.
                </p>
                <p>
                  From the moment we met, you have been the most beautiful surprise of my
                  life. You have made ordinary days feel like a celebration and hard days
                  feel like we are in it together. You have been my calm, my joy, and the
                  most breathtaking light I have ever seen.
                </p>
                <p>
                  This album ends here, but our story does not. It keeps going in the
                  morning light, in the shared quiet, and in every day I get to come home
                  to you.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-3 text-champagne">
                <Heart className="fill-[#d8b56d]/20" size={22} />
                <span className="font-serif text-2xl">Always, completely, yours.</span>
              </div>
            </article>
          </div>
        </section>

        <section className="scene-section" data-scene>
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
            <div className="max-w-3xl">
              <p className="eyebrow" data-reveal>
                Future together
              </p>
              <h2 className="section-title" data-reveal>
                The love story was one day. Loving you is the lifetime.
              </h2>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {futureNotes.map((note) => (
                <div
                  className="future-card tilt-card"
                  data-reveal
                  key={note.title}
                  onMouseLeave={resetTilt}
                  onMouseMove={handleTilt}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-[#d8b56d]/30 bg-[#d8b56d]/10 text-champagne">
                    <Heart size={19} />
                  </span>
                  <h3 className="mt-9 font-serif text-4xl text-ivory">{note.title}</h3>
                  <p className="mt-5 text-base leading-8 text-ivory/68">{note.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-24 text-center" data-scene>
          <div className="absolute inset-0 opacity-40" data-parallax="90">
            <Image
              alt="Cinematic black and white newlywed kiss with confetti"
              className="object-cover"
              fill
              sizes="100vw"
              src={galleryPhotos[7].src}
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(216,181,109,0.18),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.64),rgba(0,0,0,0.94))]" />

          <div className="relative mx-auto max-w-5xl">
            <p className="eyebrow justify-center" data-reveal>
              Final forever screen
            </p>
            <h2 className="mt-8 font-serif text-[clamp(4.4rem,12vw,11rem)] font-semibold leading-[0.86] text-ivory" data-reveal>
              I would marry you
              <span className="gold-text block">in every lifetime.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-ivory/72 sm:text-lg" data-reveal>
              This album ends here, but our story does not. It keeps going in the
              morning light, in the shared quiet, and in every day I get to come home
              to you.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
              <button className="primary-button" onClick={downloadAlbum} type="button">
                <Download size={18} />
                Download album
              </button>
              <button className="secondary-button" onClick={() => void shareMemories()} type="button">
                <Share2 size={18} />
                {shareStatus}
              </button>
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selected && selectedPhoto !== null ? (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} lightbox`}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              type="button"
              aria-label="Close gallery lightbox"
            >
              <X size={20} />
            </button>

            <button
              className="lightbox-arrow left-4 sm:left-8"
              onClick={() =>
                setSelectedPhoto((selectedPhoto - 1 + visiblePhotos.length) % visiblePhotos.length)
              }
              type="button"
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              className="relative h-[76vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.03] shadow-2xl shadow-black/60"
              initial={{ y: 28, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.98 }}
            >
              <Image
                alt={selected.alt}
                className="object-contain"
                fill
                sizes="100vw"
                src={selected.src}
              />
            </motion.div>

            <button
              className="lightbox-arrow right-4 sm:right-8"
              onClick={() => setSelectedPhoto((selectedPhoto + 1) % visiblePhotos.length)}
              type="button"
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>

            <div className="mt-5 text-center">
              <p className="text-xs uppercase tracking-[0.36em] text-champagne/70">
                {selected.chapter}
              </p>
              <p className="mt-2 font-serif text-3xl text-ivory">{selected.title}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
