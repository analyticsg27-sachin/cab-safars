import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export type PolicySection = { title: string; content: string };

export default function PolicyPage({ title, intro, sections, updated = "December 22, 2026" }: {
  title: string; intro: string; sections: PolicySection[]; updated?: string;
}) {
  return (
    <div className="min-h-screen bg-[#0D1117]">
      <div className="border-b border-[#30363D] bg-[#0D1117]/95 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-[#8B949E] hover:text-[#F0F6FC] transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-[#30363D]">/</span>
          <span className="text-sm text-[#F0F6FC]">{title}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#F5A623] flex items-center justify-center">
              <span className="text-[#0D1117] font-bold text-xs">CS</span>
            </div>
            <span className="text-[#8B949E] text-sm">Cab Safars</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#F0F6FC] mb-3">{title}</h1>
          <p className="text-[#8B949E]">Last Updated: {updated}</p>
          <p className="text-[#8B949E] mt-4 text-sm leading-relaxed">{intro}</p>
        </div>

        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.title} className="bg-[#161B22] border border-[#30363D] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#F0F6FC] mb-3">{s.title}</h2>
              <div className="text-[#8B949E] text-sm leading-relaxed whitespace-pre-line">{s.content}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-[#30363D] text-center text-xs text-[#8B949E] flex flex-wrap justify-center gap-x-4 gap-y-2">
          <span>&copy; 2026 Cab Safars</span>
          <Link href="/terms" className="hover:text-[#F0F6FC]">Terms</Link>
          <Link href="/privacy" className="hover:text-[#F0F6FC]">Privacy</Link>
          <Link href="/refund" className="hover:text-[#F0F6FC]">Refund &amp; Cancellation</Link>
          <Link href="/contact" className="hover:text-[#F0F6FC]">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
