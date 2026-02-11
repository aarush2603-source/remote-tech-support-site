import { Metadata } from "next";
import { CreditCard, Lock, ShieldCheck } from "lucide-react";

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
  title: "Secure Checkout | RemoteFix IT",
};

export default function PaymentPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          Secure checkout
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          This is a payment page frame prepared for a future Stripe
          integration. Form fields and layout mirror what a production flow
          could look like, without processing real payments.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card className="border-slate-200 bg-white/90 shadow-sm shadow-slate-900/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <CreditCard className="h-4 w-4 text-primary" />
              Payment details (mock)
            </CardTitle>
            <CardDescription className="text-xs text-slate-600">
              In production, this section would be powered by Stripe Elements or
              a Stripe‑hosted Checkout page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5 text-xs">
              <label
                htmlFor="card-name"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Name on card
              </label>
              <Input
                id="card-name"
                placeholder="Jane Doe"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1.5 text-xs">
              <label
                htmlFor="card-number"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Card number
              </label>
              <Input
                id="card-number"
                placeholder="4242 4242 4242 4242"
                className="h-9 text-xs"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 text-xs">
                <label
                  htmlFor="exp"
                  className="font-medium text-slate-700 dark:text-slate-200"
                >
                  Expiration
                </label>
                <Input
                  id="exp"
                  placeholder="MM / YY"
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1.5 text-xs">
                <label
                  htmlFor="cvc"
                  className="font-medium text-slate-700 dark:text-slate-200"
                >
                  CVC
                </label>
                <Input
                  id="cvc"
                  placeholder="CVC"
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1.5 text-xs">
                <label
                  htmlFor="zip"
                  className="font-medium text-slate-700 dark:text-slate-200"
                >
                  ZIP code
                </label>
                <Input
                  id="zip"
                  placeholder="94103"
                  className="h-9 text-xs"
                />
              </div>
            </div>
            <Button disabled className="w-full text-xs">
              Stripe payment coming soon
            </Button>
            <p className="text-[11px] text-slate-500">
              For now, this is a non‑functional mock. When connected to Stripe,
              this button will securely create a Payment Intent and confirm your
              charge.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-slate-950 text-slate-50 shadow-md shadow-slate-900/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Secure payment by Stripe
            </CardTitle>
            <CardDescription className="text-xs text-slate-300">
              How we keep your information safe when payments are enabled.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-200">
            <div className="flex items-start gap-2">
              <Lock className="mt-[3px] h-4 w-4 text-emerald-400" />
              <p>
                Card details are handled directly by Stripe using PCI‑compliant
                encryption. RemoteFix IT never stores your full card number.
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-4 text-[11px] text-slate-300">
              <li>HTTPS everywhere with modern TLS encryption.</li>
              <li>
                Optional 3D Secure / two‑factor verification for certain
                transactions.
              </li>
              <li>
                Clear receipts and billing descriptors so you can recognize
                charges on your statement.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

