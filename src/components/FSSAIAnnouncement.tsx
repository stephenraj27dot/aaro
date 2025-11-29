import { ShieldCheck } from "lucide-react";

const FSSAIAnnouncement = () => {
  return (
    <section aria-label="FSSAI Certified" className="w-full border-b bg-primary/5 dark:bg-primary/10">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 bg-primary/15 text-primary">
            <span className="inline-flex w-7 h-7 rounded-full bg-primary text-primary-foreground items-center justify-center ring-2 ring-primary/30">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <span className="font-semibold tracking-wide">FSSAI Certified</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default FSSAIAnnouncement;
