import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  Facebook: <path d="M13.6 21v-7.9h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.7v3.1h2.7V21Z" />,
  X: <path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2.2 3h6.2l4.3 5.7Zm-1.1 16.2h1.7L7.6 4.7H5.8Z" />,
  LinkedIn: <path d="M6.9 8.8v11.4H3.1V8.8ZM5 3.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Zm4.2 5.6h3.6v1.6c.5-1 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.7v6h-3.8v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8v5.4H9.2Z" />,
};

export function SocialIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      {paths[name]}
    </svg>
  );
}
