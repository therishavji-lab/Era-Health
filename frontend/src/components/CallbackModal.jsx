import { PhoneCall } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CallbackForm } from "@/components/EnquiryForms";

export default function CallbackModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid="callback-modal"
        data-lenis-prevent
        className="max-h-[92svh] max-w-md overflow-y-auto rounded-2xl border-teal-900/15 bg-porcelain p-0"
      >
        <div className="bg-teal-800 px-7 py-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5 font-serif text-2xl font-medium text-porcelain">
              <PhoneCall className="h-5 w-5 text-brand-green" />
              We'll call you!
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-porcelain/75">
              Leave your details and let us know a convenient time. Our team will get in touch.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="px-7 py-6">{open && <CallbackForm />}</div>
      </DialogContent>
    </Dialog>
  );
}
