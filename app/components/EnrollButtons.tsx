"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "./StoreContext";

const blue =
  "block w-full cursor-pointer rounded-lg bg-blue-600 py-3 text-center font-medium text-white hover:bg-blue-700";
const white =
  "block w-full cursor-pointer rounded-lg border border-gray-300 py-3 text-center font-medium hover:bg-gray-50";

export default function EnrollButtons({ courseId }: { courseId: number }) {
  const router = useRouter();
  const { cart, enrolled, addToCart } = useStore();

  if (enrolled.includes(courseId)) {
    return (
      <div className="mt-6 space-y-3">
        <p className="rounded-lg bg-green-50 py-3 text-center font-medium text-green-800">You are enrolled</p>
        <a href="#lessons" className={blue}>
          Go to Lessons
        </a>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-3">
      <button
        className={blue}
        onClick={() => {
          addToCart(courseId);
          router.push("/cart");
        }}
      >
        Enroll Now
      </button>
      {cart.includes(courseId) ? (
        <Link href="/cart" className={white}>
          In your cart. View cart
        </Link>
      ) : (
        <button className={white} onClick={() => addToCart(courseId)}>
          Add to Cart
        </button>
      )}
    </div>
  );
}
