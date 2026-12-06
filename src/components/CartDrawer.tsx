import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { SushiDish } from '../data/sushiMenu';

export interface CartItem {
  dish: SushiDish;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

type FulfillmentMode = 'delivery' | 'pickup';
type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');
  const [step, setStep] = useState<DrawerStep>('bag');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [kitchenNote, setKitchenNote] = useState('');
  const [formError, setFormError] = useState('');
  const [orderReference, setOrderReference] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );
  const freeDeliveryThreshold = 85;
  const qualifiesFreeDelivery = subtotal >= freeDeliveryThreshold;
  const deliveryFee =
    fulfillment === 'delivery' && items.length > 0 && !qualifiesFreeDelivery
      ? 9
      : 0;
  const tax = subtotal * 0.08625;
  const total = subtotal + deliveryFee + tax;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please provide your full name and phone number.');
      return;
    }
    if (
      fulfillment === 'delivery' &&
      (!deliveryAddress.trim() || !postalCode.trim())
    ) {
      setFormError('Please enter your street address and postal code for courier delivery.');
      return;
    }

    setFormError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setOrderReference(`KS-${randomNum}`);
    setConfirmedTotal(total);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order Bag"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-md bg-[#141311] border-l border-[#2A2824] flex flex-col h-full"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#2A2824] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setStep('bag');
                    }}
                    aria-label="Return to Order Bag"
                    className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#22201D] text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-display text-2xl font-medium text-[#F3EFE6]">
                  {step === 'bag' && 'Order Bag'}
                  {step === 'checkout' && 'Courier & Confirmation'}
                  {step === 'confirmed' && 'Kitchen Receipt'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Order Bag"
                className="w-10 h-10 flex items-center justify-center rounded hover:bg-[#22201D] text-[#B5AFA4] hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === 'confirmed' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 space-y-6"
                >
                  <div className="flex items-center gap-3 text-[#65A383]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold tracking-wide">
                      Order {orderReference} Confirmed — Preparing in Kitchen
                    </span>
                  </div>

                  <p className="text-sm text-[#B5AFA4] leading-relaxed">
                    Thank you, <strong className="text-[#F3EFE6]">{customerName}</strong>. Our
                    itamae team has received your order and will glaze each piece just prior to{' '}
                    {fulfillment === 'delivery' ? 'insulated courier dispatch' : 'counter pickup'}.
                  </p>

                  <div className="p-5 bg-[#1B1A17] border border-[#2A2824] rounded-lg space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#8D877D]">Order Reference</span>
                      <span className="font-semibold text-[#F3EFE6] tabular-nums">
                        {orderReference}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8D877D]">Fulfillment</span>
                      <span className="text-[#F3EFE6]">
                        {fulfillment === 'delivery'
                          ? 'Chilled Courier (35–45 min)'
                          : 'Counter Pickup (20–25 min)'}
                      </span>
                    </div>
                    {fulfillment === 'delivery' && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8D877D] shrink-0">Destination</span>
                        <span className="text-[#F3EFE6] text-right">
                          {deliveryAddress}, {postalCode}
                        </span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-[#2A2824] flex justify-between font-semibold">
                      <span className="text-[#F3EFE6]">Total Paid at Hand-Off</span>
                      <span className="text-[#F3EFE6] tabular-nums">
                        ${confirmedTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full h-11 bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors cursor-pointer"
                  >
                    Return to Menu
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-display text-2xl text-[#F3EFE6] mb-2">
                    Your order bag is empty
                  </p>
                  <p className="text-sm text-[#B5AFA4] max-w-xs mb-6">
                    Select seasonal nigiri, aged sashimi, or a cedarwood omakase box from the menu.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2.5 min-h-[40px] bg-[#23211E] hover:bg-[#C84B31] text-[#F3EFE6] text-xs font-semibold border border-[#34312C] hover:border-[#C84B31] rounded transition-colors cursor-pointer"
                  >
                    Browse Seasonal Menu
                  </button>
                </div>
              ) : step === 'bag' ? (
                <div className="space-y-6">
                  {/* Fulfillment Mode Selector */}
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#1B1A17] border border-[#2A2824] rounded">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[#282622] text-[#F3EFE6]'
                          : 'text-[#B5AFA4] hover:text-[#F3EFE6]'
                      }`}
                    >
                      Chilled Courier
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[#282622] text-[#F3EFE6]'
                          : 'text-[#B5AFA4] hover:text-[#F3EFE6]'
                      }`}
                    >
                      Counter Pickup
                    </button>
                  </div>

                  {/* Complimentary Delivery Threshold */}
                  {fulfillment === 'delivery' && (
                    <div className="p-3.5 bg-[#1B1A17] border border-[#2A2824] rounded text-xs">
                      {qualifiesFreeDelivery ? (
                        <p className="text-[#E5E0D5]">
                          Complimentary insulated courier delivery unlocked.
                        </p>
                      ) : (
                        <p className="text-[#B5AFA4] tabular-nums">
                          Add{' '}
                          <span className="text-[#F3EFE6] font-semibold">
                            ${(freeDeliveryThreshold - subtotal).toFixed(2)}
                          </span>{' '}
                          more for complimentary chilled courier delivery.
                        </p>
                      )}
                      <div className="mt-2.5 h-1 w-full bg-[#2A2824] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C84B31] transition-all duration-300"
                          style={{
                            width: `${Math.min(
                              100,
                              (subtotal / freeDeliveryThreshold) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Line Items */}
                  <ul className="divide-y divide-[#24221E]">
                    {items.map(({ dish, quantity }) => (
                      <li key={dish.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-[#F3EFE6]">
                            {dish.name}
                          </h3>
                          <p className="text-xs text-[#8D877D] mt-0.5 tabular-nums">
                            {dish.pieces} · ${dish.price} each
                          </p>

                          <div className="mt-3 flex items-center gap-3">
                            <div className="inline-flex items-center border border-[#2A2824] rounded bg-[#1B1A17]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(dish.id, -1)}
                                aria-label={`Decrease quantity of ${dish.name}`}
                                className="w-8 h-8 flex items-center justify-center text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-[#F3EFE6] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(dish.id, 1)}
                                aria-label={`Increase quantity of ${dish.name}`}
                                className="w-8 h-8 flex items-center justify-center text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(dish.id)}
                              aria-label={`Remove ${dish.name}`}
                              className="p-1.5 text-[#7E786E] hover:text-[#C84B31] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <span className="text-sm font-semibold text-[#F3EFE6] tabular-nums">
                          ${(dish.price * quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* Checkout Verification Form */
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="p-3.5 bg-[#1B1A17] border border-[#2A2824] rounded text-xs text-[#B5AFA4] leading-relaxed">
                    Pay via card or Cash on Delivery upon insulated hand-off. Verify your contact
                    details below for kitchen dispatch.
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Sora Watanabe"
                      className="w-full h-11 px-3.5 bg-[#1B1A17] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                    >
                      Mobile Phone
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(415) 555-0194"
                      className="w-full h-11 px-3.5 bg-[#1B1A17] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                    />
                  </div>

                  {fulfillment === 'delivery' && (
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2">
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          Street Address
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="742 Pine Street, Apt 4B"
                          className="w-full h-11 px-3.5 bg-[#1B1A17] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-postal"
                          className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          Postal Code
                        </label>
                        <input
                          id="checkout-postal"
                          type="text"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="94108"
                          className="w-full h-11 px-3.5 bg-[#1B1A17] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-note"
                      className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                    >
                      Allergies or Chopstick Count (Optional)
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={2}
                      value={kitchenNote}
                      onChange={(e) => setKitchenNote(e.target.value)}
                      placeholder="Two sets of chopsticks, no sesame oil..."
                      className="w-full p-3 bg-[#1B1A17] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none resize-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-[#E2745D]">
                      {formError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Totals & Primary CTA */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="px-6 py-5 border-t border-[#2A2824] bg-[#121110] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#B5AFA4]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#B5AFA4]">
                    <span>
                      {fulfillment === 'delivery' ? 'Chilled Courier' : 'Counter Pickup'}
                    </span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#B5AFA4]">
                    <span>Estimated Tax</span>
                    <span className="tabular-nums">${tax.toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t border-[#24221E] flex justify-between font-semibold text-[#F3EFE6]">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full h-11 bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3EFE6]"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full h-11 bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3EFE6]"
                  >
                    Place Order — ${total.toFixed(2)}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
