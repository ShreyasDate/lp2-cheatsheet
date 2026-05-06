"use client";

import { useEffect, useRef, useState } from "react";

import assignments, { type Assignment } from "@/data/assignments";

type HomeClientProps = {
  terminalBaseUrl: string;
};

type ToastState = {
  message: string;
  tone: "success" | "error";
} | null;

const sectionOrder: Array<Assignment["subject"]> = ["IS", "AI"];
const sectionLabels: Record<Assignment["subject"], string> = {
  IS: "Information Security",
  AI: "Artificial Intelligence",
};

async function copyWithFallback(
  text: string,
  fallbackElement: HTMLElement | null,
) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (copied) {
        return true;
      }
    } catch {
      // Fall through to text selection.
    }
  }

  if (fallbackElement) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(fallbackElement);
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  return false;
}

export default function HomeClient({ terminalBaseUrl }: HomeClientProps) {
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const preRef = useRef<HTMLPreElement | null>(null);

  useEffect(() => {
    if (copiedId === null) {
      return;
    }

    const timeout = window.setTimeout(() => setCopiedId(null), 1400);
    return () => window.clearTimeout(timeout);
  }, [copiedId]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function handleCopy(assignment: Assignment, closeAfterCopy = false) {
    const copied = await copyWithFallback(
      assignment.code,
      activeAssignment?.id === assignment.id ? preRef.current : null,
    );

    if (copied) {
      setCopiedId(assignment.id);
      setToast({ message: `${assignment.name} copied to clipboard`, tone: "success" });
      if (closeAfterCopy) {
        setActiveAssignment(null);
      }
      return;
    }

    setToast({
      message: "Clipboard access failed. Code selected for Ctrl+C.",
      tone: "error",
    });
  }

  return (
    <>
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-12 px-5 py-10 sm:px-8 lg:px-12">
        <section className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-[#58a6ff]">
            LP2 Cheat Sheet
          </p>
          <h1 className="text-4xl leading-tight text-white sm:text-5xl">
            Copy-ready practical assignments for terminal and browser use.
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#8b949e]">
            Click any card to copy the full assignment instantly. Use the small code
            button on each card to inspect the full snippet before copying.
          </p>
        </section>

        {sectionOrder.map((subject) => {
          const subjectAssignments = assignments.filter(
            (assignment) => assignment.subject === subject,
          );

          return (
            <section key={subject} className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl text-white">{sectionLabels[subject]}</h2>
                <span className="rounded-full border border-[#30363d] px-3 py-1 text-xs text-[#8b949e]">
                  {subjectAssignments.length} assignments
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {subjectAssignments.map((assignment) => {
                  const isCopied = copiedId === assignment.id;

                  return (
                    <article
                      key={assignment.id}
                      className={`group rounded-2xl border bg-[#161b22] p-5 transition-all ${
                        isCopied
                          ? "border-[#3fb950] shadow-[0_0_0_1px_rgba(63,185,80,0.35)]"
                          : "border-[#30363d] hover:border-[#58a6ff]"
                      }`}
                    >
                      <div
                        className="flex h-full cursor-pointer flex-col gap-4"
                        onClick={() => void handleCopy(assignment)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            void handleCopy(assignment);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`Copy ${assignment.name}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-[#8b949e]">
                              Assignment {assignment.id}
                            </p>
                            <h3 className="mt-2 text-lg leading-7 text-white">
                              {assignment.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            className="rounded-lg border border-[#30363d] px-2 py-1 text-sm text-[#58a6ff] transition hover:border-[#58a6ff] hover:bg-[#1f6feb1a]"
                            onClick={(event) => {
                              event.stopPropagation();
                              setActiveAssignment(assignment);
                            }}
                            aria-label={`View ${assignment.name}`}
                          >
                            {"</>"}
                          </button>
                        </div>

                        <pre className="line-clamp-6 overflow-hidden whitespace-pre-wrap break-words rounded-xl border border-[#21262d] bg-[#0d1117] p-4 text-xs leading-6 text-[#c9d1d9]">
                          {assignment.code}
                        </pre>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

        <section className="rounded-2xl border border-[#30363d] bg-[#161b22] p-6">
          <h2 className="text-2xl text-white">Terminal Access</h2>
          <p className="mt-3 text-sm leading-7 text-[#8b949e]">
            Plain-text endpoints for quick use with <code>curl</code>.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-[#21262d] bg-[#0d1117] p-4 text-sm leading-7 text-[#c9d1d9]">
{`curl ${terminalBaseUrl}/api/list
curl ${terminalBaseUrl}/api/1`}
          </pre>
        </section>
      </main>

      {activeAssignment ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 px-4 py-6">
          <div className="flex max-h-full w-full max-w-4xl flex-col rounded-2xl border border-[#30363d] bg-[#161b22] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#21262d] px-6 py-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8b949e]">
                  Assignment {activeAssignment.id}
                </p>
                <h2 className="mt-2 text-2xl text-white">{activeAssignment.name}</h2>
              </div>
              <button
                type="button"
                className="rounded-lg border border-[#30363d] px-3 py-2 text-sm text-[#8b949e] transition hover:border-[#58a6ff] hover:text-white"
                onClick={() => setActiveAssignment(null)}
              >
                Close
              </button>
            </div>

            <pre
              ref={preRef}
              className="m-6 min-h-[18rem] overflow-auto rounded-xl border border-[#21262d] bg-[#0d1117] p-5 text-sm leading-7 text-[#c9d1d9]"
            >
              {activeAssignment.code}
            </pre>

            <div className="flex justify-end gap-3 border-t border-[#21262d] px-6 py-5">
              <button
                type="button"
                className="rounded-lg border border-[#30363d] px-4 py-2 text-sm text-[#8b949e] transition hover:border-[#58a6ff] hover:text-white"
                onClick={() => setActiveAssignment(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="rounded-lg bg-[#238636] px-4 py-2 text-sm text-white transition hover:bg-[#2ea043]"
                onClick={() => void handleCopy(activeAssignment, true)}
              >
                Copy & Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-3 text-sm shadow-lg ${
            toast.tone === "success"
              ? "border-[#238636] bg-[#12261a] text-[#aff5b4]"
              : "border-[#da3633] bg-[#2d1517] text-[#ffb3ba]"
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </>
  );
}
