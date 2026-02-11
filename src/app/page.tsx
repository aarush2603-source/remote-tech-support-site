"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Shield,
  Wifi,
  HardDriveDownload,
  MonitorSmartphone,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      {/* Hero */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.4 }}
        className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center"
      >
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            US‑Grade Remote Tech Support
          </span>
          <div className="space-y-4">
            <h1 className="text-balance text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
              US‑based experts to fix your tech,{" "}
              <span className="text-primary">anytime, anywhere.</span>
            </h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-slate-600 sm:text-base">
              Slow computer? Printer won&apos;t cooperate? Wi‑Fi dropping?
              Connect with a background‑checked US technician in minutes and
              get back to what matters.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="/booking">Book a Technician</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <a href="#pricing">View Pricing</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 sm:text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Secure, read‑only remote access</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-primary" />
              <span>Same‑day appointments, including evenings</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="shadow-lg shadow-slate-900/5">
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center justify-between text-base font-semibold text-slate-900">
                Live session preview
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  Typically resolved in under 45 min
                </span>
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                A US technician connects securely to your device while you
                watch every step.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border bg-slate-950/95 px-4 py-3 text-xs text-slate-100">
                <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>REMOTE SESSION · ENCRYPTED</span>
                  <span>Session ID: RF-42718</span>
                </div>
                <div className="space-y-1 font-mono text-[11px] leading-relaxed">
                  <p>
                    ▸ Running diagnostics on background apps{" "}
                    <span className="text-emerald-400">✓</span>
                  </p>
                  <p>
                    ▸ Removing outdated startup programs{" "}
                    <span className="text-emerald-400">✓</span>
                  </p>
                  <p className="text-slate-300">
                    ▸ Installing latest security updates…
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="rounded-lg border bg-card px-3 py-2">
                  <p className="text-[11px] font-medium text-slate-500">
                    Devices we support
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Windows · macOS · printers · routers
                  </p>
                </div>
                <div className="rounded-lg border bg-card px-3 py-2">
                  <p className="text-[11px] font-medium text-slate-500">
                    Typical rating
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    4.9/5 from 1,200+ sessions
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* Trust signals */}
      <motion.section
        id="trust"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeInUp}
        transition={{ duration: 0.35 }}
        className="grid gap-4 rounded-2xl border bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur sm:grid-cols-3 sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-slate-900 sm:text-sm">
              Secure payments via Stripe
            </p>
            <p className="text-xs text-slate-500">
              All transactions are processed using industry‑standard encryption.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Shield className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-slate-900 sm:text-sm">
              No‑Fix, No‑Fee Guarantee
            </p>
            <p className="text-xs text-slate-500">
              If we can&apos;t solve the issue you contacted us about, you
              don&apos;t pay.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-slate-900 sm:text-sm">
              100% Money‑Back Guarantee
            </p>
            <p className="text-xs text-slate-500">
              If you&apos;re not satisfied within 7 days, we&apos;ll refund
              your session.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Services */}
      <motion.section
        id="services"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.35 }}
        className="space-y-6"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Services we offer
            </h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              Friendly, patient technicians who explain what they&apos;re doing
              in plain English—no jargon, no scare tactics.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Card className="h-full border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold text-slate-900">
                  PC &amp; Mac Optimization
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Speed up slow computers
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                We remove unnecessary apps, adjust startup settings, and apply
                performance best practices so your device feels like new again.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                <li>Startup and background process cleanup</li>
                <li>Disk space review and cleanup recommendations</li>
                <li>System updates and driver checks</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold text-slate-900">
                  Virus &amp; Malware Removal
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Clean, secure devices
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                We carefully scan for unwanted software, remove threats, and
                help you set up ongoing protection without slowing your
                computer.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                <li>Full system scan and threat removal</li>
                <li>Safe browsing and email best practices</li>
                <li>Guided setup of trusted security tools</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Wifi className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold text-slate-900">
                  Printer &amp; Wi‑Fi Setup
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Reliable connections at home or office
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                We configure printers, routers, and Wi‑Fi networks so your
                devices stay connected and ready when you are.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                <li>Printer install and network connection</li>
                <li>Wi‑Fi optimization and naming best practices</li>
                <li>Guest and small business network help</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <HardDriveDownload className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold text-slate-900">
                  Data Recovery &amp; Backup
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Protect what matters most
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                We help recover accidentally deleted files when possible and set
                up a simple, reliable backup plan for your photos and
                documents.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                <li>Cloud and external drive backup guidance</li>
                <li>File organization best practices</li>
                <li>Clear explanation of recovery options</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section
        id="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.35 }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
            How it works
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            A simple, three‑step process designed to respect your time and keep
            you in control of your devices.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Book a time",
              description:
                "Choose a time that works for you, share a few details about your issue, and we&apos;ll match you with the right technician.",
            },
            {
              step: "2",
              title: "Secure remote connection",
              description:
                "We send you a secure, one‑time link to start a read‑only remote session. You can see everything we do and end the session anytime.",
            },
            {
              step: "3",
              title: "Problem solved",
              description:
                "We fix the issue, walk you through what we changed, and share clear next steps to keep things running smoothly.",
            },
          ].map((item, index) => (
            <Card
              key={item.step}
              className="relative border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5"
            >
              <CardContent className="space-y-3 pt-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {item.step}
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                </div>
                <p className="text-xs text-slate-600">{item.description}</p>
                {index === 0 && (
                  <Button
                    asChild
                    size="sm"
                    className="mt-1 text-xs font-medium"
                  >
                    <a href="/booking">Schedule now</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.section>

      {/* Pricing */}
      <motion.section
        id="pricing"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.35 }}
        className="space-y-6"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              No surprise fees. You&apos;ll always see the final price before
              you confirm payment. Prices below are typical for most home and
              small business sessions.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            All plans backed by our No‑Fix, No‑Fee and 100% Money‑Back
            Guarantee.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Card className="flex flex-col border-primary/20 bg-white/90 shadow-md shadow-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base font-semibold text-slate-900">
                One‑Time Fix
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  Most popular
                </span>
              </CardTitle>
              <CardDescription className="text-xs text-slate-600">
                Ideal for one specific issue like a slow computer, printer
                problems, or a new‑device setup.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-5 pb-6">
              <div className="space-y-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-semibold text-slate-900">
                    $119
                  </span>
                  <span className="text-xs text-slate-500">per incident</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-500" />
                    <span>Up to 90 minutes with a US‑based technician</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-500" />
                    <span>Follow‑up recap with clear next steps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-500" />
                    <span>No‑Fix, No‑Fee and 7‑day satisfaction guarantee</span>
                  </li>
                </ul>
              </div>
              <Button asChild size="lg" className="w-full">
                <a href="/booking">Book a one‑time fix</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col border-slate-200 bg-slate-900 text-slate-50 shadow-lg shadow-slate-900/40">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base font-semibold">
                Annual Membership
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  Best for households &amp; teams
                </span>
              </CardTitle>
              <CardDescription className="text-xs text-slate-300">
                Ongoing peace of mind for families and small offices that rely
                on their devices every day.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-5 pb-6">
              <div className="space-y-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-semibold">$349</span>
                  <span className="text-xs text-slate-300">
                    per year · up to 5 devices
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-400" />
                    <span>Priority scheduling and evening availability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-400" />
                    <span>Unlimited remote sessions for covered devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 text-emerald-400" />
                    <span>
                      Proactive check‑ins and annual optimization reviews
                    </span>
                  </li>
                </ul>
              </div>
              <Button
                asChild
                size="lg"
                className="w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              >
                <a href="/payment">Start membership</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* About */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.35 }}
        className="space-y-5 rounded-2xl border bg-white/80 p-5 shadow-sm shadow-slate-900/5"
      >
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
            Why RemoteFix IT?
          </h2>
          <p className="max-w-3xl text-sm text-slate-600">
            We built RemoteFix IT for people who are tired of confusing call
            centers and one‑size‑fits‑all support. Our technicians are
            background‑checked, US‑based professionals who take the time to
            understand your setup and your comfort level with technology.
          </p>
        </div>
        <div className="grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Built for trust
            </p>
            <p className="text-xs text-slate-600">
              Clear pricing, written recaps after each session, and no
              high‑pressure upsells—ever.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              US consumers &amp; small business
            </p>
            <p className="text-xs text-slate-600">
              We support home offices, families, and teams that rely on their
              devices but don&apos;t need a full‑time IT department.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Respect for your time
            </p>
            <p className="text-xs text-slate-600">
              Sessions are scheduled in clear windows and we start on time, so
              you can plan the rest of your day with confidence.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

