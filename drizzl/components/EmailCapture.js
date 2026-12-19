"use client";

import { useState } from "react";

// Stub form: nothing is sent anywhere. TODO_CONTENT: connect to an email tool.
export default function EmailCapture() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className="rounded-2xl bg-ink/10 px-5 py-4 text-base font-medium">
        You are on the list. (Mockup: nothing was sent or saved.)
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="email" className="sr-only">
        Email address
      </label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-full border border-ink/25 bg-paper px-5 py-3 text-base text-ink placeholder:text-storm-500"
      />
      <button
        type="submit"
        className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-storm-700"
      >
        Join the list
      </button>
    </form>
  );
}
