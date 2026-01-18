import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertWaitlistEntrySchema } from "@shared/schema";
import { useWaitlist } from "@/hooks/use-waitlist";
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function WaitlistForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutate, isPending } = useWaitlist();

  const form = useForm({
    resolver: zodResolver(insertWaitlistEntrySchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: { email: string }) => {
    mutate(data, {
      onSuccess: () => setIsSuccess(true),
    });
  };

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center shadow-lg shadow-green-900/5"
          >
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-green-800 mb-1 font-display">You're on the list!</h3>
            <p className="text-green-700">We'll let you know as soon as FocusPass is ready.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="flex-1">
              <input
                {...form.register("email")}
                placeholder="Email me when it is ready"
                className="w-full px-6 py-4 rounded-xl border-2 border-transparent bg-white shadow-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
              />
              {form.formState.errors.email && (
                <p className="text-red-500 text-sm mt-2 ml-2 font-medium">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isPending}
              className="px-8 py-4 rounded-xl font-bold text-white bg-gray-900 hover:bg-gray-800 active:scale-95 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Join Waitlist <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
