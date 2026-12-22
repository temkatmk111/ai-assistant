"use client";

import { useRef, useState } from "react";
import { PromptInput } from "./PromptInput";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export const Chatchat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const sendMessage = (prompt: string) => {
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", content: prompt },
    ]);
  };

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] w-full flex-col px-5 py-6 sm:px-8">
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="flex flex-col gap-5">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] ${
                  message.role === "user" ? "ml-auto" : "mr-auto"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
                    AI Assistant
                  </div>
                )}

                <div
                  className={`rounded-2xl px-4 py-3 leading-7 whitespace-pre-wrap ${
                    message.role === "user"
                      ? "bg-teal-700 text-white"
                      : "border border-white/5 bg-[#132726] text-zinc-100"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="mr-auto rounded-2xl bg-[#132726] px-4 py-3 text-zinc-400">
                Thinking...
              </div>
            )}

            <div ref={endRef} />
          </div>
        </div>

        <PromptInput mode="chat" onSend={sendMessage} disabled={isThinking} />
      </div>
    </div>
  );
};
