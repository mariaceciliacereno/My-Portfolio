import { FormEvent, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  ACADEMIC_PROJECTS,
  BLOG_POSTS,
  CAREER_PROFILES,
  EDUCATION_RECORDS,
  OWNER_PROFILE,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import { ViewId } from '../types/navigation';
import { soundEngine } from '../utils/soundEngine';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: ViewId) => void;
}

type FileTab = 'maria.ts' | 'tech_stack.sh' | 'profiles.json';

interface TerminalLine {
  id: number;
  command?: string;
  outputs: string[];
  actionView?: { label: string; view: ViewId };
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'education',
  'skills',
  'projects',
  'blog',
  'resume',
  'contact',
  'clear',
];

const INITIAL_HISTORY: TerminalLine[] = [
  {
    id: 1,
    command: 'init --session',
    outputs: [
      `${OWNER_PROFILE.brandTitle} Workstation — ${OWNER_PROFILE.fullName}`,
      `${OWNER_PROFILE.degree} Student · Vercel & Netlify Deployments`,
      `Type or click any section command to inspect or jump straight to that view.`,
    ],
  },
];

export function TerminalModal({ open, onClose, onNavigate }: TerminalModalProps) {
  const [activeTab, setActiveTab] = useState<FileTab>('maria.ts');
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>(INITIAL_HISTORY);

  if (!open) return null;

  const jumpTo = (view: ViewId) => {
    soundEngine.playSfx('katana');
    onNavigate(view);
    onClose();
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      soundEngine.playSfx('click');
      setHistory([]);
      return;
    }

    if (cmd === 'home') {
      jumpTo('home');
      return;
    }

    soundEngine.playSfx('katana');
    let outputs: string[] = [];
    let actionView: TerminalLine['actionView'];

    if (cmd === 'help') {
      outputs = [
        'Available commands:',
        '  home          — Return to Home',
        '  about         — About Maria Cecilia Cereno & 6 Career Profiles',
        '  education     — BS Computer Science & secondary education',
        '  skills        — Dynamic technical skill proficiencies',
        '  projects      — Academic & web projects (Vercel / Netlify)',
        '  blog          — Published Computer Science insights',
        '  resume        — Professional summary, capstone, OJT & education',
        '  contact       — Direct email & contact form',
        '  clear         — Clear terminal output',
      ];
    } else if (cmd === 'about' || cmd === 'whoami' || cmd === 'profiles') {
      outputs = [
        `${OWNER_PROFILE.fullName} — ${OWNER_PROFILE.degree} Student`,
        ...CAREER_PROFILES.map(
          (p, i) => `0${i + 1}. ${p.platform} (${p.verificationNote}) — ${p.handle}`
        ),
      ];
      actionView = { label: 'Open About Me', view: 'about' };
    } else if (cmd === 'education') {
      outputs = EDUCATION_RECORDS.map(
        (e) => `${e.degree} (${e.period}) — ${e.standing}`
      );
      actionView = { label: 'Open My Education', view: 'education' };
    } else if (cmd === 'skills') {
      outputs = TECHNICAL_SKILLS.map(
        (s) => `${s.name.padEnd(32, ' ')} ${s.proficiency}%  (${s.category})`
      );
      actionView = { label: 'Open My Skills', view: 'skills' };
    } else if (cmd === 'projects') {
      outputs = ACADEMIC_PROJECTS.map(
        (p, i) => `0${i + 1}. ${p.title} [${p.category} · ${p.host}]`
      );
      actionView = { label: 'Open My Projects', view: 'projects' };
    } else if (cmd === 'blog') {
      outputs = BLOG_POSTS.map(
        (b, i) => `0${i + 1}. ${b.title} (${b.publishedAt} · ${b.category})`
      );
      actionView = { label: 'Return to Home Dispatch', view: 'home' };
    } else if (cmd === 'resume') {
      outputs = [
        `Resume ready for ${OWNER_PROFILE.fullName}`,
        'Covers professional summary, capstone project, OJT experience, education, and skills.',
      ];
      actionView = { label: 'Open My Resume', view: 'resume' };
    } else if (cmd === 'contact') {
      outputs = [
        `Direct Email: ${OWNER_PROFILE.email}`,
        OWNER_PROFILE.availability,
      ];
      actionView = { label: 'Open Contact Me', view: 'contact' };
    } else {
      outputs = [
        `zsh: command not found: ${cmd}`,
        `Type 'help' to list all portfolio sections.`,
      ];
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now(),
        command: cmd,
        outputs,
        actionView,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputCmd.trim()) return;
    runCommand(inputCmd);
    setInputCmd('');
  };

  const handleTabSwitch = (tab: FileTab) => {
    soundEngine.playSfx('click');
    setActiveTab(tab);
    if (tab === 'maria.ts') runCommand('about');
    if (tab === 'tech_stack.sh') runCommand('skills');
    if (tab === 'profiles.json') runCommand('projects');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dark Magi Interactive CLI"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#d4af37]/45 bg-[#090612] shadow-[0_0_50px_rgba(139,92,246,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4af37]/20 bg-[#120b24] px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#d4af37]" />
              <span className="h-3 w-3 rounded-full bg-purple-400" />
              <span className="h-3 w-3 rounded-full bg-slate-300" />
            </div>
            <span className="font-mono-tabular text-xs text-slate-200">
              dark-magi-cli · zsh ({OWNER_PROFILE.fullName})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['maria.ts', 'tech_stack.sh', 'profiles.json'] as FileTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabSwitch(tab)}
                className={`font-mono-tabular rounded-md border px-2.5 py-1 text-xs transition-colors ${
                  activeTab === tab
                    ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#f5dfa0]'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CLI"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#d4af37] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-[#0d081a] px-5 py-2.5">
          <span className="mr-1 text-xs font-medium text-[#e4c15a]">Quick Cast:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="font-mono-tabular rounded-md border border-purple-400/30 bg-purple-950/35 px-2.5 py-1 text-xs text-slate-200 transition-colors hover:border-[#d4af37] hover:text-[#f5dfa0]"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="font-mono-tabular max-h-[55vh] space-y-4 overflow-y-auto p-5 text-xs leading-relaxed">
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1.5">
              {entry.command ? (
                <p className="text-slate-200">
                  <span className="text-[#e4c15a]">magi@portfolio</span>
                  <span className="text-slate-500"> : </span>
                  <span className="text-purple-300">~ $</span> {entry.command}
                </p>
              ) : null}
              <div className="space-y-1 pl-3 text-slate-300">
                {entry.outputs.map((line, i) => (
                  <p key={i} className="whitespace-pre-wrap break-words">
                    <span className="mr-2 text-[#d4af37]" aria-hidden="true">
                      ◆
                    </span>
                    {line}
                  </p>
                ))}
                {entry.actionView ? (
                  <button
                    type="button"
                    onClick={() => jumpTo(entry.actionView!.view)}
                    className="btn-antique-gold mt-2 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold"
                  >
                    <span>{entry.actionView.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
            <label htmlFor="modal-cli-input" className="shrink-0">
              <span className="text-[#e4c15a]">magi@portfolio</span>
              <span className="text-slate-500"> : </span>
              <span className="text-purple-300">~ $</span>
            </label>
            <input
              id="modal-cli-input"
              type="text"
              value={inputCmd}
              onChange={(e) => setInputCmd(e.target.value)}
              placeholder="Type 'about', 'education', 'skills', 'projects', 'resume', 'help'..."
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
