"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import Field from "./Field";
import { useStore } from "./StoreContext";

// One form for both pages: Sign In and Sign Up.
export default function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const router = useRouter();
  const { signIn } = useStore();
  const isRegister = mode === "register";
  const query = next === "cart" ? "?next=cart" : "";

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    // Sign In has no name field, so use the first part of the email.
    const name = String(form.get("name") ?? "").trim() || email.split("@")[0];
    // The password is never saved. A real login needs a backend.
    signIn({ name, email });
    router.push(next === "cart" ? "/cart" : "/my-courses");
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="mx-auto flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white">
          <BookOpen className="size-7" />
        </span>
        <h1 className="mt-4 text-center text-2xl font-bold">
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-3 rounded-lg bg-blue-50 px-4 py-3 text-center text-sm text-blue-900">
          This is a demo. Your account stays in this browser only, so don&apos;t use a real password.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-5">
          {isRegister && <Field label="Full name" name="name" autoComplete="name" />}
          <Field label="Email" name="email" type="email" autoComplete="email" />
          <Field
            label="Password"
            name="password"
            type="password"
            minLength={6}
            autoComplete="off"
            placeholder="At least 6 characters"
          />
          <button className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700">
            {isRegister ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          {isRegister ? "Already have an account?" : "New to LearnHub?"}{" "}
          <Link
            href={(isRegister ? "/login" : "/register") + query}
            className="font-medium text-blue-600 hover:underline"
          >
            {isRegister ? "Sign In" : "Sign Up"}
          </Link>
        </p>
      </div>
    </div>
  );
}
