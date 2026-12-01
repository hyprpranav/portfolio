import React, { useState, useEffect } from 'react';
import { FileText, ExternalLink, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Resume: React.FC<ResumeProps> = ({ isOpen, onClose }) => {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && !contentType.includes('text/html')) {
          setPdfAvailable(true);
        } else {
          setPdfAvailable(false);
        }
      })
      .catch(() => setPdfAvailable(false));
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#040b06]/85 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative w-full max-w-4xl max-h-[92vh] bg-[#07140c] rounded-3xl shadow-2xl border border-[#c4f83e]/30 z-10 flex flex-col overflow-hidden my-auto"
          >
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-[#040b06]">
              <div className="flex items-center space-x-2.5">
                <FileText className="w-5 h-5 text-[#c4f83e]" />
                <h3 id="resume-modal-title" className="font-display font-bold text-white text-base">
                  Harish Pranav S — Curriculum Vitae
                </h3>
              </div>

              <div className="flex items-center space-x-2">
                {pdfAvailable && (
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-[#e2efe5] hover:text-[#c4f83e] hover:bg-white/5 text-xs font-mono flex items-center space-x-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="hidden sm:inline">Open PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-lg text-[#9fc1a9] hover:text-white hover:bg-white/10"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#051009]">
              {pdfAvailable ? (
                <div className="w-full h-[65vh] rounded-xl overflow-hidden border border-white/15 bg-white">
                  <iframe
                    src="/resume.pdf#view=FitH"
                    title="Resume PDF Viewer"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="max-w-xl mx-auto py-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#c4f83e]/15 border border-[#c4f83e]/35 text-[#c4f83e] mx-auto flex items-center justify-center">
                    <AlertCircle className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold text-white">
                      Resume PDF Pending Placement
                    </h4>
                    <p className="text-xs sm:text-sm text-[#c5dccb] leading-relaxed">
                      Place your authentic PDF document in the directory below to enable instant preview and one-click download:
                    </p>
                    <div className="p-3 rounded-xl bg-[#0a2213] border border-[#c4f83e]/25 font-mono text-xs text-[#c4f83e] break-all select-all">
                      public/resume.pdf
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl forest-glass text-left space-y-2.5 text-xs font-mono text-[#e2efe5]/85">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#c4f83e] flex-shrink-0" />
                      <span>Save your file as <code>public/resume.pdf</code></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#c4f83e] flex-shrink-0" />
                      <span>Preview &amp; download activate automatically on Vercel &amp; local Vite</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-[#040b06] flex items-center justify-between">
              <span className="text-xs font-mono text-[#749e82]">
                HARISH PRANAV S // MKCE ECE &apos;28
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-[#0e2818] text-white border border-white/15 font-mono text-xs font-semibold hover:border-[#c4f83e]/50"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
