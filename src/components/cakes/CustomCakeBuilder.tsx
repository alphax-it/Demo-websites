"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Check, ImagePlus, Sparkles, Upload } from "lucide-react";
import { useEcommerceStore } from "@/store/useEcommerceStore";
import { formatPrice } from "@/lib/format";

const SHAPES = [
  { id: "Round Classic", price: 0, desc: "Timeless single-tier cylinder" },
  { id: "Square Atelier", price: 200, desc: "Crisp architectural edges" },
  { id: "Romantic Heart", price: 250, desc: "Sculpted celebration silhouette" },
  { id: "Two-Tier Grand", price: 1400, desc: "Stacked centerpiece (min 2 kg)" },
];

const FLAVOURS = [
  { id: "Belgian Dark Truffle", price: 200 },
  { id: "Madagascar Vanilla Bean", price: 0 },
  { id: "Raspberry Mascarpone", price: 300 },
  { id: "Persian Rose & Pistachio", price: 350 },
  { id: "Salted Caramel Praline", price: 250 },
];

const WEIGHTS = [
  { label: "500g", base: 1200 },
  { label: "1 kg", base: 2100 },
  { label: "2 kg", base: 3800 },
  { label: "3 kg", base: 5400 },
];

const DECORATIONS = [
  { id: "Smooth Satin Buttercream", price: 0 },
  { id: "Fresh Garden Roses & Gold Leaf", price: 450 },
  { id: "French Macaron Crown", price: 380 },
  { id: "Belgian Chocolate Drip & Curls", price: 320 },
];

export function CustomCakeBuilder() {
  const { addToCart, openDrawer } = useEcommerceStore();

  const [step, setStep] = useState(1);
  const [shape, setShape] = useState(SHAPES[0].id);
  const [flavour, setFlavour] = useState(FLAVOURS[0].id);
  const [weight, setWeight] = useState(WEIGHTS[1].label);
  const [decoration, setDecoration] = useState(DECORATIONS[1].id);
  const [message, setMessage] = useState("");
  const [eggless, setEggless] = useState(true);
  const [deliveryDate, setDeliveryDate] = useState("2026-12-05");
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [referenceName, setReferenceName] = useState<string>("");

  const shapeCost = SHAPES.find((s) => s.id === shape)?.price ?? 0;
  const flavourCost = FLAVOURS.find((f) => f.id === flavour)?.price ?? 0;
  const weightCost = WEIGHTS.find((w) => w.label === weight)?.base ?? 2100;
  const decoCost = DECORATIONS.find((d) => d.id === decoration)?.price ?? 0;
  const egglessCost = eggless ? 100 : 0;

  const estimatedPrice = weightCost + shapeCost + flavourCost + decoCost + egglessCost;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReferenceName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setReferencePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomCake = () => {
    addToCart({
      storeId: "cakes",
      productId: `custom-cake-${Date.now()}`,
      slug: "garden-floral-celebration-cake",
      name: `Bespoke ${shape} Cake`,
      image: referencePreview || "/images/cakes/hero-cake.jpg",
      unitPrice: estimatedPrice,
      quantity: 1,
      options: {
        Shape: shape,
        Flavour: flavour,
        Weight: weight,
        Finish: decoration,
        Eggless: eggless ? "Yes" : "Classic",
        Message: message || "None",
        Delivery: deliveryDate,
      },
    });
    openDrawer("cakes", "cart");
  };

  const STEPS = [
    "Shape",
    "Flavour",
    "Weight",
    "Frosting & Decor",
    "Message",
    "Reference Photo",
    "Delivery Date",
    "Review",
  ];

  return (
    <section id="builder" className="mx-auto max-w-7xl px-6 py-24">
      <div className="rounded-[2rem] border border-[#D9A5A5]/40 bg-[#EDE0D4]/45 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#482C24]/70">
              Interactive Patisserie Studio
            </p>
            <h2 className="mt-2 font-[var(--font-playfair)] text-3xl sm:text-4xl font-semibold text-[#482C24]">
              Custom Cake Builder
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-[#FFF8F0] px-5 py-3 border border-[#D9A5A5]/40">
            <Sparkles className="h-5 w-5 text-[#482C24]" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#482C24]/60">
                Estimated Total
              </p>
              <p className="text-xl font-bold text-[#482C24]">
                {formatPrice(estimatedPrice)}
              </p>
            </div>
          </div>
        </div>

        {/* Step Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const completed = step > num;
            return (
              <button
                key={label}
                onClick={() => setStep(num)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "bg-[#482C24] text-[#FFF8F0]"
                    : completed
                    ? "bg-[#D9A5A5]/40 text-[#482C24]"
                    : "bg-[#FFF8F0] text-[#482C24]/70 hover:bg-[#FFF8F0]/80"
                }`}
              >
                {completed ? <Check className="h-3 w-3" /> : <span>{num}.</span>}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Interactive Step Canvas */}
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-8 rounded-3xl bg-[#FFF8F0] p-6 sm:p-8 border border-[#D9A5A5]/30 min-h-[290px] flex flex-col justify-between"
          >
            <div>
              {step === 1 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    1. Choose Your Cake Shape
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {SHAPES.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setShape(s.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          shape === s.id
                            ? "border-[#482C24] bg-[#EDE0D4]/50 shadow-xs"
                            : "border-[#D9A5A5]/35 hover:border-[#482C24]/50"
                        }`}
                      >
                        <div className="flex justify-between font-semibold text-sm">
                          <span>{s.id}</span>
                          <span>{s.price === 0 ? "Included" : `+${formatPrice(s.price)}`}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#482C24]/70">{s.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    2. Choose Signature Flavour
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {FLAVOURS.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setFlavour(f.id)}
                        className={`rounded-2xl border p-4 text-left flex justify-between items-center transition-all ${
                          flavour === f.id
                            ? "border-[#482C24] bg-[#EDE0D4]/50"
                            : "border-[#D9A5A5]/35 hover:border-[#482C24]/50"
                        }`}
                      >
                        <span className="font-semibold text-sm">{f.id}</span>
                        <span className="text-xs text-[#482C24]/70">
                          {f.price === 0 ? "Base" : `+${formatPrice(f.price)}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    3. Select Weight & Dietary Preference
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {WEIGHTS.map((w) => (
                      <button
                        key={w.label}
                        onClick={() => setWeight(w.label)}
                        className={`rounded-2xl border p-4 text-center transition-all ${
                          weight === w.label
                            ? "border-[#482C24] bg-[#482C24] text-[#FFF8F0]"
                            : "border-[#D9A5A5]/40 hover:border-[#482C24]"
                        }`}
                      >
                        <p className="font-semibold">{w.label}</p>
                        <p className="text-xs opacity-80 mt-1">{formatPrice(w.base)}</p>
                      </button>
                    ))}
                  </div>
                  <label className="inline-flex items-center gap-3 cursor-pointer rounded-xl border border-[#D9A5A5]/40 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={eggless}
                      onChange={(e) => setEggless(e.target.checked)}
                      className="h-4 w-4 accent-[#482C24]"
                    />
                    <span className="text-sm font-medium">
                      100% Eggless Preparation (+₹100)
                    </span>
                  </label>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    4. Select Frosting & Decoration
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {DECORATIONS.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setDecoration(d.id)}
                        className={`rounded-2xl border p-4 text-left flex justify-between items-center transition-all ${
                          decoration === d.id
                            ? "border-[#482C24] bg-[#EDE0D4]/50"
                            : "border-[#D9A5A5]/35 hover:border-[#482C24]/50"
                        }`}
                      >
                        <span className="font-semibold text-sm">{d.id}</span>
                        <span className="text-xs text-[#482C24]/70">
                          {d.price === 0 ? "Included" : `+${formatPrice(d.price)}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-2">
                    5. Personalized Cake Message
                  </h3>
                  <p className="text-xs text-[#482C24]/70 mb-4">
                    Hand-piped in Belgian chocolate or gold calligraphy on a fondant plaque.
                  </p>
                  <input
                    type="text"
                    maxLength={45}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Happy 25th Anniversary, Mom & Dad!"
                    className="w-full rounded-2xl border border-[#D9A5A5]/50 bg-white px-4 py-3 text-sm outline-none focus:border-[#482C24]"
                  />
                  <p className="mt-2 text-right text-xs text-[#482C24]/60">
                    {message.length}/45 characters
                  </p>
                </div>
              )}

              {step === 6 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-2">
                    6. Upload Inspiration / Reference Image
                  </h3>
                  <p className="text-xs text-[#482C24]/70 mb-4">
                    Optional — share a moodboard, color swatch, or sketch for our pastry chefs.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D9A5A5] bg-[#EDE0D4]/30 px-6 py-8 text-center hover:bg-[#EDE0D4]/50 transition-colors w-full sm:w-64">
                      <Upload className="h-6 w-6 mb-2 text-[#482C24]" />
                      <span className="text-xs font-semibold">
                        {referenceName ? "Change Image" : "Upload Reference Photo"}
                      </span>
                      <span className="text-[11px] text-[#482C24]/60 mt-1">
                        PNG or JPG (local preview)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    {referencePreview ? (
                      <div className="relative h-36 w-36 overflow-hidden rounded-2xl border border-[#D9A5A5]/50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={referencePreview}
                          alt="Reference preview"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-[#482C24]/60">
                        <ImagePlus className="h-4 w-4" />
                        <span>No reference uploaded yet</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 7 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-2">
                    7. Select Preferred Delivery Date
                  </h3>
                  <p className="text-xs text-[#482C24]/70 mb-4">
                    Custom creations require at least 24 hours notice for artisanal baking and setting.
                  </p>
                  <div className="relative max-w-xs">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#482C24]/60" />
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full rounded-2xl border border-[#D9A5A5]/50 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#482C24]"
                    />
                  </div>
                </div>
              )}

              {step === 8 && (
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-semibold mb-4">
                    8. Review Your Bespoke Creation
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <p><span className="font-semibold">Shape:</span> {shape}</p>
                    <p><span className="font-semibold">Flavour:</span> {flavour}</p>
                    <p><span className="font-semibold">Weight:</span> {weight} ({eggless ? "Eggless" : "Classic"})</p>
                    <p><span className="font-semibold">Finish:</span> {decoration}</p>
                    <p><span className="font-semibold">Message:</span> {message || "None"}</p>
                    <p><span className="font-semibold">Delivery:</span> {deliveryDate}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#D9A5A5]/30 pt-5">
              <button
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="rounded-full border border-[#482C24]/25 px-5 py-2 text-xs font-medium disabled:opacity-35"
              >
                Previous
              </button>
              {step < 8 ? (
                <button
                  onClick={() => setStep((s) => Math.min(8, s + 1))}
                  className="rounded-full bg-[#482C24] px-6 py-2.5 text-xs font-medium text-[#FFF8F0] hover:bg-[#3A221B]"
                >
                  Next Step
                </button>
              ) : (
                <button
                  onClick={handleAddCustomCake}
                  className="rounded-full bg-[#482C24] px-7 py-2.5 text-xs font-medium text-[#FFF8F0] hover:bg-[#3A221B]"
                >
                  Add Custom Cake • {formatPrice(estimatedPrice)}
                </button>
              )}
            </div>
          </motion.div>

          {/* Live Summary Card */}
          <div className="lg:col-span-4 rounded-3xl bg-[#482C24] p-7 text-[#FFF8F0]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D9A5A5]">
              Live Specification
            </p>
            <h4 className="mt-1 font-[var(--font-playfair)] text-2xl font-semibold">
              {shape}
            </h4>
            <div className="mt-5 space-y-2.5 text-xs text-[#FFF8F0]/80 border-t border-white/15 pt-4">
              <div className="flex justify-between">
                <span>Flavour</span>
                <span className="font-medium text-white">{flavour}</span>
              </div>
              <div className="flex justify-between">
                <span>Weight</span>
                <span className="font-medium text-white">{weight}</span>
              </div>
              <div className="flex justify-between">
                <span>Preparation</span>
                <span className="font-medium text-white">
                  {eggless ? "100% Eggless" : "Classic"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Decoration</span>
                <span className="font-medium text-white text-right max-w-[160px] truncate">
                  {decoration}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Date</span>
                <span className="font-medium text-white">{deliveryDate}</span>
              </div>
            </div>
            <div className="mt-6 border-t border-white/15 pt-4 flex items-center justify-between">
              <span className="text-xs text-[#D9A5A5]">Estimated Price</span>
              <span className="text-2xl font-bold">{formatPrice(estimatedPrice)}</span>
            </div>
            <button
              onClick={handleAddCustomCake}
              className="mt-5 w-full rounded-full bg-[#D9A5A5] py-3 text-xs font-semibold text-[#482C24] hover:bg-[#e4b6b6] transition-colors"
            >
              Add Bespoke Cake to Bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
