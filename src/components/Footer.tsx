import { BookOpen, MessagesSquare, Compass, Mail } from "lucide-react";
import { FooterData } from "@/config/portfolioData";

export default function Footer({ data }: { data: FooterData }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[var(--background)] border-t border-[var(--color-ink)]/10 py-12 px-4 relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center gap-6">
        <div className="font-serif text-2xl font-bold text-[var(--color-ink)]/80 mb-2">
          {data.name}
        </div>
        
        <div className="flex items-center justify-center gap-8">
          <a href="#" className="text-[var(--color-ink)]/60 hover:text-[var(--color-imperial)] transition-colors duration-300">
            <BookOpen strokeWidth={1.5} size={24} />
            <span className="sr-only">Thư Viện</span>
          </a>
          <a href="#" className="text-[var(--color-ink)]/60 hover:text-[var(--color-imperial)] transition-colors duration-300">
            <MessagesSquare strokeWidth={1.5} size={24} />
            <span className="sr-only">Đàm Đạo</span>
          </a>
          <a href="#" className="text-[var(--color-ink)]/60 hover:text-[var(--color-imperial)] transition-colors duration-300">
            <Compass strokeWidth={1.5} size={24} />
            <span className="sr-only">Hành Trình</span>
          </a>
          <a href="#" className="text-[var(--color-ink)]/60 hover:text-[var(--color-imperial)] transition-colors duration-300">
            <Mail strokeWidth={1.5} size={24} />
            <span className="sr-only">Thư Tín</span>
          </a>
        </div>

        <div className="mt-4 flex flex-col items-center justify-center text-[var(--color-ink)]/50 font-sans text-sm tracking-wider">
          <p>{data.message}</p>
          <p className="mt-2 font-serif italic text-xs">&copy; {currentYear} {data.name}. Cẩn bút.</p>
        </div>
      </div>
    </footer>
  );
}
