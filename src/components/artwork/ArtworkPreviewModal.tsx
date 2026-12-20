import { useEffect, useState } from 'react';
import { Download, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { SavedArtwork } from '../../types';
import { Button } from '../common/Button';

interface ArtworkPreviewModalProps {
  artwork: SavedArtwork | null;
  onClose: () => void;
  onDownload: (title: string, dataUrl: string) => void;
  onDelete: (id: string) => void;
}

export function ArtworkPreviewModal({
  artwork,
  onClose,
  onDownload,
  onDelete,
}: ArtworkPreviewModalProps) {
  const { language, t } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  const formattedDate = new Date(artwork.createdAt).toLocaleDateString(
    language === 'hi' ? 'hi-IN' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-preview-title"
      data-testid="artwork-preview-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-line rounded-[2rem] shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-line">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-sky-deep">
              {t.artworkPage.modeLabels[artwork.mode]} · {t.artworkPage.createdLabel} {formattedDate}
            </p>
            <h2
              id="artwork-preview-title"
              className="font-display text-2xl font-bold text-ink truncate mt-0.5"
            >
              {artwork.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.aria.closePreview}
            className="w-11 h-11 rounded-xl border border-line bg-paper-warm text-ink flex items-center justify-center hover:bg-line/50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Full-size Artwork Display */}
        <div className="p-4 sm:p-6 bg-paper-warm/60">
          <div className="bg-white border border-line rounded-2xl p-3 aspect-[4/3] flex items-center justify-center">
            <img
              src={artwork.dataUrl}
              alt={artwork.title}
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-5 border-t border-line">
          {confirmDelete ? (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-coral-soft/60 border border-coral/25 rounded-2xl px-4 py-3">
              <p className="text-sm font-semibold text-coral">{t.artworkPage.confirmDelete}</p>
              <div className="flex items-center gap-2">
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    onDelete(artwork.id);
                    onClose();
                  }}
                >
                  {t.common.delete}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setConfirmDelete(false)}
                >
                  {t.artworkPage.cancel}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onDownload(artwork.title, artwork.dataUrl)}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{t.common.download}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmDelete(true)}
                >
                  <Trash2 className="w-4 h-4 text-coral" aria-hidden="true" />
                  <span>{t.common.delete}</span>
                </Button>
              </div>
              <Button variant="secondary" size="sm" onClick={onClose}>
                {t.artworkPage.closePreview}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
