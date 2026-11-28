"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, X } from "lucide-react";
import { ALPHAX_CONTACT, ALL_BRANDS_LIST } from "@/config/brands";
import { useEcommerceStore } from "@/store/useEcommerceStore";

export function ClientEnquiryModal() {
  const { enquiryModalOpen, closeEnquiryModal, enquiryDefaultStore, pushToast } =
    useEcommerceStore();

  const defaultCategory =
    ALL_BRANDS_LIST.find((b) => b.id === enquiryDefaultStore)?.category ??
    "Cake & Bakery";

  const [businessName, setBusinessName] = useState("");
  const [customCategory, setCustomCategory] = useState<string | null>(null);
  const category = customCategory ?? defaultCategory;
  const [contactNumber, setContactNumber] = useState("");
  const [requirements, setRequirements] = useState("");
  const [budget, setBudget] = useState("₹25,000 – ₹50,000");
  const [submitted, setSubmitted] = useState(false);

  if (!enquiryModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    pushToast({
      storeId: "alphax",
      title: "Enquiry prepared (Demo)",
      description: `Reach us directly at ${ALPHAX_CONTACT.email}.`,
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello AlphaX IT Solutions, I saw the AlphaX Showcase (${category} demo) and would like a website for ${
      businessName || "my business"
    }. Budget: ${budget}. Requirements: ${requirements || "Custom e-commerce storefront"}.`
  );

  const mailtoHref = `mailto:${ALPHAX_CONTACT.email}?subject=${encodeURIComponent(
    `Website Enquiry: ${businessName || category}`
  )}&body=${whatsappMessage}`;

  const whatsappHref = ALPHAX_CONTACT.whatsappNumber
    ? `https://wa.me/${ALPHAX_CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${whatsappMessage}`
    : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeEnquiryModal}
          className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative z-10 w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 text-neutral-900 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                {ALPHAX_CONTACT.company}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Build Your Digital Storefront
              </h2>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                closeEnquiryModal();
              }}
              className="rounded-full p-2 hover:bg-neutral-100"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-3" />
              <h3 className="text-xl font-semibold">Enquiry Ready!</h3>
              <p className="mt-2 text-sm text-neutral-600 max-w-sm mx-auto">
                Since AlphaX Showcase is a frontend-only demo, send your brief directly via email{whatsappHref ? " or WhatsApp" : ""} below.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold text-white hover:bg-neutral-800"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send via Email</span>
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-6 py-3 text-xs font-semibold hover:border-neutral-950"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Business Name
                  </label>
                  <input
                    required
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Studio Aura"
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Retail Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  >
                    {ALL_BRANDS_LIST.map((b) => (
                      <option key={b.id} value={b.category}>
                        {b.category}
                      </option>
                    ))}
                    <option value="Custom Retail Brand">Custom Retail Brand</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Contact Number / Email
                  </label>
                  <input
                    required
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Phone or email"
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Estimated Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  >
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000 – ₹2,50,000</option>
                    <option>Enterprise Custom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Project Requirements
                </label>
                <textarea
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Tell us about your products, customizers, or timeline..."
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-neutral-950 py-3 text-xs font-semibold text-white hover:bg-neutral-800"
                >
                  Prepare Project Enquiry
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-300 px-5 py-3 text-xs font-semibold hover:border-neutral-950"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Directly</span>
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
