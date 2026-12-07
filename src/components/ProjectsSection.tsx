import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import twistIcon from "@/assets/twist-icon.png";
import twistImg1 from "@/assets/Twist-Game-Flow-1.png";
import twistImg2 from "@/assets/Twist-Game-Flow-2.png";
import twistImg3 from "@/assets/Twist-Game-Flow-3.png";
import twistImg4 from "@/assets/Twist-Game-Flow-4.png";
import twistImg5 from "@/assets/Twist-Game-Flow-5.png";
import twistImg6 from "@/assets/Twist-Game-Flow-6.png";
import twistImg7 from "@/assets/Twist-Game-Flow-7.png";
import twistImg8 from "@/assets/Twist-Game-Flow-8.png";
import twistImg9 from "@/assets/Twist-Game-Flow-9.png";
import mcpimage from "@/assets/mcpimage.png";
import tuneboyLogo from "@/assets/tuneboy_logo.png";
import tuneboyAvif from "@/assets/tuneboy.avif";
import crImg0 from "@/assets/chrome-recorder-0-title.jpg";
import crImg1 from "@/assets/chrome-recorder-1-record.jpg";
import crImg2 from "@/assets/chrome-recorder-2-trim.jpg";
import crImg3 from "@/assets/chrome-recorder-3-formats.jpg";
import crImg4 from "@/assets/chrome-recorder-4-library.jpg";
import crImg5 from "@/assets/chrome-recorder-5-themes.jpg";
import tillysynth1 from "@/assets/tillysynth-1.png";
import tillysynth2 from "@/assets/tillysynth-2.png";
import tillysynth3 from "@/assets/tillysynth-3.png";
import tillysynth4 from "@/assets/tillysynth-4.png";
import tillysynth5 from "@/assets/tillysynth-5.png";
import campSorterDemo from "@/assets/campsorter-demo.png";
import campSorterDemo2 from "@/assets/campsorter-demo-2.png";
import campSorterDemo3 from "@/assets/campsorter-demo-3.png";
import uniDash1 from "@/assets/uni-dashboard-1.png";
import uniDash2 from "@/assets/uni-dashboard-2.png";
import uniDash3 from "@/assets/uni-dashboard-3.png";
import shazam1 from "@/assets/shazam-1.png";
import shazam2 from "@/assets/shazam-2.png";
import shazam3 from "@/assets/shazam-3.png";
import shazam4 from "@/assets/shazam-4.png";
import shazam5 from "@/assets/shazam-5.png";
import tavilyScreenshot from "@/assets/tavily-screenshot.png";
import tavily1 from "@/assets/tavily-1.png";
import tavily2 from "@/assets/tavily-2.png";
import tavily3 from "@/assets/tavily-3.png";
import tavily4 from "@/assets/tavily-4.png";
import tavily5 from "@/assets/tavily-5.png";
import jazzBeatTracking from "@/assets/jazz-beat-tracking.png";
import jazzBeatTrackingBands from "@/assets/jazz-beat-tracking-bands.png";
import jazzBeatTrackingDistributions from "@/assets/jazz-beat-tracking-distributions.png";
import jazzBeatTrackingDecades from "@/assets/jazz-beat-tracking-decades.png";
import jazzBeatTrackingSplitComparison from "@/assets/jazz-beat-tracking-split-comparison.png";
import audioCaptioningPipeline from "@/assets/audio-captioning-pipeline.png";
import audioCaptioningLearnedResampling from "@/assets/audio-captioning-learned-resampling.png";
import audioCaptioningReranking from "@/assets/audio-captioning-reranking.png";
import contextManagementTavily from "@/assets/context-management-tavily.png";
import contextManagementStrategies from "@/assets/context-management-strategies.png";
import contextManagementCompaction from "@/assets/context-management-compaction.png";
import contextManagementWindow from "@/assets/context-management-window.png";


const BASE_URL = import.meta.env.BASE_URL;

const projects = [
  {
    title: "Twist!",
    description: "Built and published a multiplayer party game that transforms players’ camera rolls into AI-generated challenges, featuring real-time image uploads, transformation pipelines, voting, and a responsive UI.",
    tags: ["Expo", "Express", "Gemini 3.0 API", "Node.js", "React.js", "Redis", "Socket.io"],
    images: [twistImg1, twistImg2, twistImg3, twistImg4, twistImg5, twistImg6, twistImg7, twistImg8, twistImg9],
    link: "https://twistpartygame.com/",
  },
  {
    title: "Ableton Live MCP Server",
    description: "A robust MCP server that lets AI assistants like Claude and Cursor control Ableton Live using natural language. It supports deep session, track, clip, note, device, browser, automation, and voice-generation workflows for fast, creative music production.",
    tags: ["Python 3.10+", "Ableton Live (DAW)", "MCP", "Claude/Codex/Cursor"],
    images: [mcpimage],
    github: "https://github.com/uisato/ableton-mcp-extended",
    videoLink: "https://www.youtube.com/watch?v=4LhE8UJwPDw",
    videoLinkLabel: "Watch demo",
    paperLink: `${BASE_URL}mcp_paper.pdf`,
    paperLinkLabel: "Read paper",
  },
  {
    title: "Automatic Audio Captioning",
    description: "A multi-encoder system that generates natural-language descriptions from raw audio. PyTorch Lightning pipeline combines 3 encoders: BEATs, ConvNeXt, AST, with configurable fusions, a Conformer post-encoder, and BART decoding. Re-ranking stage samples multiple candidate captions using Nucleus Sampling, ranks them using CLAP-based audio-text similarity, and refines the strongest outputs with GPT. Evaluated with FENSE and standard DCASE metrics. Achieves comparable performance to SOTA with 94% fewer parameters.",
    tags: ["Python", "PyTorch Lightning", "BEATs", "AST", "ConvNeXt", "BART", "Audio Captioning", "Multimodal ML"],
    images: [audioCaptioningPipeline, audioCaptioningLearnedResampling, audioCaptioningReranking],
    github: "https://github.com/RobertTylman/Automatic-Audio-Captioning-ML-2026",
    paperLink: `${BASE_URL}AAC%20Paper.pdf`,
    paperLinkLabel: "Read paper",
    imageFit: "cover" as const,
  },
  {
    title: "Context Management in RL Post-Training",
    description: "A Tavily article on how agents manage a finite context window, and why it matters more during RL post-training. Covers truncation, sliding windows, summarization, relevance filtering, external memory, and context folding. Also discusses the Agent-R1 and Nemotron 3 Ultra results, and how targeted search keeps noise out of context.",
    tags: ["Reinforcement Learning", "Post-Training", "LLM Agents", "Context Engineering", "Tavily API"],
    images: [contextManagementTavily, contextManagementStrategies, contextManagementCompaction, contextManagementWindow],
    webstoreLink: "https://www.tavily.com/blog/understanding-the-role-of-context-management-in-rl-post-training",
    webstoreLinkLabel: "Read article",
  },
  {
    title: "RAG Research Extension",
    description: (
      <>
        A lightweight Chrome extension designed for automated research and article fact-checking. It utilizes Tavily's <i>/extract</i> and <i>/research</i> APIs to enable seamless claim verification and site analysis, complete with inline source annotations. Also includes a thorough evaluation of other research APIs using Ragas.
      </>
    ),
    tags: ["React", "TypeScript", "Tavily API", "Chrome Extensions Architecture", "Ragas"],
    images: [tavily1, tavily5, tavily4, tavilyScreenshot, tavily3, tavily2],
    github: "https://github.com/RobertTylman/Tavily-Research-Extension",
    webstoreLink: "https://chromewebstore.google.com/detail/research-assistant/hjadgacmfondhchpdfhgdpfjiapdfege",
    webstoreLinkLabel: "View on Chrome Web Store",
    imageFit: "cover" as const,
  },
  {
    title: "Jazz Beattracking Evaluation and Finetuning",
    description: "Benchmarked beat and downbeat tracking models on the Jazz Trio Database, then built a Beat This!-compatible training pipeline to fine-tune and re-evaluate trackers on jazz performances with swing feel, rubato, brushed drums, and tempo modulation.",
    tags: ["Python", "PyTorch Lightning", "MIR", "Beat Tracking", "Jazz Trio Database", "Fine-tuning"],
    images: [jazzBeatTracking, jazzBeatTrackingSplitComparison, jazzBeatTrackingBands, jazzBeatTrackingDistributions, jazzBeatTrackingDecades],
    github: "https://github.com/RobertTylman/MIR-Jazz-Beat-Tracking",
    paperLink: `${BASE_URL}Learning%20the%20Groove_%20Fine-Tuning%20Beat%20Tracking%20on%20the%20Jazz%20Trio%20Dataset.pdf`,
    paperLinkLabel: "Read paper",
    imageFit: "cover" as const,
  },
  {
    title: "TillySynth",
    description: "An open-source, polyphonic, subtractive synth plugin inspired by the Roland Juno-60, built in JUCE with a CPU-temperature-driven analogue drift engine, dual oscillators, vintage chorus, expressive modulation, and 200+ custom presets.",
    tags: ["C++17", "CMake", "DSP", "JUCE 8", "Plugin Development", "Synth Design"],
    images: [tillysynth1, tillysynth2, tillysynth3, tillysynth4, tillysynth5],
    github: "https://github.com/RobertTylman/TillySynth",
    webstoreLink: `${BASE_URL}tillysynth-chorus/index.html`,
    webstoreLinkLabel: "Read chorus article",
    imageFit: "cover" as const,
    titleClassName: "font-microgramma text-[1.35rem] tracking-[0.06em]",
    titleSuffix: "(working title)",
  },
  {
    title: "TuneBoy",
    description: "A generative music sequencer and synthesizer designed for the MEAP board (ESP32). It combines procedural melody generation, smart chord progressions, and a rhythmic drum sequencer to create evolving 4-voice polyphonic music in real-time.",
    tags: ["Arduino", "C++", "ESP32", "Digital Signal Processing", "Embedded Systems"],
    images: [tuneboyAvif],
    imageFit: "cover" as const,
    github: "https://github.com/RobertTylman/TuneBoy",
  },
  {
    title: "Shazam Remake",
    description: "A recreation of the Shazam music recognition algorithm. Features acoustic fingerprinting, constellation peak extraction, and time-coherence scoring for robust audio identification across millions of hashes.",
    tags: ["Python", "FastAPI", "SQLite", "DSP", "Hashing", "Web Audio API"],
    images: [shazam1, shazam2, shazam3, shazam4, shazam5],
    github: "https://github.com/RobertTylman/Shazam-Remake",
    imageFit: "cover" as const,
  },
  {
    title: "Chrome Recorder",
    description: "A clean, lightweight Chrome extension that records and saves your browser's audio in real time. It lets users capture any sound from the browser for quick sampling, with an intuitive UI and multiple export options for seamless integration into creative or production workflows. Over 500+ active users.",
    tags: ["Chrome Extensions Architecture", "lame.js", "React", "TypeScript", "Web Audio API"],
    images: [crImg0, crImg1, crImg2, crImg3, crImg4, crImg5],
    github: "https://github.com/RobertTylman/Chrome-Record",
    imageFit: "cover" as const,
    webstoreLink: "https://chromewebstore.google.com/detail/chrome-recorder/bfmjmjjaiefmjalpplfjeiiicddojdpf",
    webstoreLinkLabel: "View on Chrome Web Store",
  },
  {
    title: "CampSorter",
    description: "Developed a full-stack logistical optimization tool to automate scheduling, assignments, and operations for large-scale summer programming. Improved administrative efficiency and reduced manual processing.",
    tags: ["HTML5 & CSS3", "JavaScript", "SQL"],
    images: [campSorterDemo2, campSorterDemo, campSorterDemo3],
    github: "https://github.com/RobertTylman/CamperSort",
    webstoreLink: "https://roberttylman.github.io/CamperSort/",
    webstoreLinkLabel: "Visit live site",
  },
  {
    title: "University Dashboards",
    description: "Created multiple Chrome Extensions using HTML, CSS, and JavaScript to streamline access to different university links and resources. With over 100 active users, it significantly enhances productivity for students.",
    tags: ["Chrome Extensions Architecture", "HTML5 & CSS3", "JavaScript"],
    images: [uniDash1, uniDash2, uniDash3],
    github: "https://github.com/RobertTylman/NYUDashboard",
    webstoreLink: "https://chromewebstore.google.com/detail/vanderbilt-dashboard/bbbjeogjpjcflkbnjkpfjgcibcccjjpd",
    webstoreLinkLabel: "View on Chrome Web Store",
  },
];

const GAP = 24;

const ProjectsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(518);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const lastNavTime = useRef<number>(0);

  useEffect(() => {
    const handleResize = () => {
      // 518px max width, but constrained to viewport on smaller screens (minus some padding)
      const maxMobileWidth = window.innerWidth - 32;
      setCardWidth(Math.min(518, maxMobileWidth));
    };

    handleResize(); // Initial measurement
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextProject = () => {
    const now = Date.now();
    if (now - lastNavTime.current < 500) return;
    lastNavTime.current = now;
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    const now = Date.now();
    if (now - lastNavTime.current < 500) return;
    lastNavTime.current = now;
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToProject = (index: number) => {
    const now = Date.now();
    if (now - lastNavTime.current < 500) return;
    lastNavTime.current = now;
    setCurrentIndex(index);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextProject();
    else if (distance < -50) prevProject();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Calculate translateX to center current card
  const getTranslateX = () => {
    return -(currentIndex * (cardWidth + GAP));
  };

  return (
    <section
      id="projects"
      className="py-12 px-6 bg-secondary/30 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-2xl md:text-3xl leading-relaxed font-bold">
            Projects
          </h2>
        </div>
      </div>

      <style>{`
        @keyframes scalePulse {
          0%, 100% { transform: translateY(-50%) scale(1); }
          50% { transform: translateY(-50%) scale(1.15); }
        }
        @keyframes scalePulseInline {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .animate-scale-pulse {
          animation: scalePulse 2s ease-in-out infinite;
        }
        .animate-scale-pulse-inline {
          animation: scalePulseInline 2s ease-in-out infinite;
        }
      `}</style>

      {/* Carousel Container */}
      <div className="relative max-w-6xl mx-auto">
        {/* Navigation Arrows - Hidden on mobile, visible on md+ */}
        <button
          onClick={prevProject}
          className="hidden md:flex absolute left-0 md:-left-12 top-1/2 z-20 w-12 h-12 items-center justify-center bg-background/80 rounded-full text-muted-foreground hover:text-foreground transition-all border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-scale-pulse"
          aria-label="Previous project"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <button
          onClick={nextProject}
          className="hidden md:flex absolute right-0 md:-right-12 top-1/2 z-20 w-12 h-12 items-center justify-center bg-background/80 rounded-full text-muted-foreground hover:text-foreground transition-all border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-scale-pulse"
          aria-label="Next project"
        >
          <ChevronRight className="w-7 h-7" />
        </button>

        {/* Carousel Track */}
        <div
          className="overflow-hidden px-4"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(calc(50% - ${cardWidth / 2}px + ${getTranslateX()}px))`,
            }}
          >
            {projects.map((project, index) => {
              const isActive = index === currentIndex;

              return (
                <div
                  key={project.title}
                  className={`flex-shrink-0 transition-all duration-500 cursor-pointer will-change-transform ${isActive
                    ? "opacity-100 scale-100"
                    : "opacity-50 scale-95"
                    }`}
                  onClick={() => goToProject(index)}
                  style={{ width: `${cardWidth}px`, transform: "translateZ(0)", backfaceVisibility: "hidden" }}
                >
                  <ProjectCard {...project} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation with Dots - Arrows inline on mobile */}
        <div className="flex justify-center items-center gap-4 mt-8">
          {/* Left Arrow - Only on mobile */}
          <button
            onClick={prevProject}
            className="md:hidden w-10 h-10 flex items-center justify-center bg-background/80 rounded-full text-muted-foreground hover:text-foreground transition-colors animate-scale-pulse-inline"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-3">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToProject(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 border ${index === currentIndex
                  ? "bg-white border-white scale-110"
                  : "bg-transparent border-white/50 hover:border-white hover:bg-white/20"
                  }`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>

          {/* Right Arrow - Only on mobile */}
          <button
            onClick={nextProject}
            className="md:hidden w-10 h-10 flex items-center justify-center bg-background/80 rounded-full text-muted-foreground hover:text-foreground transition-colors animate-scale-pulse-inline"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section >
  );
};

export default ProjectsSection;
