import React, { ReactNode, useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-[#020617]/90 backdrop-blur-md flex items-center justify-center z-[2000] p-6 animate-[fadeIn_0.2s_ease-out]" 
      onClick={onClose}
    >
      <div 
        className="w-full max-w-[500px] bg-[#0f172a] border border-white/10 rounded-[24px] p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] animate-[slideUp_0.3s_cubic-bezier(0.4,0,0.2,1)]" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            {title}
          </h2>
          <button 
            className="text-[#94a3b8] hover:text-white text-3xl leading-none transition-colors" 
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
