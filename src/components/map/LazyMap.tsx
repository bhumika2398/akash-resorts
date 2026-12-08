"use client";

import dynamic from "next/dynamic";

const ResortMap = dynamic(() => import("./ResortMap"), {
  loading: () => <div className="map glass" />,
});

export default function LazyMap() {
  return <ResortMap />;
}
