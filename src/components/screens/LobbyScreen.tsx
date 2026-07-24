import { useState } from 'react';
import { Shield, Copy, Check, Share2 } from 'lucide-react';

import { Button } from '../ui/button';
import { soundEngine } from '../../lib/sound';

interface LobbyScreenProps {
  roomCode: string;
}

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
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between bg-slate-950 p-4 sm:p-6 overflow-hidden">
      {/* Stadium Spotlight Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-600/20 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 w-full flex justify-center pt-2">
        <span className="text-xs font-extrabold uppercase tracking-[0.4em] text-emerald-400">
          Striker Battle Lobby
        </span>
      </div>

      {/* Center Waiting Area */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-6 my-auto max-w-md w-full">
        {/* Animated Loading Spinner Shield */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-20" />
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-300 ring-2 ring-emerald-400/40 shadow-xl shadow-emerald-500/20">
            <Shield className="h-10 w-10 animate-pulse" />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Waiting for Opponent...
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Share the code or invite link with your friend to launch the 1v1 shootout!
          </p>
        </div>

        {/* Room Code Card */}
        <div className="w-full rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl space-y-4">
          <p className="text-xs uppercase font-extrabold tracking-[0.4em] text-emerald-400">
            Match Room Code
          </p>
          <h1 className="text-5xl font-extrabold tracking-[0.35em] text-white font-mono drop-shadow-[0_0_20px_rgba(16,185,129,0.4)]">
            {roomCode}
          </h1>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={handleCopyCode}
              className="h-12 w-full sm:w-auto px-6 bg-emerald-500 text-slate-950 font-extrabold hover:bg-emerald-400 active:scale-95"
            >
              {copiedCode ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copiedCode ? 'Code Copied!' : 'Copy Code'}
            </Button>

            <Button
              variant="secondary"
              onClick={handleCopyLink}
              className="h-12 w-full sm:w-auto px-6 border border-white/15 bg-white/10 text-white hover:bg-white/15 font-bold active:scale-95"
            >
              {copiedLink ? <Check className="mr-2 h-4 w-4 text-emerald-400" /> : <Share2 className="mr-2 h-4 w-4" />}
              {copiedLink ? 'Link Copied!' : 'Copy Invite Link'}
            </Button>
          </div>
        </div>

        <p className="text-xs text-slate-400 italic">
          Match launches instantly when player 2 connects.
        </p>
      </div>

      {/* Bottom Footer Spacing */}
      <div className="relative z-10 pb-2 text-[11px] text-slate-500 uppercase tracking-widest">
        Striker Battle • Mobile Arcade
      </div>
    </div>
  );
}