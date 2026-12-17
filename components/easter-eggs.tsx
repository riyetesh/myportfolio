"use client";

import { useEffect, useRef, useState } from "react";
import { playCoinSfx, playPipeSfx } from "./arcade-sound";

export const TERMINAL_LINES: { command: string; lines: string[] }[] = [
  { command: "whoami", lines: ["Ritesh Yadav | Software Engineer | M.Sc. Tech ICT (Data Analytics & Automation), University of Turku"] },
  { command: "projects", lines: ["marisafe · hellodoc · attendsure"] },
  { command: "skills", lines: ["Python · Power BI · SQL · TensorFlow · React · Node.js · Linux · AWS · PLC/SCADA OT"] },
  {
    command: "stack",
    lines: [
      "Data & ML: Python · Power BI · SQL · Pandas · scikit-learn · TensorFlow",
      "Full-Stack & Systems: TypeScript · React · Next.js · Node.js · Django · Flask · Linux · AWS",
    ],
  },
  { command: "contact", lines: ["riyetesh@gmail.com · +358 41 589 5146 · Finland"] },
  {
    command: "help",
    lines: [
      "Commands: whoami · projects · skills · stack · contact · warp <project> · cv · coffee · clear",
    ],
  },
];

export function useKonami(onUnlock: () => void) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const sequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let progress = 0;
    const handleKey = (event: KeyboardEvent) => {
      if (done) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === sequence[progress]) {
        progress += 1;
        if (progress === sequence.length) {
          progress = 0;
          setDone(true);
          onUnlock();
        }
      } else {
        progress = key === sequence[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [done, onUnlock]);
  return done;
}

function KonamiDialog({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const output = [
    "ritesh@world-1-1:~$ cheat --unlock",
    "> 1-UP Bonus Unlocked!",
    "> Ritesh Yadav · Full-Stack, Data Analytics & OT Systems",
    "> Finland · Ready to ship.",
  ];
  useEffect(() => {
    if (step >= output.length) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), step === 0 ? 350 : 280);
    return () => window.clearTimeout(timer);
  }, [step, output.length]);

  return (
    <div className="egg-overlay" role="dialog" aria-label="Developer bonus" onClick={onClose}>
      <div className="egg-devmode" onClick={(event) => event.stopPropagation()}>
        {output.slice(0, step).map((line, index) => (
          <p key={line} className={index === 0 ? "egg-prompt" : "egg-out"}>
            {line}
          </p>
        ))}
        <button type="button" className="egg-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export function KonamiOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return <KonamiDialog onClose={onClose} />;
}

export function TerminalOverlay({
  open,
  onClose,
  onEggCommand,
  onWarpProject,
}: {
  open: boolean;
  onClose: () => void;
  onEggCommand?: (command: string) => void;
  onWarpProject?: (projectKey: string) => void;
}) {
  const [history, setHistory] = useState<string[]>([
    "ritesh@world-1-1:~$ help",
    "Commands: whoami · projects · skills · stack · contact · warp <project> · cv · coffee · clear",
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [history]);

  const run = (raw: string) => {
    const trimmed = raw.trim();
    const command = trimmed.toLowerCase();
    const next = [`ritesh@world-1-1:~$ ${trimmed}`];

    if (command === "clear") {
      setHistory([]);
      return;
    }

    if (command === "cv") {
      playCoinSfx();
      next.push("Opening updated CV (PDF) in a new tab...");
      const link = document.createElement("a");
      link.href = "/assets/aistudio/Ritesh_Yadav_CV_ec67eb14.pdf";
      link.target = "_blank";
      link.rel = "noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setHistory((current) => [...current, ...next]);
      return;
    }

    if (command.startsWith("warp ")) {
      const target = command.replace("warp ", "").trim();
      const valid = ["marisafe", "hellodoc", "attendsure"];
      if (valid.includes(target)) {
        playPipeSfx();
        next.push(`Warping to ${target} cartridge...`);
        setHistory((current) => [...current, ...next]);
        onClose();
        onWarpProject?.(target);
        return;
      }
      next.push(`Unknown pipe "${target}". Try: ${valid.join(", ")}`);
      setHistory((current) => [...current, ...next]);
      return;
    }

    const entry = TERMINAL_LINES.find((item) => item.command === command);
    if (entry) {
      next.push(...entry.lines);
    } else if (command === "sudo") {
      next.push("Nice try. This portfolio runs on shipped code, not sudo.");
    } else if (command === "coffee") {
      next.push("Brewing Finnish filter coffee... Ready to ship.");
      onEggCommand?.(command);
    } else if (command) {
      next.push(`command not found: ${command} (try 'help')`);
    }

    setHistory((current) => [...current, ...next]);
  };

  if (!open) return null;
  return (
    <div className="egg-overlay" role="dialog" aria-label="Underground developer terminal" onClick={onClose}>
      <div className="egg-terminal" onClick={(event) => event.stopPropagation()}>
        <div className="egg-terminal-head" aria-hidden="true">
          world-1-1 · underground terminal
        </div>
        <div className="egg-terminal-body" ref={listRef}>
          {history.map((line, index) => (
            <p key={index} className={line.startsWith("ritesh@") ? "egg-prompt" : "egg-out"}>
              {line}
            </p>
          ))}
        </div>
        <form
          className="egg-terminal-form"
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
            setValue("");
          }}
        >
          <span aria-hidden="true">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="type 'help' or 'warp hellodoc'..."
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="egg-close" onClick={onClose}>
            Close
          </button>
        </form>
      </div>
    </div>
  );
}
