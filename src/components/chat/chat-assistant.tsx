"use client";

import { MessageCircleIcon, SendHorizontalIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useChat } from "./use-chat";

const starters = [
  "Which category is a broken phone?",
  "How do I request a pickup?",
  "How is glass recycled?",
  "How can I make less waste at home?",
];

/** Stays mounted, so closing the panel does not lose the conversation. */
export function ChatAssistant() {
  const { messages, state, error, send, retry } = useChat();
  const [draft, setDraft] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const busy = state === "waiting";

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages, state]);

  function submit() {
    if (busy || !draft.trim()) return;
    void send(draft.trim());
    setDraft("");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="lg"
          className="fixed right-4 bottom-4 z-30 shadow-lg max-sm:size-14 max-sm:rounded-full max-sm:p-0 sm:right-6 sm:bottom-6"
        >
          <MessageCircleIcon className="size-5" />
          <span className="max-sm:sr-only">Ask about waste</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b pr-14">
          <SheetTitle className="text-xl">Recycling assistant</SheetTitle>
          <SheetDescription>
            An AI that answers questions about waste and pickups. It can be wrong, and it cannot see
            your account.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto overscroll-contain p-4">
          {messages.length === 0 && (
            <div className="grid gap-2.5">
              <p className="mb-1 text-muted-foreground">Ask your own question, or start with one of these.</p>
              {starters.map((starter) => (
                <Button
                  key={starter}
                  variant="outline"
                  className="h-auto min-h-11 justify-start py-2.5 text-left font-medium whitespace-normal"
                  onClick={() => void send(starter)}
                >
                  {starter}
                </Button>
              ))}
            </div>
          )}
          <ol className="space-y-4" aria-live="polite">
            {messages.map((message, index) => {
              const mine = message.role === "user";
              return (
                <li
                  key={index}
                  className={
                    mine
                      ? "ml-auto w-fit max-w-[85%] rounded-lg bg-forest px-4 py-2.5 text-ground"
                      : "max-w-[92%] border-l-3 border-forest pl-4"
                  }
                >
                  <span className="sr-only">{mine ? "You: " : "Assistant: "}</span>
                  <span className="break-words whitespace-pre-wrap">{message.text}</span>
                </li>
              );
            })}
          </ol>
          {busy && (
            <p role="status" className="mt-4 flex items-center gap-2.5 text-muted-foreground">
              <span aria-hidden="true" className="flex gap-1">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="size-2 animate-pulse rounded-full bg-forest"
                    style={{ animationDelay: `${dot * 200}ms` }}
                  />
                ))}
              </span>
              Writing an answer
            </p>
          )}
          {error && (
            <div role="alert" className="mt-4 rounded-md bg-bad-wash p-3.5 text-bad">
              <p>{error}</p>
              <Button variant="outline" size="sm" className="mt-3 text-ink" onClick={() => void retry()}>
                Try again
              </Button>
            </div>
          )}
          <div ref={end} />
        </div>

        <form
          className="flex items-end gap-2 border-t p-4"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <label htmlFor="chat-message" className="sr-only">
            Your question
          </label>
          <Textarea
            id="chat-message"
            value={draft}
            maxLength={1000}
            rows={1}
            placeholder="Write a question"
            className="max-h-36 min-h-11 resize-none"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
              event.preventDefault();
              submit();
            }}
          />
          <Button type="submit" size="icon" aria-label="Send" disabled={busy || !draft.trim()}>
            <SendHorizontalIcon />
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
