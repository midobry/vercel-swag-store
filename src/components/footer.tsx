import { Triangle } from "lucide-react";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-800 bg-black">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6">
        <div className="flex items-center gap-2 text-sm text-neutral-400">
          <Triangle className="h-4 w-4 fill-neutral-400" />
        </div>
        <span>&copy; {YEAR} Vercel Swag Store</span>
      </div>
    </footer>
  );
}