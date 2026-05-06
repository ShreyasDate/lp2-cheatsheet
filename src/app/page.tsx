import assignments from "@/data/assignments";

import HomeClient from "./home-client";

function getTerminalBaseUrl() {
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

  if (!vercelUrl) {
    return "https://yoursite.vercel.app";
  }

  return vercelUrl.startsWith("http") ? vercelUrl : `https://${vercelUrl}`;
}

export default function Home() {
  void assignments;

  return <HomeClient terminalBaseUrl={getTerminalBaseUrl()} />;
}
