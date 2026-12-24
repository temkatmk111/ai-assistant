"use client";

import { useEffect, useRef } from "react";
import { PromptInput } from "./PromptInput";
import { useWorkPlaceContext } from "@/app/generate-image/_components/WorkPlace";

export const Chatchat = () => {
  const { turns, pending } = useWorkPlaceContext();
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pane = messagesRef.current;
    if (pane) {
      pane.scrollTo({ top: pane.scrollHeight, behavior: "smooth" });
    }
  }, [turns, pending]);

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] w-full flex-col px-5 py-6 sm:px-8">
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        <div ref={messagesRef} className="min-h-0 flex-1 overflow-y-auto pb-6">
          <div className="flex flex-col gap-5">
            {turns.map((turn) => (
              <div key={turn.id} className="flex flex-col gap-3">
                <div
                  className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl bg-teal-700 px-4 py-3 leading-7 text-white"
                >
                  {turn.prompt}
                </div>
                {turn.answer && (
                  <div className="mr-auto max-w-[85%]">
                    <div className="mb-2 text-xs text-zinc-400">AI Assistant</div>
                    <div className="whitespace-pre-wrap rounded-2xl border border-white/5 bg-[#132726] px-4 py-3 leading-7 text-zinc-100">
                      {turn.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {pending && (
              <div className="mr-auto rounded-2xl bg-[#132726] px-4 py-3 text-zinc-400">
                Thinking...
              </div>
            )}

          <div className="h-px" />
          </div>
        </div>

        <PromptInput mode="chat" disabled={pending} />
      </div>
    </div>
  );
};