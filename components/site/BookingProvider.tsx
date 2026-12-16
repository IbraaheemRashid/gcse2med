"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ContactForm } from "@/components/site/ContactForm";
import { bookingUrl, callMinutes } from "@/content/site";
import { Button } from "@/components/ui/Button";

type BookingContextValue = {
  open: (source?: string) => void;
  close: () => void;
  isOpen: boolean;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used inside <BookingProvider>");
  }
  return context;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("unknown");
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const open = useCallback((source = "unknown") => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setSource(source);
    setIsOpen(true);
    // Fire-and-forget funnel event; harmless when analytics is not loaded.
    window.dispatchEvent(
      new CustomEvent("gcse2med:booking-open", { detail: { source } }),
    );
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    lastFocused.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        return;
      }
      // Keep tabbing inside the dialog.
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close]);

  return (
    <BookingContext.Provider value={{ open, close, isOpen }}>
      {children}
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-dialog-title"
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_18px_48px_-16px_rgb(15_23_42_/_0.35)] sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink-200 px-6 py-4">
              <div>
                <h2 id="booking-dialog-title" className="text-lg font-bold">
                  Let’s talk about your child’s next steps
                </h2>
                <p className="mt-1 text-sm text-ink-600">
                  A free {callMinutes} minute call with the team so we can understand your child and whether or not we can support them here.
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  We will give you an action plan to improve grades, and decide together whether we can help.
                </p>
              </div>
              <Button
                ref={closeRef}
                variant="ghost"
                size="sm"
                onClick={close}
                aria-label="Close booking dialog"
                className="shrink-0"
              >
                Close
              </Button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {bookingUrl ? (
                <iframe
                  src={bookingUrl}
                  title="Chat booking calendar"
                  className="h-[70vh] w-full border-0 sm:h-[620px]"
                  loading="lazy"
                />
              ) : (
                <div className="p-4 sm:p-6"><ContactForm consultation source={source} /></div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </BookingContext.Provider>
  );
}
