"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { SAMPLE_COUPONS, useEcommerceStore } from "@/store/useEcommerceStore";
import { STORE_BRANDS } from "@/config/brands";
import { formatPrice } from "@/lib/format";

export function StoreDrawer() {
  const {
    activeDrawer,
    closeDrawer,
    openDrawer,
    carts,
    wishlists,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    addToCart,
    pushToast,
  } = useEcommerceStore();

  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("2026-12-05");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  if (!activeDrawer) return null;

  const { storeId, type } = activeDrawer;
  const brand = STORE_BRANDS[storeId];
  const theme = brand.theme;
  const cartItems = carts[storeId] || [];
  const wishlistItems = wishlists[storeId] || [];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const couponObj = appliedCoupon ? SAMPLE_COUPONS[appliedCoupon] : null;
  const discountAmount = couponObj
    ? Math.round((subtotal * couponObj.discountPercent) / 100)
    : 0;
  const deliveryFee = subtotal === 0 || subtotal >= 2000 ? 0 : 149;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (SAMPLE_COUPONS[code]) {
      setAppliedCoupon(code);
      pushToast({
        storeId,
        title: `Coupon ${code} applied`,
        description: SAMPLE_COUPONS[code].label,
      });
    } else {
      pushToast({
        storeId,
        title: "Try ALPHAX10 or WELCOME15",
        description: "Sample demo coupon codes available.",
      });
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `AX-${storeId.toUpperCase()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;
    clearCart(storeId);
    // Clear transient contact fields rather than persisting them
    const snapshotName = customerName;
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setCustomerAddress("");
    setAppliedCoupon(null);
    setCouponInput("");
    setOrderPlacedId(`${orderId}::${snapshotName || "Guest"}`);
    pushToast({
      storeId,
      title: "Demo order confirmed",
      description: `Order ${orderId} simulated (no real payment processed).`,
    });
  };

  const resetAndClose = () => {
    setOrderPlacedId(null);
    closeDrawer();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        />

        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className={`relative z-10 flex h-full w-full max-w-md flex-col shadow-2xl ${theme.bg} ${theme.text} ${theme.bodyFont}`}
        >
          {/* Header */}
          <div className={`flex items-center justify-between border-b px-6 py-5 ${theme.border}`}>
            <div>
              <p className={`text-xs uppercase tracking-[0.18em] ${theme.muted}`}>
                {brand.name}
              </p>
              <h2 className={`text-2xl font-semibold ${theme.headingFont}`}>
                {type === "cart" &&
                  `Your Bag (${cartItems.reduce((a, b) => a + b.quantity, 0)})`}
                {type === "wishlist" && `Saved Pieces (${wishlistItems.length})`}
                {type === "checkout" && "Express Demo Checkout"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {type !== "wishlist" && (
                <button
                  onClick={() => openDrawer(storeId, "wishlist")}
                  className="rounded-full p-2 transition-colors hover:bg-black/5"
                  title="View Wishlist"
                >
                  <Heart className="h-5 w-5" />
                </button>
              )}
              {type !== "cart" && (
                <button
                  onClick={() => {
                    setOrderPlacedId(null);
                    openDrawer(storeId, "cart");
                  }}
                  className="rounded-full p-2 transition-colors hover:bg-black/5"
                  title="View Bag"
                >
                  <ShoppingBag className="h-5 w-5" />
                </button>
              )}
              <button
                onClick={resetAndClose}
                className="rounded-full p-2 transition-colors hover:bg-black/5"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {type === "cart" && (
              <>
                {cartItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-12">
                    <ShoppingBag className="h-12 w-12 opacity-25 mb-4" />
                    <p className={`text-xl font-medium ${theme.headingFont}`}>
                      Your {brand.name} bag is empty
                    </p>
                    <p className={`mt-2 text-sm max-w-xs ${theme.muted}`}>
                      Explore our curated collection and add items to test the store-isolated bag and checkout.
                    </p>
                    <button
                      onClick={resetAndClose}
                      className={`mt-6 rounded-full px-6 py-2.5 text-sm font-medium transition-colors ${theme.accent} ${theme.accentText}`}
                    >
                      Continue Exploring
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className={`rounded-xl p-3 text-xs flex items-center gap-2 ${theme.surface}`}>
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span>{theme.shippingNote}</span>
                    </div>

                    {cartItems.map((item) => (
                      <div
                        key={item.cartItemId}
                        className={`flex gap-4 rounded-2xl border p-3.5 ${theme.border} bg-white/60`}
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-black/5">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/${storeId}/product/${item.slug}`}
                              onClick={resetAndClose}
                              className="text-sm font-semibold leading-snug hover:underline line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(storeId, item.cartItemId)}
                              className="opacity-50 hover:opacity-100 transition-opacity"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className={`mt-1 space-y-0.5 text-xs ${theme.muted}`}>
                            {Object.entries(item.options).map(([key, val]) =>
                              val ? (
                                <p key={key} className="truncate">
                                  <span className="font-medium">{key}:</span> {val}
                                </p>
                              ) : null
                            )}
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className={`inline-flex items-center rounded-full border ${theme.border}`}>
                              <button
                                onClick={() =>
                                  updateQuantity(storeId, item.cartItemId, item.quantity - 1)
                                }
                                className="p-1.5 hover:bg-black/5 rounded-l-full"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(storeId, item.cartItemId, item.quantity + 1)
                                }
                                className="p-1.5 hover:bg-black/5 rounded-r-full"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold">
                              {formatPrice(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {type === "wishlist" && (
              <>
                {wishlistItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-12">
                    <Heart className="h-12 w-12 opacity-25 mb-4" />
                    <p className={`text-xl font-medium ${theme.headingFont}`}>
                      No saved items yet
                    </p>
                    <p className={`mt-2 text-sm max-w-xs ${theme.muted}`}>
                      Tap the heart icon on any product in {brand.name} to save it here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {wishlistItems.map((item) => (
                      <div
                        key={item.productId}
                        className={`flex gap-4 rounded-2xl border p-3.5 ${theme.border} bg-white/60`}
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                            {item.category}
                          </p>
                          <Link
                            href={`/${storeId}/product/${item.slug}`}
                            onClick={resetAndClose}
                            className="text-sm font-semibold hover:underline line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-sm font-semibold">
                            {formatPrice(item.price)}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2">
                            <button
                              onClick={() => {
                                addToCart({
                                  storeId,
                                  productId: item.productId,
                                  slug: item.slug,
                                  name: item.name,
                                  image: item.image,
                                  unitPrice: item.price,
                                  quantity: 1,
                                  options: { Edition: "Standard" },
                                });
                                openDrawer(storeId, "cart");
                              }}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${theme.accent} ${theme.accentText}`}
                            >
                              Move to Bag
                            </button>
                            <button
                              onClick={() => toggleWishlist(item)}
                              className="text-xs underline opacity-65 hover:opacity-100"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {type === "checkout" && (
              <>
                {orderPlacedId ? (
                  <div className="flex flex-col items-center justify-center text-center py-10">
                    <div className={`mb-4 rounded-full p-4 ${theme.surface}`}>
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <p className={`text-xs uppercase tracking-[0.2em] ${theme.muted}`}>
                      Demo Order Confirmed
                    </p>
                    <h3 className={`mt-2 text-3xl font-semibold ${theme.headingFont}`}>
                      Thank you, {orderPlacedId.split("::")[1]}
                    </h3>
                    <p className={`mt-2 text-sm ${theme.muted}`}>
                      Reference ID:{" "}
                      <span className="font-mono font-semibold">
                        {orderPlacedId.split("::")[0]}
                      </span>
                    </p>
                    <div className={`mt-6 w-full rounded-2xl p-4 text-left text-xs space-y-1.5 ${theme.surface}`}>
                      <p className="font-semibold">Demonstration Notice</p>
                      <p className={theme.muted}>
                        No real payment or order was processed, and your contact details were not saved or transmitted.
                      </p>
                    </div>
                    <button
                      onClick={resetAndClose}
                      className={`mt-6 w-full rounded-full py-3 text-sm font-medium ${theme.accent} ${theme.accentText}`}
                    >
                      Return to {brand.name}
                    </button>
                  </div>
                ) : (
                  <form id="demo-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className={`rounded-xl p-3.5 text-xs flex items-start gap-2.5 ${theme.surface}`}>
                      <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>
                        Demo Checkout — no real payment or personal data is processed or stored.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1">Full Name</label>
                      <input
                        required
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">Email</label>
                        <input
                          required
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="demo@example.com"
                          className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Phone</label>
                        <input
                          required
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="Sample phone"
                          className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-medium mb-1">Delivery Date</label>
                        <input
                          type="date"
                          value={deliveryDate}
                          onChange={(e) => setDeliveryDate(e.target.value)}
                          className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-medium mb-1">Mock Payment</label>
                        <select
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value as "upi" | "card" | "cod")
                          }
                          className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                        >
                          <option value="upi">UPI Demo (Simulated)</option>
                          <option value="card">Card Demo (Simulated)</option>
                          <option value="cod">Pay on Delivery (Demo)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1">Shipping Address</label>
                      <textarea
                        required
                        rows={2}
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="42 Demo Street, Bengaluru"
                        className={`w-full rounded-xl border px-3.5 py-2 text-sm bg-white/80 outline-none ${theme.border}`}
                      />
                    </div>

                    {/* Sample Coupon */}
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-2.5 h-3.5 w-3.5 opacity-50" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Coupon: ALPHAX10 or WELCOME15"
                          className={`w-full rounded-xl border pl-8 pr-3 py-2 text-xs bg-white/80 outline-none ${theme.border}`}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${theme.border}`}
                      >
                        Apply
                      </button>
                    </div>

                    <div className={`rounded-2xl border p-4 space-y-1.5 text-xs ${theme.border} bg-white/60`}>
                      <div className="flex justify-between">
                        <span className={theme.muted}>Items ({cartItems.length})</span>
                        <span>{formatPrice(subtotal)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-emerald-700 font-medium">
                          <span>Coupon ({appliedCoupon})</span>
                          <span>-{formatPrice(discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className={theme.muted}>Delivery Charges</span>
                        <span>{deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)}</span>
                      </div>
                      <div className={`flex justify-between border-t pt-2 text-sm font-semibold ${theme.border}`}>
                        <span>Total Payable (Demo)</span>
                        <span>{formatPrice(total)}</span>
                      </div>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          {type === "cart" && cartItems.length > 0 && (
            <div className={`border-t p-6 space-y-3 ${theme.border}`}>
              <div className="flex items-center justify-between text-sm">
                <span className={theme.muted}>Subtotal</span>
                <span className="text-lg font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <button
                onClick={() => openDrawer(storeId, "checkout")}
                className={`w-full flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium transition-colors ${theme.accent} ${theme.accentText}`}
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {type === "checkout" && !orderPlacedId && (
            <div className={`border-t p-6 flex gap-3 ${theme.border}`}>
              <button
                type="button"
                onClick={() => openDrawer(storeId, "cart")}
                className={`rounded-full border px-5 py-3 text-sm font-medium ${theme.border}`}
              >
                Back
              </button>
              <button
                type="submit"
                form="demo-checkout-form"
                className={`flex-1 rounded-full py-3 text-sm font-medium transition-colors ${theme.accent} ${theme.accentText}`}
              >
                Place Demo Order • {formatPrice(total)}
              </button>
            </div>
          )}
        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
