"use client";

import { useRef, type ReactNode } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";

export function ScphTeamProfile({
  name,
  role,
  email,
  bio,
  children,
}: {
  name: string;
  role?: string | null;
  email?: string | null;
  bio: string[];
  children: ReactNode;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <Dialog.Root>
      <Dialog.Trigger className="group flex w-full min-w-0 cursor-pointer flex-col gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-scph-blue">
        {children}
        <span className="font-heading text-base font-semibold leading-snug text-scph-blue-dark wrap-anywhere underline-offset-4 group-hover:underline">
          {name}
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-scph-blue-dark/65" />
        <Dialog.Content
          {...(!role ? { "aria-describedby": undefined } : {})}
          className="fixed inset-x-4 top-1/2 z-[101] mx-auto flex max-h-[calc(100dvh-2rem)] max-w-xl -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white text-scph-blue-dark shadow-xl"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            titleRef.current?.focus({ preventScroll: true });
          }}
        >
          <div className="flex shrink-0 justify-end px-3 pt-3">
            <Dialog.Close
              aria-label="Close profile"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-scph-blue/10 focus-visible:outline-2 focus-visible:outline-scph-blue"
            >
              <X size={21} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-8 sm:px-8">
            <Dialog.Title
              ref={titleRef}
              tabIndex={-1}
              className="font-heading text-2xl font-semibold leading-tight wrap-anywhere focus:outline-none sm:text-3xl"
            >
              {name}
            </Dialog.Title>
            {role ? (
              <Dialog.Description className="mt-2 font-semibold text-scph-dark-green wrap-anywhere">
                {role}
              </Dialog.Description>
            ) : null}
            {email ? (
              <a
                href={`mailto:${email}`}
                className="mt-2 inline-flex min-h-11 items-center text-sm wrap-anywhere underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scph-blue"
              >
                {email}
              </a>
            ) : null}
            {bio.length > 0 ? (
              <div className="mt-5 space-y-3 leading-relaxed text-gray-700 wrap-anywhere">
                {bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
