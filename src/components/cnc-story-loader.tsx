"use client";

import dynamic from "next/dynamic";

const CncStory = dynamic(() => import("@/components/cnc-story").then((mod) => mod.CncStory), { ssr: false, loading: () => <div className="cnc-fallback" aria-hidden="true"><span>chi tiết PROTECH / 01</span></div> });
export function CncStoryLoader() { return <CncStory />; }
