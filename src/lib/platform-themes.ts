export interface PlatformTheme {
  name: string;
  text: string;
  hoverText: string;
  border: string;
  bg: string;
  chip: string;
  borderHover: string;
  actionHover: string;
  badge: string;
  accentBg: string;
}

export function getPlatformTheme(platformSlug: string): PlatformTheme {
  switch (platformSlug) {
    case "hackthebox":
      return {
        name: "Hack The Box",
        text: "text-emerald-400 light:text-emerald-700",
        hoverText: "hover:text-emerald-400 light:hover:text-emerald-800",
        border: "border-emerald-500/40 light:border-emerald-700/40",
        bg: "bg-emerald-950/30 light:bg-emerald-500/10",
        chip: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30 light:border-emerald-700/40 light:text-emerald-700 light:bg-emerald-500/10",
        borderHover: "hover:border-emerald-500/60 light:hover:border-emerald-700",
        actionHover: "group-hover:text-emerald-400 light:group-hover:text-emerald-700",
        badge: "border-emerald-500/40 text-emerald-400 group-hover:border-emerald-400 group-hover:text-emerald-300 light:border-emerald-700/40 light:text-emerald-700 light:bg-emerald-500/10 light:group-hover:border-emerald-700 light:group-hover:text-emerald-800",
        accentBg: "bg-emerald-400 light:bg-emerald-600",
      };
    case "portswigger":
      return {
        name: "PortSwigger",
        text: "text-orange-400 light:text-orange-700",
        hoverText: "hover:text-orange-400 light:hover:text-orange-800",
        border: "border-orange-500/40 light:border-orange-700/40",
        bg: "bg-orange-950/30 light:bg-orange-500/10",
        chip: "border-orange-500/40 text-orange-400 bg-orange-950/30 light:border-orange-700/40 light:text-orange-700 light:bg-orange-500/10",
        borderHover: "hover:border-orange-500/60 light:hover:border-orange-700",
        actionHover: "group-hover:text-orange-400 light:group-hover:text-orange-700",
        badge: "border-orange-500/40 text-orange-400 group-hover:border-orange-400 group-hover:text-orange-300 light:border-orange-700/40 light:text-orange-700 light:bg-orange-500/10 light:group-hover:border-orange-700 light:group-hover:text-orange-800",
        accentBg: "bg-orange-400 light:bg-orange-600",
      };
    case "pwn-college":
      return {
        name: "pwn.college",
        text: "text-yellow-400 light:text-amber-700",
        hoverText: "hover:text-yellow-400 light:hover:text-amber-800",
        border: "border-yellow-500/40 light:border-amber-700/40",
        bg: "bg-yellow-950/30 light:bg-amber-500/10",
        chip: "border-yellow-500/40 text-yellow-400 bg-yellow-950/30 light:border-amber-700/40 light:text-amber-700 light:bg-amber-500/10",
        borderHover: "hover:border-yellow-500/60 light:hover:border-amber-700",
        actionHover: "group-hover:text-yellow-400 light:group-hover:text-amber-700",
        badge: "border-yellow-500/40 text-yellow-400 group-hover:border-yellow-400 group-hover:text-yellow-300 light:border-amber-700/40 light:text-amber-700 light:bg-amber-500/10 light:group-hover:border-amber-700 light:group-hover:text-amber-800",
        accentBg: "bg-yellow-400 light:bg-amber-600",
      };
    case "picoctf":
      return {
        name: "picoCTF",
        text: "text-rose-400 light:text-rose-700",
        hoverText: "hover:text-rose-400 light:hover:text-rose-800",
        border: "border-rose-500/40 light:border-rose-700/40",
        bg: "bg-rose-950/30 light:bg-rose-500/10",
        chip: "border-rose-500/40 text-rose-400 bg-rose-950/30 light:border-rose-700/40 light:text-rose-700 light:bg-rose-500/10",
        borderHover: "hover:border-rose-500/60 light:hover:border-rose-700",
        actionHover: "group-hover:text-rose-400 light:group-hover:text-rose-700",
        badge: "border-rose-500/40 text-rose-400 group-hover:border-rose-400 group-hover:text-rose-300 light:border-rose-700/40 light:text-rose-700 light:bg-rose-500/10 light:group-hover:border-rose-700 light:group-hover:text-rose-800",
        accentBg: "bg-rose-400 light:bg-rose-600",
      };
    case "overthewire":
      return {
        name: "OverTheWire",
        text: "text-cyan-400 light:text-cyan-700",
        hoverText: "hover:text-cyan-400 light:hover:text-cyan-800",
        border: "border-cyan-500/40 light:border-cyan-700/40",
        bg: "bg-cyan-950/30 light:bg-cyan-500/10",
        chip: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30 light:border-cyan-700/40 light:text-cyan-700 light:bg-cyan-500/10",
        borderHover: "hover:border-cyan-500/60 light:hover:border-cyan-700",
        actionHover: "group-hover:text-cyan-400 light:group-hover:text-cyan-700",
        badge: "border-cyan-500/40 text-cyan-400 group-hover:border-cyan-400 group-hover:text-cyan-300 light:border-cyan-700/40 light:text-cyan-700 light:bg-cyan-500/10 light:group-hover:border-cyan-700 light:group-hover:text-cyan-800",
        accentBg: "bg-cyan-400 light:bg-cyan-600",
      };
    default:
      return {
        name: platformSlug,
        text: "text-sky-400",
        hoverText: "hover:text-sky-400",
        border: "border-sky-500/30 light:border-sky-500/40",
        bg: "bg-sky-950/20 light:bg-sky-500/10",
        chip: "border-sky-500/30 text-sky-400 bg-sky-950/20 light:border-sky-500/40 light:bg-sky-500/10",
        borderHover: "hover:border-slate-600 light:hover:border-[#1C1917]",
        actionHover: "group-hover:text-sky-400",
        badge: "border-slate-700 text-slate-300 group-hover:border-sky-400 group-hover:text-sky-400 light:bg-slate-800/30",
        accentBg: "bg-sky-400",
      };
  }
}
