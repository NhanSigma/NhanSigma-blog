export interface Writeup {
  id: string;
  title: string;
  event: string;
  date: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Insane';
  tags: string[]; // e.g. ["Stack Overflow", "ret2libc", "Format String", "Heap", "UAF", "Kernel"]
  score: number;
  author: string;
  description: string; // High-level markdown or text description
  vulnSummary: string; // Vulnerability details
  sourceCode: string; // C / C++ code of target challenge
  exploitScript: string; // Python pwntools scripts
  retAddressOffset?: number; // Offset from input to return address
  canaryOffset?: number; // Offset to Canary (if exists)
  memorySimulatorEnabled?: boolean;
}

export interface ProfileStats {
  handle: string;
  avatarUrl: string;
  team: string;
  rankGlobal: string;
  customStatus: string;
  ctfscore: number;
  socials: {
    github: string;
    twitter: string;
    ctftime: string;
    email: string;
  };
  achievements: {
    id: string;
    title: string;
    event: string;
    rank: number;
    year: string;
  }[];
}
