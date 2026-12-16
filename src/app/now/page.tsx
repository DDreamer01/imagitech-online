import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Now",
  description: "What †hε drεαmεr is working on, learning, and focusing on right now.",
};

interface ActivityItem {
  date: string;
  text: React.ReactNode;
}

interface WeekLog {
  range: string;
  badge?: string;
  activities: ActivityItem[];
}

const WEEKLY_LOGS: WeekLog[] = [
  {
    range: "Week of Dec 14 – Dec 20, 2026",
    badge: "Current Week",
    activities: [
      {
        date: "Dec 14",
        text: (
          <>
            Completed <strong>The Beginner&apos;s Guide</strong> on <strong>picoCTF</strong>, created{" "}
            <a
              href="https://github.com/DDreamer01/picoCTF"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/picoCTF
            </a>
            , and published the{" "}
            <Link href="/writeups/picoctf/the-beginners-guide" className="text-sky-400 hover:underline">
              Beginner&apos;s Guide writeup
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Dec 7 – Dec 13, 2026",
    activities: [
      {
        date: "Dec 13",
        text: (
          <>
            Signed up on <strong>picoCTF</strong> (CyLab Security Academy).
          </>
        ),
      },
      {
        date: "Dec 13",
        text: (
          <>
            Updated{" "}
            <a
              href="https://github.com/DDreamer01/neovim"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/neovim
            </a>{" "}
            to enable word wrapping (<code>linebreak</code> and <code>breakindent</code>).
          </>
        ),
      },
      {
        date: "Dec 11",
        text: (
          <>
            Completed all 34 levels of <strong>OverTheWire Bandit</strong> (0–33) in{" "}
            <a
              href="https://github.com/DDreamer01/overthewire"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/overthewire
            </a>{" "}
            and published the complete{" "}
            <Link href="/writeups/overthewire/bandit" className="text-sky-400 hover:underline">
              Bandit walkthrough
            </Link>
            .
          </>
        ),
      },
      {
        date: "Dec 11",
        text: (
          <>
            Updated{" "}
            <Link href="/notes/git-commands" className="text-sky-400 hover:underline">
              Git Commands I Use
            </Link>{" "}
            notes with commands practiced in OverTheWire Bandit (<code>clone</code>, <code>branch -a</code>, <code>show-ref</code>, <code>log --all -p</code>, and <code>add -f</code>).
          </>
        ),
      },
      {
        date: "Dec 10",
        text: (
          <>
            Solved HTB machine <strong>Secret</strong> and published the{" "}
            <Link href="/writeups/hackthebox/secret" className="text-sky-400 hover:underline">
              Secret writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Dec 10",
        text: (
          <>
            Launched the <strong>OverTheWire</strong> writeups section with Bandit Levels 0–16.
          </>
        ),
      },
      {
        date: "Dec 9",
        text: (
          <>
            Progressed in{" "}
            <a
              href="https://github.com/DDreamer01/go"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/go
            </a>{" "}
            to <em>An Idiomatic Approach to Real-World Go Programming</em>.
          </>
        ),
      },
      {
        date: "Dec 9",
        text: (
          <>
            Expanded{" "}
            <a
              href="https://github.com/DDreamer01/pwn.college"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/pwn.college
            </a>{" "}
            with <strong>Computing 101</strong>, <strong>Fundamentals</strong>, <strong>Linux Luminarium</strong>, and Web/Networking history solves.
          </>
        ),
      },
      {
        date: "Dec 9",
        text: (
          <>
            Expanded{" "}
            <Link href="/notes/git-commands" className="text-sky-400 hover:underline">
              Git Commands I Use
            </Link>{" "}
            notes with <code>log</code>, <code>diff</code>, <code>show</code>, <code>reset --soft</code>, and <code>commit --amend</code>.
          </>
        ),
      },
      {
        date: "Dec 8",
        text: (
          <>
            Completed HTB Academy module: <strong>Incident Handling Process</strong> and earned the <strong>Panoptic</strong> badge.
          </>
        ),
      },
      {
        date: "Dec 8",
        text: (
          <>
            Scaffolded{" "}
            <a
              href="https://github.com/DDreamer01/HackTheBox"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/HackTheBox
            </a>{" "}
            with Starting Point, retired machines, and CJCA/CPTS study notes, and refreshed{" "}
            <a
              href="https://github.com/DDreamer01/DDreamer01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              GitHub profile
            </a>{" "}
            badges.
          </>
        ),
      },
      {
        date: "Dec 8",
        text: (
          <>
            Hardened XSS escaping, reset password copy, and submit guards in{" "}
            <a
              href="https://github.com/DDreamer01/autoscript-pro-web"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              autoscript-pro-web
            </a>
            .
          </>
        ),
      },
      {
        date: "Dec 7",
        text: (
          <>
            Solved HTB machine <strong>Return</strong> and published the{" "}
            <Link href="/writeups/hackthebox/return" className="text-sky-400 hover:underline">
              Return writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Dec 7",
        text: (
          <>
            Completed HTB Academy module: <strong>Using the Metasploit Framework</strong>.
          </>
        ),
      },
      {
        date: "Dec 7",
        text: (
          <>
            Spent 3+ hours testing CVEs on Hack The Box&apos;s new machine <strong>Spindle</strong>.
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Nov 30 – Dec 6, 2026",
    activities: [
      {
        date: "Dec 5",
        text: (
          <>
            Merged programmer keybindings into{" "}
            <Link href="/notes/neovim-workflow" className="text-sky-400 hover:underline">
              Neovim Workflow &amp; Keybindings
            </Link>{" "}
            notes.
          </>
        ),
      },
      {
        date: "Dec 4",
        text: (
          <>
            Practiced Go exercises (<em>Go by Example</em>) in{" "}
            <a
              href="https://github.com/DDreamer01/go"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/go
            </a>
            .
          </>
        ),
      },
      {
        date: "Dec 2–3",
        text: (
          <>
            Created researcher account on{" "}
            <a
              href="https://app.intigriti.com/profile/ddreamer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              Intigriti
            </a>{" "}
            (<code>ddreamer</code>) and completed profile setup.
          </>
        ),
      },
      {
        date: "Dec 2",
        text: (
          <>
            Embedded Linux, Android, Windows, and Telegram Bot walkthroughs on{" "}
            <a
              href="https://pro.imagitech.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              pro.imagitech.online
            </a>
            , fixed SVG FOUC, and opened free IP whitelisting through Jan 1.
          </>
        ),
      },
      {
        date: "Dec 1",
        text: (
          <>
            Solved HTB machines <strong>Sau</strong>, <strong>Busqueda</strong>, and <strong>Photobomb</strong>, earned an HTB badge, and published writeups for{" "}
            <Link href="/writeups/hackthebox/sau" className="text-sky-400 hover:underline">
              Sau
            </Link>
            ,{" "}
            <Link href="/writeups/hackthebox/busqueda" className="text-sky-400 hover:underline">
              Busqueda
            </Link>
            , and{" "}
            <Link href="/writeups/hackthebox/photobomb" className="text-sky-400 hover:underline">
              Photobomb
            </Link>
            .
          </>
        ),
      },
      {
        date: "Dec 1",
        text: (
          <>
            Posted Cybersecurity November Dump (17 HTB machines, 8 HTB Academy modules, 5 PortSwigger MCP labs, and pwn.college progress).
          </>
        ),
      },
      {
        date: "Dec 1",
        text: (
          <>
            Updated <strong>imagitech.online</strong> Laboratory Status to include{" "}
            <a
              href="https://pro.imagitech.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              pro.imagitech.online
            </a>
            , refreshed the{" "}
            <Link href="/projects/autoscript-pro" className="text-sky-400 hover:underline">
              Autoscript Pro
            </Link>{" "}
            project case study, and synced the Now log.
          </>
        ),
      },
      {
        date: "Nov 30",
        text: (
          <>
            Solved HTB machine <strong>Pilgrimage</strong> and published the{" "}
            <Link href="/writeups/hackthebox/pilgrimage" className="text-sky-400 hover:underline">
              Pilgrimage writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 30",
        text: (
          <>
            Added Brevo email notifications and manual USDT order approval workflows to{" "}
            <strong>imagitech-admin</strong> and updated <strong>imagitech-api</strong> Worker endpoints.
          </>
        ),
      },
      {
        date: "Nov 30",
        text: (
          <>
            Edited and published two Autoscript Pro setup walkthroughs on YouTube (
            <a
              href="https://youtu.be/yjg_QeqZ6JY"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              Azure VM setup
            </a>{" "}
            and{" "}
            <a
              href="https://youtu.be/n7qCnfMJEC0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              One-command install
            </a>
            ), embedded them on{" "}
            <a
              href="https://pro.imagitech.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              pro.imagitech.online
            </a>
            , and polished the 4-column pricing layout and clickable cloud provider links.
          </>
        ),
      },
      {
        date: "Nov 30",
        text: (
          <>
            Rewrote the <strong>autoscript-pro</strong> repository <code>README.md</code> with custom dark hero cover, transparent section header banners, censored terminal HUD captures, and desktop UI screenshots.
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Nov 23 – Nov 29, 2026",
    activities: [
      {
        date: "Nov 29",
        text: (
          <>
            Built and launched{" "}
            <a
              href="https://pro.imagitech.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              pro.imagitech.online
            </a>{" "}
            (
            <a
              href="https://github.com/DDreamer01/autoscript-pro-web"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              autoscript-pro-web
            </a>
            ), the official Autoscript Pro site with i18n, Learn docs, Terminal HUD, Workers deployment, and a Paystack/USDT licensing portal.
          </>
        ),
      },
      {
        date: "Nov 28",
        text: (
          <>
            Approved for a <strong>Burp Suite Professional</strong> 30-day trial (testing pro features and the new Burp AT).
          </>
        ),
      },
      {
        date: "Nov 28",
        text: (
          <>
            Signed up for first <strong>Advent of Pwn</strong> on{" "}
            <a
              href="https://pwn.college"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              pwn.college
            </a>
            .
          </>
        ),
      },
      {
        date: "Nov 27",
        text: (
          <>
            Started a <strong>Go</strong> learning repository (
            <a
              href="https://github.com/DDreamer01/go"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/go
            </a>
            ) with initial <em>Tour of Go</em> exercises.
          </>
        ),
      },
      {
        date: "Nov 26",
        text: (
          <>
            Completed all 24 challenges in the <strong>Python Programming</strong> module (DSU Cyber Camps) on pwn.college and published the{" "}
            <Link href="/writeups/pwn-college/dsu-cyber-camp/python-programming" className="text-sky-400 hover:underline">
              Python Programming writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 26",
        text: (
          <>
            Created{" "}
            <a
              href="https://github.com/DDreamer01/pwn.college"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/pwn.college
            </a>{" "}
            repository for pwn.college dojo solutions.
          </>
        ),
      },
      {
        date: "Nov 25",
        text: (
          <>
            Solved HTB machine <strong>Topology</strong> (Medium) and published the{" "}
            <Link href="/writeups/hackthebox/topology" className="text-sky-400 hover:underline">
              Topology writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 25",
        text: (
          <>
            Solved HTB machine <strong>Cap</strong> (Easy) and published the{" "}
            <Link href="/writeups/hackthebox/cap" className="text-sky-400 hover:underline">
              Cap writeup
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 25",
        text: (
          <>
            Solved labs 4 &amp; 5 in PortSwigger&apos;s{" "}
            <Link href="/writeups/portswigger/mcp-server-vulnerabilities" className="text-sky-400 hover:underline">
              MCP Server Vulnerabilities
            </Link>{" "}
            (<em>authentication fails open</em> &amp; <em>session ID authentication</em>); paused the final lab to complete OAuth 2.0 prerequisites first.
          </>
        ),
      },
      {
        date: "Nov 25",
        text: (
          <>
            Published the{" "}
            <Link href="/notes/neovim-workflow" className="text-sky-400 hover:underline">
              Neovim Workflow &amp; Keybindings
            </Link>{" "}
            cheat sheet under Notes.
          </>
        ),
      },
      {
        date: "Nov 24",
        text: (
          <>
            Started PortSwigger Web Security Academy&apos;s new{" "}
            <Link href="/writeups/portswigger/mcp-server-vulnerabilities" className="text-sky-400 hover:underline">
              MCP Server Vulnerabilities
            </Link>{" "}
            topic and published writeups for the first 3 labs (SQL injection, broken access control, and hidden tools).
          </>
        ),
      },
      {
        date: "Nov 23",
        text: (
          <>
            Solved HTB machine <strong>Markup</strong> (Starting Point Tier 2).
          </>
        ),
      },
      {
        date: "Nov 23",
        text: (
          <>
            Solved HTB machine <strong>Base</strong>, completing the entire <strong>Hack The Box Starting Point</strong> track, earning the Starting Point badge, and publishing the{" "}
            <Link href="/writeups/hackthebox/starting-point-tier-2" className="text-sky-400 hover:underline">
              Starting Point: Tier 2 Walkthrough
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Nov 16 – Nov 22, 2026",
    activities: [
      {
        date: "Nov 22",
        text: (
          <>
            Started reading <em>Hacking APIs: Breaking Web Application Programming Interfaces</em> by Corey J. Ball.
          </>
        ),
      },
      {
        date: "Nov 22",
        text: (
          <>
            Completed HTB Academy module: <strong>Hacking WordPress</strong>.
          </>
        ),
      },
      {
        date: "Nov 20",
        text: (
          <>
            Attended <strong>NahamCon 2026</strong> virtual talks on AI distillation and keynote by Casey John Ellis (<em>&quot;Don&apos;t sell security to people who don&apos;t care&quot;</em>).
          </>
        ),
      },
      {
        date: "Nov 19–20",
        text: (
          <>
            Submitted first official bug bounty report to a private program (triaged/duplicate within 3 hours, assisted by @Vecoyenka).
          </>
        ),
      },
      {
        date: "Nov 19",
        text: (
          <>
            Solved HTB machine <strong>Included</strong> (Linux).
          </>
        ),
      },
      {
        date: "Nov 19",
        text: (
          <>
            Solved HTB machine <strong>Unified</strong> and published the{" "}
            <Link href="/writeups/hackthebox/starting-point-tier-2#1-unified" className="text-sky-400 hover:underline">
              Unified Walkthrough
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 19",
        text: (
          <>
            Created{" "}
            <a
              href="https://github.com/DDreamer01/bug-bounty"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline"
            >
              DDreamer01/bug-bounty
            </a>{" "}
            for automated bug bounty program research and URL filtering pipelines.
          </>
        ),
      },
      {
        date: "Nov 18",
        text: (
          <>
            Completed HTB Academy module: <strong>Attacking Web Applications with Ffuf</strong>.
          </>
        ),
      },
      {
        date: "Nov 18",
        text: (
          <>
            Completed HTB Academy module: <strong>Intro to Network Traffic Analysis</strong>.
          </>
        ),
      },
      {
        date: "Nov 17",
        text: (
          <>
            Completed HTB Academy module: <strong>Footprinting</strong> and awarded the{" "}
            <em>&quot;You need to trace before you can hunt&quot;</em> badge.
          </>
        ),
      },
      {
        date: "Nov 17",
        text: (
          <>
            Updated pwn.college{" "}
            <Link href="/writeups/pwn-college/intro-to-cybersecurity" className="text-sky-400 hover:underline">
              Intercepting Communication
            </Link>{" "}
            writeup (completed Monitor 2, Sniffing Cookies, and Network Configuration with command breakdown notes).
          </>
        ),
      },
      {
        date: "Nov 16",
        text: (
          <>
            Published pwn.college{" "}
            <Link href="/writeups/pwn-college/intro-to-cybersecurity" className="text-sky-400 hover:underline">
              Intercepting Communication
            </Link>{" "}
            module walkthrough.
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Nov 09 – Nov 15, 2026",
    activities: [
      {
        date: "Nov 13",
        text: (
          <>
            Completed HTB Academy module: <strong>Introduction to Bash Scripting</strong>.
          </>
        ),
      },
      {
        date: "Nov 13",
        text: (
          <>
            Published standalone walkthrough for{" "}
            <Link href="/writeups/hackthebox/starting-point-tier-1#2-pennyworth" className="text-sky-400 hover:underline">
              Pennyworth
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 12",
        text: (
          <>
            Solved 4 HTB Starting Point Tier 1 machines: <strong>Ignition</strong>, <strong>Pennyworth</strong>,{" "}
            <strong>Tactics</strong>, and <strong>Vaccine</strong>.
          </>
        ),
      },
      {
        date: "Nov 09",
        text: (
          <>
            Solved HTB Starting Point Tier 1 machine: <strong>Bike</strong>.
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Nov 02 – Nov 08, 2026",
    activities: [
      {
        date: "Nov 05",
        text: (
          <>
            Published comprehensive walkthroughs for{" "}
            <Link href="/writeups/hackthebox/starting-point-tier-1" className="text-sky-400 hover:underline">
              Starting Point Tier 0 &amp; Tier 1
            </Link>{" "}
            with solve badges.
          </>
        ),
      },
      {
        date: "Nov 05",
        text: (
          <>
            Updated pwn.college <strong>Web Security</strong> writeup module.
          </>
        ),
      },
      {
        date: "Nov 05",
        text: (
          <>
            Published technical reference notes on <strong>Git &amp; GitHub Workflows</strong>.
          </>
        ),
      },
      {
        date: "Nov 04",
        text: (
          <>
            5-machine solve streak on HTB Tier 0: <strong>Explosion</strong>, <strong>Preignition</strong>,{" "}
            <strong>Mongod</strong>, <strong>Synced</strong>, and <strong>Funnel</strong>.
          </>
        ),
      },
      {
        date: "Nov 04",
        text: (
          <>
            Completed HTB Academy modules: <strong>Getting Started</strong> and{" "}
            <strong>Introduction to Windows Command Line</strong>.
          </>
        ),
      },
      {
        date: "Nov 03",
        text: (
          <>
            Published reference notes on{" "}
            <Link href="/notes/windows-command-line" className="text-sky-400 hover:underline">
              Windows Command Line
            </Link>
            .
          </>
        ),
      },
      {
        date: "Nov 02",
        text: (
          <>
            Completed HTB Academy module: <strong>Pentest in a Nutshell</strong>.
          </>
        ),
      },
      {
        date: "Nov 02",
        text: (
          <>
            Updated <strong>Python Programming</strong> challenge writeups (DSU Cyber Camp).
          </>
        ),
      },
    ],
  },
  {
    range: "Week of Oct 26 – Nov 01, 2026",
    activities: [
      {
        date: "Nov 01",
        text: (
          <>
            Working towards the <strong>Orange Belt</strong> on pwn.college (<em>Intro to Cybersecurity</em> track) and restructured writeups to modular architecture.
          </>
        ),
      },
      {
        date: "Oct 30",
        text: (
          <>
            Published PortSwigger Web Security Academy writeup:{" "}
            <Link href="/writeups/portswigger/csrf-vulnerability-with-no-defenses" className="text-sky-400 hover:underline">
              CSRF Vulnerability with No Defenses
            </Link>
            .
          </>
        ),
      },
      {
        date: "Oct 30",
        text: (
          <>
            Published Hack The Box Season 12 Aero writeup:{" "}
            <Link href="/writeups/hackthebox/layover" className="text-sky-400 hover:underline">
              Layover
            </Link>
            .
          </>
        ),
      },
      {
        date: "Oct 30",
        text: (
          <>
            Published project case study for{" "}
            <Link href="/projects/tgdownloader" className="text-sky-400 hover:underline">
              TG Downloader v2
            </Link>
            .
          </>
        ),
      },
    ],
  },
];

export default function NowPage() {
  const lastUpdated = "December 14, 2026";

  return (
    <div className="max-w-3xl">
      <header className="mb-8 border-b border-slate-800 pb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-sky-400 mb-2">
          Status &amp; Real-Time Focus
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-100 font-mono">Now</h1>
        <p className="mt-2 text-xs text-slate-400 font-mono tracking-wider uppercase">
          Last updated: {lastUpdated} | query_focus()
        </p>
      </header>

      <div className="space-y-8 text-slate-300">
        <p className="text-base text-slate-200 leading-relaxed">
          This is a snapshot of what I&apos;m actively learning, practicing, and solving right now, followed by a weekly chronological log of my activities.
        </p>

        {/* Current Focus Areas */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-100 font-mono border-b border-slate-800 pb-2">
            Current Focus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-800 bg-slate-950/30 light:bg-slate-900 brutal-card-static">
              <span className="font-mono text-xs uppercase tracking-wider text-sky-400 font-semibold block mb-2">
                Offensive Security &amp; Labs
              </span>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 select-none">•</span>
                  <span>Working through Hack The Box active machines, Academy modules, and CJCA/CPTS study notes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 select-none">•</span>
                  <span>Tackling picoCTF challenges, PortSwigger MCP &amp; OAuth 2.0 labs with Burp Suite Pro, and working towards the Orange Belt on pwn.college.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 select-none">•</span>
                  <span>Hunting on Intigriti and private bug bounty programs with focus on business logic &amp; API flaws.</span>
                </li>
              </ul>
            </div>

            <div className="p-4 border border-slate-800 bg-slate-950/30 light:bg-slate-900 brutal-card-static">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold block mb-2">
                Reading &amp; Engineering
              </span>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 select-none">•</span>
                  <span>
                    Reading <em>Hacking APIs</em> by Corey J. Ball.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 select-none">•</span>
                  <span>
                    Learning Go (<a href="https://github.com/DDreamer01/go" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">DDreamer01/go</a>: <em>Tour of Go</em>, <em>Go by Example</em>, and <em>An Idiomatic Approach to Real-World Go Programming</em>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 select-none">•</span>
                  <span>
                    Shipping web &amp; infra tooling (<a href="https://pro.imagitech.online" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">pro.imagitech.online</a> / <a href="https://github.com/DDreamer01/autoscript-pro-web" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">autoscript-pro-web</a>) alongside the Red Hat RHCSA track (<Link href="https://learnrhcsa.com" className="text-sky-400 hover:underline">LearnRHCSA</Link>).
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Weekly Activity Logs */}
        <section className="space-y-6 pt-4">
          <div className="flex items-baseline justify-between border-b border-slate-800 pb-2">
            <h2 className="text-lg font-bold text-slate-100 font-mono">
              Weekly Activity Log
            </h2>
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
              HTB · Labs · Writeups · Research
            </span>
          </div>

          <div className="space-y-6">
            {WEEKLY_LOGS.map((week) => (
              <div
                key={week.range}
                className="border border-slate-800 bg-slate-950/20 light:bg-slate-900 brutal-card-static p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <h3 className="text-sm sm:text-base font-bold font-mono text-slate-100 flex items-center gap-2">
                    <span>{week.range}</span>
                  </h3>
                  {week.badge && (
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-sky-500/40 bg-sky-500/10 text-sky-400">
                      {week.badge}
                    </span>
                  )}
                </div>

                <ul className="text-sm">
                  {week.activities.map((item, idx) => {
                    const showDate =
                      idx === 0 || week.activities[idx - 1].date !== item.date;

                    return (
                      <li
                        key={idx}
                        className={`flex items-start gap-3 ${
                          idx === 0 ? "" : showDate ? "mt-3" : "mt-1.5"
                        }`}
                      >
                        <span
                          className="font-mono text-xs text-sky-400 whitespace-nowrap pt-0.5 w-16 sm:w-20 shrink-0"
                          aria-hidden={!showDate}
                        >
                          {showDate ? item.date : ""}
                        </span>
                        <span className="text-slate-300 leading-relaxed">
                          {item.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-xs text-slate-500 font-mono italic">
          Activities updated regularly from my terminal and social feeds. Simple.
        </p>
      </div>
    </div>
  );
}
