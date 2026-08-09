import React, { useState } from 'react';
import { Profile } from '../types';
import { generateQRCodeSVG } from '../utils/qrCode';
import { 
  X, Copy, Check, Download, Share2, QrCode, Code, ExternalLink, 
  Send, MessageSquare
} from 'lucide-react';

interface ShareModalProps {
  profile: Profile;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ profile, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [activeTab, setActiveTab] = useState<'link' | 'qr' | 'embed'>('link');

  const shareUrl = `${window.location.origin}?user=${profile.handle}`;
  const embedCode = `<iframe src="${shareUrl}" width="100%" height="700" style="border:none; border-radius:24px;"></iframe>`;
  const qrSvgString = generateQRCodeSVG(shareUrl, 200);

  const handleCopy = (text: string, type: 'link' | 'embed') => {
    navigator.clipboard.writeText(text);
    if (type === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedEmbed(true);
      setTimeout(() => setCopiedEmbed(false), 2000);
    }
  };

  const handleDownloadQR = () => {
    const blob = new Blob([qrSvgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qrcode_${profile.handle}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-lg p-6 text-white shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Share2 className="w-5 h-5 text-indigo-400" />
            <span>Condividi la tua pagina</span>
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-zinc-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 mb-5 text-xs">
          <button
            onClick={() => setActiveTab('link')}
            className={`flex-1 py-2 rounded-lg font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'link' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Link Diretto</span>
          </button>
          <button
            onClick={() => setActiveTab('qr')}
            className={`flex-1 py-2 rounded-lg font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'qr' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Codice QR</span>
          </button>
          <button
            onClick={() => setActiveTab('embed')}
            className={`flex-1 py-2 rounded-lg font-medium transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'embed' ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Embed Widget</span>
          </button>
        </div>

        {/* Tab 1: Direct Link */}
        {activeTab === 'link' && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Il tuo Link Pubblico</label>
              <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-1.5 pl-3">
                <span className="text-sm font-mono text-zinc-200 truncate flex-1">{shareUrl}</span>
                <button
                  onClick={() => handleCopy(shareUrl, 'link')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer shrink-0"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copiato!' : 'Copia'}</span>
                </button>
              </div>
            </div>

            {/* Quick Social Sharing */}
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Condividi rapidamente su:</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`Guarda i miei link su ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl flex items-center justify-center gap-1.5 font-medium transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`I miei link su Linkify`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-xl flex items-center justify-center gap-1.5 font-medium transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`Dai un'occhiata alla mia nuova pagina link!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded-xl flex items-center justify-center gap-1.5 font-medium transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>X / Twitter</span>
                </a>
                <a
                  href={`mailto:?subject=I miei link&body=${encodeURIComponent(shareUrl)}`}
                  className="p-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-xl flex items-center justify-center gap-1.5 font-medium transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: QR Code */}
        {activeTab === 'qr' && (
          <div className="flex flex-col items-center justify-center text-center space-y-4 py-2">
            <div
              className="p-4 bg-white rounded-2xl shadow-xl border border-zinc-200"
              dangerouslySetInnerHTML={{ __html: qrSvgString }}
            />
            <p className="text-xs text-zinc-400 max-w-xs">
              Usa questo codice QR nella bio di Instagram, nei tuoi biglietti da visita o durante eventi.
            </p>
            <button
              onClick={handleDownloadQR}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer shadow-lg shadow-indigo-600/20"
            >
              <Download className="w-4 h-4" />
              <span>Scarica Codice QR (SVG Vettoriale)</span>
            </button>
          </div>
        )}

        {/* Tab 3: Embed */}
        {activeTab === 'embed' && (
          <div className="space-y-4">
            <p className="text-xs text-zinc-400">
              Incolla questo codice HTML nel tuo sito personale o blog per integrare la tua scheda Linkify.
            </p>
            <div className="relative">
              <textarea
                readOnly
                value={embedCode}
                rows={4}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs font-mono text-zinc-300 focus:outline-hidden resize-none"
              />
              <button
                onClick={() => handleCopy(embedCode, 'embed')}
                className="absolute top-2 right-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer"
              >
                {copiedEmbed ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedEmbed ? 'Copiato!' : 'Copia HTML'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
