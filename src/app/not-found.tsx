"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass, Home, Search, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-6rem)] items-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#301E5F]/10 blur-3xl dark:bg-[#301E5F]/25" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#FFE55B]/10 blur-3xl dark:bg-[#FFE55B]/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(48,30,95,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(48,30,95,0.06)_1px,transparent_1px)] bg-[size:36px_36px] opacity-40 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground shadow-sm backdrop-blur">
            <Compass className="h-3.5 w-3.5 text-[#301E5F] dark:text-[#FFE55B]" />
            Page not found
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#301E5F] dark:text-[#FFE55B]">
              SuiteCPM Consultancy
            </p>
            <h1 className="max-w-2xl text-5xl font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              404
              <span className="mt-2 block text-3xl font-semibold tracking-tight text-muted-foreground sm:text-4xl lg:text-5xl">
                The page you requested does not exist.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              The URL may be incorrect, the page may have moved, or the content may have been removed. Use the actions below to continue browsing the site.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="gap-2 shadow-lg shadow-[#301E5F]/15">
              <Link href="/">
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/services">
                <Search className="h-4 w-4" />
                View Services
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="gap-2 text-muted-foreground hover:text-foreground">
              <Link href="/contact">
                <Sparkles className="h-4 w-4" />
                Contact Us
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back to the previous page
          </button>
        </section>

        <aside className="relative">
          <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-[#301E5F]/10 blur-2xl dark:bg-[#301E5F]/20" />
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#FFE55B]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border bg-card/90 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(48,30,95,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,229,91,0.12),transparent_30%)]" />

            <div className="relative space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Navigation hint
                  </p>
                  <p className="mt-2 text-xl font-semibold text-foreground">
                    Try one of the main site sections
                  </p>
                </div>
                <div className="rounded-2xl bg-[#301E5F]/10 p-3 text-[#301E5F] dark:bg-[#FFE55B]/10 dark:text-[#FFE55B]">
                  <Compass className="h-6 w-6" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Link href="/services" className="group rounded-2xl border bg-background/80 p-4 transition-colors hover:border-[#301E5F]/30 hover:bg-[#301E5F]/5 dark:hover:border-[#FFE55B]/30 dark:hover:bg-[#FFE55B]/5">
                  <p className="text-sm font-semibold text-foreground">Services</p>
                  <p className="mt-1 text-sm text-muted-foreground">Explore planning, optimization, and managed services.</p>
                </Link>
                <Link href="/about" className="group rounded-2xl border bg-background/80 p-4 transition-colors hover:border-[#301E5F]/30 hover:bg-[#301E5F]/5 dark:hover:border-[#FFE55B]/30 dark:hover:bg-[#FFE55B]/5">
                  <p className="text-sm font-semibold text-foreground">About</p>
                  <p className="mt-1 text-sm text-muted-foreground">Learn about the team, approach, and methodology.</p>
                </Link>
                <Link href="/contact" className="group rounded-2xl border bg-background/80 p-4 transition-colors hover:border-[#301E5F]/30 hover:bg-[#301E5F]/5 dark:hover:border-[#FFE55B]/30 dark:hover:bg-[#FFE55B]/5">
                  <p className="text-sm font-semibold text-foreground">Contact</p>
                  <p className="mt-1 text-sm text-muted-foreground">Send a message and start a conversation.</p>
                </Link>
              </div>

              
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}