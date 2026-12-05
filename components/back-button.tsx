"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex cursor-pointer items-center gap-2 text-sm font-normal text-[#466163] transition-colors duration-150 hover:text-[#0B1D1E]"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      <span>Back to home</span>
    </button>
  );
}
