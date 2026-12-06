import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus } from 'lucide-react';
import { SushiDish } from '../data/sushiMenu';
import { ResilientImage } from './ResilientImage';

interface DishDetailModalProps {
  dish: SushiDish | null;
  onClose: () => void;
  onAddToCart: (dish: SushiDish, quantity: number) => void;
}

export function DishDetailModal({
  dish,
  onClose,
  onAddToCart,
}: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#171614] border border-[#2E2B26] rounded-lg overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#0E0E0D]/80 text-[#F3EFE6] hover:bg-[#C84B31] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3EFE6]"
            >
              <X className="w-4 h-4" />
            </button>

            {dish.image && (
              <div className="aspect-[16/9] w-full bg-[#11100F] overflow-hidden border-b border-[#2A2824]">
                <ResilientImage
                  src={dish.image}
                  alt={dish.name}
                  fallbackTitle={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#B5AFA4] mb-2">
                  <span>{dish.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{dish.pieces}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.availability}</span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3
                      id="dish-modal-title"
                      className="font-display text-2xl sm:text-3xl font-medium text-[#F3EFE6]"
                    >
                      {dish.name}
                    </h3>
                    <p className="text-sm text-[#8D877D] mt-0.5">{dish.japaneseName}</p>
                  </div>
                  <span className="text-2xl font-semibold text-[#F3EFE6] tabular-nums">
                    ${dish.price}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#D3CDC2] leading-relaxed">
                {dish.description}
              </p>

              {/* Culinary Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#2A2824] text-sm">
                <div>
                  <span className="block text-xs text-[#8D877D] mb-1">Provenance</span>
                  <span className="text-[#F3EFE6] font-medium">{dish.origin}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#8D877D] mb-1">Maturation</span>
                  <span className="text-[#F3EFE6] font-medium">{dish.agingOrPrep}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#8D877D] mb-1">Shari Pairing</span>
                  <span className="text-[#F3EFE6] font-medium">{dish.ricePairing}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#B5AFA4]">
                <p>
                  <strong className="text-[#F3EFE6] font-medium">Palate Profile:</strong>{' '}
                  {dish.tastingNotes}
                </p>
                <p>
                  <strong className="text-[#F3EFE6] font-medium">Allergens:</strong>{' '}
                  {dish.allergens.join(' · ')}
                </p>
              </div>

              {/* Contiguous Purchase Bar */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="inline-flex items-center justify-between border border-[#2E2B26] rounded bg-[#11100F] h-11 px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-[#F3EFE6] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                    aria-label="Increase quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(dish, quantity);
                    onClose();
                  }}
                  className="flex-1 h-11 px-6 bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors cursor-pointer whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-[#F3EFE6]"
                >
                  Add to Order Bag — ${(dish.price * quantity).toFixed(2)}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
