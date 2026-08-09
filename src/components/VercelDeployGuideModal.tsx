import React, { useState } from 'react';
import { Profile } from '../types';
import { 
  X, Github, Globe, Download, Copy, Check, Terminal, 
  CheckCircle2, ArrowRight, ExternalLink, Zap
} from 'lucide-react';

interface VercelDeployGuideModalProps {
  profile: Profile;
  onClose: () => void;
}

export const VercelDeployGuideModal: React.FC<VercelDeployGuideModalProps> = ({ profile, onClose }) => {
  const [copiedGit, setCopiedGit] = useState(false);
  const [copiedVercel, setCopiedVercel] = useState(false);

  const gitCommands = `# 1. Inizializza la repository Git nel progetto
git init
git add .
git commit -m "feat: initial linktree app setup"

# 2. Collega al tuo repository GitHub personale
git remote add origin https://github.com/IL_TUO_USERNAME/my-linktree-app.git
git branch -M main
git push -u origin main`;

  const vercelJsonConfig = `{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}`;

  const handleDownloadProfileJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `linkify_profile_${profile.handle}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyText = (text: string, type: 'git' | 'vercel') => {
    navigator.clipboard.writeText(text);
    if (type === 'git') {
      setCopiedGit(true);
      setTimeout(() => setCopiedGit(false), 2000);
    } else {
      setCopiedVercel(true);
      setTimeout(() => setCopiedVercel(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl p-6 text-white shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between mb-5 border-b border-zinc-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-2xl">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-snug">Deployment su GitHub e Vercel</h3>
              <p className="text-xs text-zinc-400">
                Guida rapida al rilascio online gratuito con dominio custom e SSL automatico.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-zinc-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Step Deployment Flow */}
        <div className="space-y-6 text-xs">
          {/* Step 1 */}
          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-indigo-400 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] flex items-center justify-center">1</span>
                <span>Esporta Configurazione & Codice Sorgente</span>
              </span>
              <button
                onClick={handleDownloadProfileJSON}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[11px] transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Scarica profilo ({profile.handle}.json)</span>
              </button>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Puoi scaricare la configurazione del tuo profilo per conservarne un backup oppure clonare la repository del progetto.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <Github className="w-4 h-4 text-zinc-300" />
                <span>Carica la repository su GitHub</span>
              </span>
              <button
                onClick={() => handleCopyText(gitCommands, 'git')}
                className="text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] transition cursor-pointer"
              >
                {copiedGit ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedGit ? 'Copiato!' : 'Copia Comandi'}</span>
              </button>
            </div>
            <div className="relative">
              <pre className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 font-mono text-[11px] text-zinc-300 overflow-x-auto">
                {gitCommands}
              </pre>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Collega a Vercel in 1-Click</span>
              </span>
              <a
                href="https://vercel.com/new"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-zinc-200 text-black font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition text-[11px]"
              >
                <span>Apri Vercel Import</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-zinc-300 text-xs">
              <li>Accedi a <strong className="text-white">vercel.com</strong> ed effettua il login con il tuo account GitHub.</li>
              <li>Fai click su <strong className="text-white">"Add New... → Project"</strong> e seleziona la repository GitHub del tuo Linktree.</li>
              <li>Framework Preset: Vercel rileverà automaticamente <strong className="text-indigo-400">Vite / React</strong>.</li>
              <li>Clicca su <strong className="text-emerald-400">"Deploy"</strong>: in circa 30 secondi la tua pagina sarà online con SSL gratuito!</li>
            </ol>
          </div>

          {/* Vercel JSON snippet */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-400 text-[11px] font-mono">vercel.json (Opzionale)</span>
              <button
                onClick={() => handleCopyText(vercelJsonConfig, 'vercel')}
                className="text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
              >
                {copiedVercel ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>Copia JSON</span>
              </button>
            </div>
            <pre className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800 font-mono text-[10px] text-zinc-400">
              {vercelJsonConfig}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
