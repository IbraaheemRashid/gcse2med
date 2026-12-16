"use client";

import { useEffect, useRef, useState } from "react";
import { countAssessment, countResource } from "@/lib/count";
import { useBooking } from "@/components/site/BookingProvider";
import { createToolEnvironment } from "@/lib/learning-tool-runtime";
import { trackAssessmentComplete, trackAssessmentStart } from "@/lib/track";
import { learningToolStyles } from "./learning-tool-styles";

type ToolModule = { markup: string; styles: string; mount: (...args: ReturnType<typeof createToolEnvironment>["args"]) => void };

export function StudyTool({ id }: { id: string }) {
  const host = useRef<HTMLDivElement>(null);
  const booking = useBooking();
  const openBooking = useRef(booking.open);
  useEffect(() => { openBooking.current = booking.open; }, [booking.open]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    const element=host.current!;
    const root=element.shadowRoot ?? element.attachShadow({mode:"open"});
    let active=true;
    let environment: ReturnType<typeof createToolEnvironment> | undefined;
    const url=`/learning-tools/${id}.js`;
    const onAssessment=(event: Event) => {
      const { stage, subject } = (event as CustomEvent<{ stage: string; subject: string }>).detail;
      if(stage==="start") { countAssessment(stage,subject); trackAssessmentStart(subject); }
      if(stage==="finish") { countAssessment(stage,subject); trackAssessmentComplete(subject); }
    };
    window.addEventListener("g2m:assessment",onAssessment);
    // The results page asks for the site's booking box instead of leaving the page.
    const onBook=(event: Event) => openBooking.current((event as CustomEvent<{ source?: string }>).detail?.source);
    window.addEventListener("g2m:book",onBook);
    // Flashcards and the question generator count as an opened resource.
    if(!id.endsWith("-assessment")) countResource("resource-open",id);
    import(/* webpackIgnore: true */ url).then((tool: ToolModule) => {
      if(!active) return;
      // Only build-generated, same-origin content is mounted; no user HTML.
      root.innerHTML=`<style>${tool.styles}\n${learningToolStyles}</style><div class="tool-document" data-theme="light"><div class="tool-head"></div><div class="tool-body">${tool.markup}</div></div>`;
      environment=createToolEnvironment(root);
      tool.mount(...environment.args);
      setStatus("ready");
    }).catch(() => {
      if(!active) return;
      environment?.dispose();
      setStatus("error");
    });
    return () => { active=false; window.removeEventListener("g2m:assessment",onAssessment); window.removeEventListener("g2m:book",onBook); environment?.dispose(); };
  }, [id]);
  return <div className="study-tool">
    {status==="loading" && <p role="status" className="rounded-card border border-ink-200 bg-white p-8 text-ink-600">Loading your study tools…</p>}
    {status==="error" && <div role="alert" className="rounded-card border border-ink-200 bg-white p-8"><h2 className="text-xl font-bold">The study tool couldn’t load</h2><p className="mt-3">Your saved progress is still in this browser. Refresh the page to try again.</p></div>}
    <div ref={host} className={status==="ready" ? "" : "hidden"}/>
    <noscript>Enable JavaScript to use these interactive study tools.</noscript>
  </div>;
}
