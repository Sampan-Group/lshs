"use client";

import { useModal } from "@/app/context/ModalContext";
import BrochureRequestCard from "./BrochureRequestCard";

export default function BrochureModal() {
  const { modalType, closeModal } = useModal();

  if (!modalType) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 opacity-100">
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-md"
        onClick={closeModal}
      />
      <BrochureRequestCard
        key={modalType}
        modalType={modalType}
        variant="modal"
        onClose={closeModal}
      />
    </div>
  );
}
