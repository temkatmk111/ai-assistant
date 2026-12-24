"use client"
import { PromptInput, Welcome } from "./_components";
import { Chatchat } from "./_components/chat/Chatchat";
import { useWorkPlaceContext } from "./generate-image/_components/WorkPlace";

const Page = () => {
  const { turns } = useWorkPlaceContext();
  if (turns.length === 0) {
    return (
      <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
        <Welcome>
          <PromptInput mode="chat" />
        </Welcome>
      </main>
    );
  } else {
    return (
      <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
        <Chatchat />
      </main>
    );
  }
};

export default Page;
