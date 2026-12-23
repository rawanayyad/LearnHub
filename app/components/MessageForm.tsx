"use client";

import { useState } from "react";
import Field from "./Field";

type Props = {
  button: string;
  messageLabel: string;
  extra?: { label: string; name: string };
};

// Used in Contact and Become an Instructor.
export default function MessageForm({ button, messageLabel, extra }: Props) {
  const [name, setName] = useState("");

  if (name) {
    return (
      <div role="status" className="py-10 text-center">
        <p className="text-xl font-semibold">Thank you, {name}</p>
        <p className="mt-2 text-gray-600">The form works. This is a demo, so your message was not sent to anyone.</p>
        <button onClick={() => setName("")} className="mt-6 cursor-pointer font-medium text-blue-600 hover:underline">
          Write another message
        </button>
      </div>
    );
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setName(String(form.get("name")).trim() || "friend");
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" autoComplete="name" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
      </div>
      {extra && <Field label={extra.label} name={extra.name} />}
      <div>
        <label htmlFor="message" className="block text-sm font-medium">
          {messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5"
        />
      </div>
      <button className="cursor-pointer rounded-lg bg-blue-600 px-8 py-3 font-medium text-white hover:bg-blue-700">
        {button}
      </button>
    </form>
  );
}
