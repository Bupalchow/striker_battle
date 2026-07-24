import { useState } from 'react';
import { Shield, Copy, Check, Share2 } from 'lucide-react';

import { Button } from '../ui/button';
import { soundEngine } from '../../lib/sound';

interface LobbyScreenProps {
  roomCode: string;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
const panelClass = 'w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/60 backdrop-blur-2xl text-center sm:p-8 space-y-6';

export function LobbyScreen({ roomCode }: LobbyScreenProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${roomCode}`;

  const handleCopyCode = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(roomCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(inviteUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className={shellClass}>
      <div className={panelClass}>
        {/* Animated Loading Spinner Shield */}
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-20" />
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30 shadow-lg shadow-emerald-500/20">
            <Shield className="h-8 w-8 animate-pulse" />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Waiting for Opponent...
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Your match room is live. Share the room code or invite link to start!
          </p>
        </div>

        {/* Room Code Box */}
        <div className="rounded-2xl border border-dashed border-emerald-500/30 bg-slate-950/70 p-6 shadow-inner space-y-3">
          <p className="text-xs uppercase font-extrabold tracking-[0.4em] text-emerald-400">
            Room Code
          </p>
          <h1 className="text-5xl font-extrabold tracking-[0.35em] text-white font-mono drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            {roomCode}
          </h1>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={handleCopyCode}
              className="h-10 w-full sm:w-auto px-5 bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400"
            >
              {copiedCode ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copiedCode ? 'Code Copied!' : 'Copy Code'}
            </Button>

            <Button
              variant="secondary"
              onClick={handleCopyLink}
              className="h-10 w-full sm:w-auto px-5 border border-white/10 bg-white/10 text-white hover:bg-white/15 font-bold"
            >
              {copiedLink ? <Check className="mr-2 h-4 w-4 text-emerald-400" /> : <Share2 className="mr-2 h-4 w-4" />}
              {copiedLink ? 'Link Copied!' : 'Copy Invite Link'}
            </Button>
          </div>
        </div>

        <p className="text-xs text-slate-400 italic">
          The match will launch automatically once your opponent joins.
        </p>
      </div>
    </div>
  );
}