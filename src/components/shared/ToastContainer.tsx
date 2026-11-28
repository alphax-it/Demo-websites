"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import type { StoreId } from "@/types/store";

const STORE_TOAST_THEMES: Record<StoreId | "alphax", string> = {
  alphax: "bg-neutral-950 text-white border-neutral-800",
  cakes: "bg-[#482C24] text-[#FFF8F0] border-[#D9A5A5]/40",
  silks: "bg-[#651C32] text-[#FAF6ED] border-[#B08D57]/50",
  gifts: "bg-[#49354F] text-[#FFFCF7] border-[#E9E2F5]/30",
  furniture: "bg-[#604638] text-[#FAF8F4] border-[#E8DFD1]/30",
  jewellery: "bg-[#123C32] text-[#FAF7F0] border-[#C5A46D]/40",
  electronics: "bg-[#181818] text-white border-[#3158D4]/50",
  sports: "bg-[#171717] text-[#F5F4EF] border-[#C95C28]/50",
};

export function ToastContainer() {
  const { toasts, dismissToast } = useEcommerceStore();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-xl backdrop-blur-md ${STORE_TOAST_THEMES[toast.storeId]}`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 opacity-90" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-tight">{toast.title}</p>
              {toast.description && (
                <p className="text-xs opacity-80 mt-0.5 truncate">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
