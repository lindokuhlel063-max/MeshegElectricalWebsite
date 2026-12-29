const paths: Record<string, React.ReactNode> = {
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.6-5.6 18 18 0 0 1-2.8-8A2 2 0 0 1 5.5 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.5 2.1l-1.2 1.2a14 14 0 0 0 4 4l1.2-1.2a2 2 0 0 1 2.1-.5l2.8.5a2 2 0 0 1 2.6 3.3Z" />,
  pin: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  star: <path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" />,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4v2" /></>,
  tool: <path d="M14 6a4 4 0 0 0 5 5l-9 9a3 3 0 0 1-4-4l9-9m-1-1 4-4a6 6 0 0 0-7 7m8 2a6 6 0 0 0 3-7l-4 4" />,
  plug: <path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4" />,
  grid: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18m-12 0v10m6-10v10" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  chat: <path d="M20.5 11.8a8.6 8.6 0 0 1-12.8 7.5L3 21l1.6-4.7a8.6 8.6 0 1 1 15.9-4.5ZM8 10h8m-8 4h5" />,
  check: <path d="m4 12 5 5L20 6" />,
}

export function Icon({ name, className = 'size-5', fill = 'none' }: { name: string; className?: string; fill?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{paths[name]}</svg>
}
