import { Metadata } from "next";
import { Calendar, Clock3, MonitorSmartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Book a Technician | RemoteFix IT",
};

export default function BookingPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          Book a remote support session
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Choose a time that works for you and tell us a bit about what&apos;s
          going on. This page is wired for a future Calendly or scheduling
          integration.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card className="border-slate-200 bg-white/90 shadow-sm shadow-slate-900/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <Calendar className="h-4 w-4 text-primary" />
              Tell us about your session
            </CardTitle>
            <CardDescription className="text-xs text-slate-600">
              In a production setup, this form would hand off to Calendly or
              your preferred scheduling provider.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5 text-xs">
              <label
                htmlFor="name"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Full name
              </label>
              <Input
                id="name"
                placeholder="Jane Doe"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1.5 text-xs">
              <label
                htmlFor="email"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Email for confirmation
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1.5 text-xs">
              <label
                htmlFor="issue"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                What do you need help with?
              </label>
              <textarea
                id="issue"
                rows={3}
                className="block w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-sm outline-none ring-0 transition focus:border-ring focus-visible:ring-1"
                placeholder="For example: My Windows laptop has been very slow for the last week, and my printer stopped showing up on the network."
              />
            </div>
            <Button disabled className="w-full text-xs">
              Booking integration coming soon
            </Button>
            <p className="text-[11px] text-slate-500">
              When connected, you&apos;ll be able to see real‑time availability
              and instantly confirm your appointment via Calendly or a similar
              tool.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-slate-950 text-slate-50 shadow-md shadow-slate-900/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <MonitorSmartphone className="h-4 w-4 text-emerald-400" />
              What to expect next
            </CardTitle>
            <CardDescription className="text-xs text-slate-300">
              A short overview you can keep visible while you&apos;re on the
              call with your technician.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-200">
            <div className="flex items-start gap-2">
              <Clock3 className="mt-[3px] h-4 w-4 text-emerald-400" />
              <p>
                You&apos;ll receive a calendar invite and confirmation email
                with a secure session link before your appointment.
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-4 text-[11px] text-slate-300">
              <li>Sessions typically last 45–90 minutes.</li>
              <li>
                You&apos;ll see everything your technician is doing and can end
                the session anytime.
              </li>
              <li>
                We&apos;ll never access your banking or personal accounts. If
                those are in scope, we&apos;ll ask you to type passwords
                directly.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

