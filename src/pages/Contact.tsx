import { useState, FormEvent } from "react";
import ConceptBadge from "../components/common/ConceptBadge";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Contact = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSent(true);
      setSubject("");
      setMessage("");
      setTimeout(() => setIsSent(false), 3000);
    }, 500);
  };

  return (
    <div className="max-w-[800px] mx-auto px-8 pb-20">
      <header className="pt-24 pb-16 text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-3">
            <ConceptBadge concept="form" label="Form Handling" />
            <ConceptBadge concept="state" label="State Management" />
          </div>
        </div>
        <h1 className="bg-gradient-to-r from-white to-[#94a3b8] bg-clip-text text-transparent mb-4 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">Get in Touch</h1>
        <p className="text-[#94a3b8] max-w-[600px] mx-auto text-lg">
          A demonstration of advanced form handling, validation, and real-time state updates.
        </p>
      </header>

      <section className="mb-16">
        <div className="bg-[#0f172a] border border-white/10 rounded-[24px] p-10 shadow-2xl relative overflow-hidden">
          {isSent && (
            <div className="absolute top-0 left-0 right-0 p-4 bg-emerald-500/20 border-b border-emerald-500/20 text-emerald-400 text-center font-bold animate-in fade-in slide-in-from-top-4">
              ✓ Message sent successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-8 pt-4">
            <Input
              label="Subject"
              placeholder="What is this about?"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">Message</label>
              <textarea
                className="w-full bg-[#020617] border border-white/10 text-white p-4 rounded-xl outline-none transition-all duration-300 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 placeholder:text-[#475569] min-h-[150px] resize-y"
                placeholder="Your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="pt-4 border-t border-white/5">
              <Button
                label="Send Message"
                type="submit"
                variant="primary"
                fullWidth
                disabled={!subject || !message}
              />
            </div>
          </form>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">Contact Information</h2>
        <p className="text-[#94a3b8] leading-relaxed">
          For real inquiries, please reach out via our official support channels.
          This page serves as a demonstration of form validation and state-based feedback.
        </p>
      </section>
    </div>
  );
};

export default Contact;
