"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { courses, type Course } from "@/app/data";

type User = { name: string; email: string };

// Everything the site remembers about the visitor, saved in the browser.
type Saved = {
  user: User | null;
  cart: number[]; // ids of the courses in the cart
  enrolled: number[]; // ids of the courses the visitor joined
  done: Record<number, number[]>; // course id -> positions of the finished lessons
};

type StoreType = Saved & {
  loaded: boolean;
  cartCourses: Course[];
  total: number;
  signIn: (user: User) => void;
  signOut: () => void;
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  checkout: () => void;
  toggleLesson: (courseId: number, lesson: number) => void;
};

const KEY = "learnhub";
const empty: Saved = { user: null, cart: [], enrolled: [], done: {} };

const StoreContext = createContext<StoreType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);

  // When the site opens: read the saved data.
  // It must run after the first render, because the server has no localStorage.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setData({ ...empty, ...JSON.parse(saved) });
    } catch {
      // saved data is broken or blocked: start empty
    }
    setLoaded(true);
  }, []);

  // Every time something changes: save it.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {}
  }, [data, loaded]);

  const signIn = (user: User) => setData((prev) => ({ ...prev, user }));
  const signOut = () => setData((prev) => ({ ...prev, user: null }));

  const addToCart = (id: number) =>
    setData((prev) =>
      prev.cart.includes(id) || prev.enrolled.includes(id)
        ? prev
        : { ...prev, cart: [...prev.cart, id] }
    );

  const removeFromCart = (id: number) =>
    setData((prev) => ({ ...prev, cart: prev.cart.filter((item) => item !== id) }));

  // Move everything from the cart to "My courses".
  const checkout = () =>
    setData((prev) => ({
      ...prev,
      enrolled: [...new Set([...prev.enrolled, ...prev.cart])],
      cart: [],
    }));

  const toggleLesson = (courseId: number, lesson: number) =>
    setData((prev) => {
      const old = prev.done[courseId] ?? [];
      const next = old.includes(lesson)
        ? old.filter((item) => item !== lesson)
        : [...old, lesson];
      return { ...prev, done: { ...prev.done, [courseId]: next } };
    });

  const cartCourses = courses.filter((course) => data.cart.includes(course.id));
  const total = cartCourses.reduce((sum, course) => sum + course.price, 0);

  return (
    <StoreContext.Provider
      value={{
        ...data,
        loaded,
        cartCourses,
        total,
        signIn,
        signOut,
        addToCart,
        removeFromCart,
        checkout,
        toggleLesson,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
