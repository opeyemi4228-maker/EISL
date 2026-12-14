"use client";

import Link from "next/link";
import * as React from "react";
import {
  Activity,
  ArrowRight,
  Briefcase,
  GalleryVerticalEnd,
  Lightbulb,
  MapPin,
} from "lucide-react";
import DottedMap from "dotted-map";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export default function InstituteAtWork() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
            The Institute at Work
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl">
            A living ecosystem, active on every continent.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2">
          {/* 1. MAP - Top Left */}
          <div className="bg-muted relative overflow-hidden rounded-none border border-gray-200 p-4 dark:border-gray-800">
            <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              Global Network
            </div>
            <h3 className="text-xl font-normal text-gray-900 dark:text-white">
              Convening leaders across regions.{" "}
              <span className="text-gray-500 dark:text-gray-400">
                Summits, fellowships, and partnerships worldwide.
              </span>
            </h3>

            <div className="relative mt-4">
              <div className="absolute top-16 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-md bg-white px-3 py-1 text-xs font-medium text-black shadow dark:bg-black dark:text-white">
                🌍 Next summit — Lagos, Nigeria
              </div>
              <Map />
            </div>
          </div>

          {/* 2. LIVE FROM THE ECOSYSTEM - Top Right */}
          <div className="bg-card flex flex-col justify-between gap-4 rounded-none border border-gray-200 p-6 dark:border-gray-800">
            <div>
              <span className="flex items-center gap-2 text-sm text-gray-500">
                <GalleryVerticalEnd className="h-4 w-4" /> Live from the ecosystem
              </span>
              <h3 className="text-xl font-normal text-gray-900 dark:text-white">
                One community, always in motion{" "}
                <span className="text-gray-500 dark:text-gray-400">
                  — research published, cohorts convened, partnerships formed.
                </span>
              </h3>
            </div>
            <div className="flex w-full items-center justify-center">
              <EcosystemFeed />
            </div>
          </div>

          {/* 3. CHART - Bottom Left */}
          <div className="bg-muted space-y-4 rounded-none border border-gray-200 p-6 dark:border-gray-800">
            <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
              <Activity className="h-4 w-4" />
              Ecosystem Growth
            </div>
            <h3 className="text-xl font-normal text-gray-900 dark:text-white">
              A community compounding year on year.{" "}
              <span className="text-gray-500 dark:text-gray-400">
                Fellows and summit delegates across the network.
              </span>
            </h3>
            <GrowthChart />
          </div>

          {/* 4. FEATURE CARDS - Bottom Right */}
          <div className="bg-card grid rounded-none sm:grid-cols-2">
            <FeatureCard
              icon={<Lightbulb className="h-4 w-4" />}
              href="/innovation-lab"
              title="Innovation Lab"
              subtitle="Theory into practice."
              description="Simulations, leadership tools, and institutional design."
            />
            <FeatureCard
              icon={<Briefcase className="h-4 w-4" />}
              href="/academics#executive-education"
              title="Executive Education"
              subtitle="For serving leaders."
              description="Foresight and judgment for executives and institutions."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------- Feature Card Component -------------------
function FeatureCard({
  icon,
  href,
  title,
  subtitle,
  description,
}: {
  icon: React.ReactNode;
  href: string;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="bg-background relative flex flex-col gap-3 border border-gray-200 p-4 transition dark:border-gray-800"
    >
      <div className="flex items-center gap-4">
        <div>
          <span className="mb-4 flex items-center gap-2 text-sm text-gray-500">
            {icon}
            {title}
          </span>
          <h3 className="text-lg font-normal text-gray-900 dark:text-white">
            {subtitle}{" "}
            <span className="text-gray-500 dark:text-gray-400">
              {description}
            </span>
          </h3>
        </div>
      </div>

      {/* Card pinned to bottom right */}
      <Card className="absolute right-0 bottom-0 h-20 w-24 overflow-hidden rounded-tl-xl rounded-tr-none rounded-br-none rounded-bl-none border-8 border-r-0 border-b-0 sm:h-28 sm:w-32 md:h-32 md:w-40"></Card>

      {/* Arrow icon on top of Card */}
      <div className="bg-background absolute right-2 bottom-2 z-10 flex items-center gap-2 rounded-full border border-gray-200 p-3 transition hover:-rotate-45 dark:border-gray-800">
        <ArrowRight className="text-primary h-4 w-4" />
      </div>
    </Link>
  );
}

// ----------------- Map -------------------
const map = new DottedMap({ height: 55, grid: "diagonal" });
const points = map.getPoints();

const Map = () => (
  <svg
    viewBox="0 0 120 60"
    className="text-primary/70 h-auto w-full dark:text-white/30"
  >
    {points.map((point, i) => (
      <circle key={i} cx={point.x} cy={point.y} r={0.15} fill="currentColor" />
    ))}
  </svg>
);

// ----------------- Chart -------------------
const chartData = [
  { year: "2021", fellows: 56, delegates: 224 },
  { year: "2022", fellows: 90, delegates: 300 },
  { year: "2023", fellows: 126, delegates: 252 },
  { year: "2024", fellows: 205, delegates: 410 },
  { year: "2025", fellows: 200, delegates: 526 },
  { year: "2026", fellows: 400, delegates: 800 },
];

const chartConfig = {
  fellows: {
    label: "Programme Fellows",
    color: "#2563eb",
  },
  delegates: {
    label: "Summit Delegates",
    color: "#60a5fa",
  },
} satisfies ChartConfig;

function GrowthChart() {
  return (
    <ChartContainer className="aspect-auto h-60" config={chartConfig}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="fillFellows" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-fellows)" stopOpacity={0.8} />
            <stop offset="55%" stopColor="var(--color-fellows)" stopOpacity={0.1} />
          </linearGradient>
          <linearGradient id="fillDelegates" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-delegates)" stopOpacity={0.8} />
            <stop offset="55%" stopColor="var(--color-delegates)" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <XAxis hide />
        <YAxis hide />
        <CartesianGrid vertical={false} horizontal={false} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent className="dark:bg-muted" />}
        />
        <Area
          strokeWidth={2}
          dataKey="delegates"
          type="monotone"
          fill="url(#fillDelegates)"
          stroke="var(--color-delegates)"
        />
        <Area
          strokeWidth={2}
          dataKey="fellows"
          type="monotone"
          fill="url(#fillFellows)"
          stroke="var(--color-fellows)"
        />
      </AreaChart>
    </ChartContainer>
  );
}

// ----------------- Ecosystem feed -------------------
interface Message {
  title: string;
  time: string;
  content: string;
  color: string;
}

const messages: Message[] = [
  {
    title: "Think Tank",
    time: "1m ago",
    content: "New policy brief: Governing amid complexity.",
    color: "from-pink-400 to-indigo-500",
  },
  {
    title: "ASLS 2026",
    time: "3m ago",
    content: "Delegate registration for Lagos is now open.",
    color: "from-orange-500 to-pink-500",
  },
  {
    title: "Academy",
    time: "6m ago",
    content: "Executive cohort XII completed the foresight module.",
    color: "from-yellow-400 to-red-400",
  },
  {
    title: "Global Commons",
    time: "10m ago",
    content: "Three new partner universities joined the network.",
    color: "from-sky-400 to-blue-700",
  },
  {
    title: "Innovation Lab",
    time: "12m ago",
    content: "Leadership simulation v2 released to fellows.",
    color: "from-orange-300 to-fuchsia-500",
  },
  {
    title: "Journals",
    time: "15m ago",
    content: "Strategic Leadership Review — new issue published.",
    color: "from-green-400 to-blue-500",
  },
];

const EcosystemFeed = () => {
  return (
    <div className="relative h-70 w-full max-w-sm overflow-hidden bg-white p-2 font-sans dark:bg-gray-900">
      {/* Fade shadow overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-12 bg-linear-to-t from-white to-transparent dark:from-gray-900"></div>

      <div className="relative z-0 space-y-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className="animate-scaleUp flex transform cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3 transition duration-300 ease-in-out dark:border-gray-700"
            style={{
              animationDelay: `${i * 300}ms`,
              animationFillMode: "forwards",
              opacity: 0,
            }}
          >
            <div
              className={`h-8 min-h-8 w-8 min-w-8 rounded-lg bg-linear-to-br ${msg.color}`}
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-800 dark:text-white">
                {msg.title}
                <span className="text-xs text-gray-500 before:mr-1 before:content-['•']">
                  {msg.time}
                </span>
              </div>
              <p className="mt-0.5 line-clamp-1 text-xs text-gray-600 dark:text-gray-300">
                {msg.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
