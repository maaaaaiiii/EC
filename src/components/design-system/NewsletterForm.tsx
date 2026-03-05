"use client";

import { useState } from "react";

/**
 * NewsletterForm — email subscription form for footer.
 * Extracted as a Client Component to keep the root layout as a Server Component.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="text-xs text-emerald-400" role="status">
        ご登録ありがとうございます。
      </p>
    );
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <label htmlFor="footer-email" className="sr-only">
        メールアドレス
      </label>
      <input
        id="footer-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="メールアドレスを入力"
        className="flex-1 px-3 py-2 text-xs bg-gray-800 text-white border border-gray-600 rounded focus:outline-none focus:border-gray-400 placeholder-gray-500"
      />
      <button
        type="submit"
        className="px-4 py-2 text-xs font-medium bg-white text-gray-900 rounded hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        登録
      </button>
    </form>
  );
}
