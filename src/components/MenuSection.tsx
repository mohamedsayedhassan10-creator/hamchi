import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Check, Search, X, ArrowUpRight } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  SUSHI_DISHES,
  SushiDish,
} from '../data/sushiMenu';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onAddToCart: (dish: SushiDish, quantity?: number) => void;
  onSelectDish: (dish: SushiDish) => void;
}

export function MenuSection({ onAddToCart, onSelectDish }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SUSHI_DISHES.filter((dish) => {
      const matchesCategory =
        activeCategory === 'All' || dish.category === activeCategory;
      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.origin.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const photographedDishes = useMemo(
    () => filteredDishes.filter((d) => Boolean(d.image)),
    [filteredDishes]
  );

  const ledgerDishes = useMemo(
    () => filteredDishes.filter((d) => !d.image),
    [filteredDishes]
  );

  const handleQuickAdd = (dish: SushiDish, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(dish, 1);
    setRecentlyAddedId(dish.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === dish.id ? null : prev));
    }, 1200);
  };

  return (
    <section id="menu" className="py-16 lg:py-24 border-b border-[#2A2824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#C84B31] mb-3">
              Seasonal Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#F3EFE6] leading-tight text-balance">
              Evening Menu &amp; Cedar Boxes
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#7E786E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter fish, origin, or cut..."
              aria-label="Filter menu dishes"
              className="w-full h-11 pl-10 pr-9 bg-[#171614] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#7E786E] outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Segmented Control */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10 border-b border-[#24221E]"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2.5 min-h-[40px] text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84B31] ${
                  isActive
                    ? 'text-[#F3EFE6]'
                    : 'text-[#B5AFA4] hover:text-[#F3EFE6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuCategory"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[#1F1E1B] border border-[#322F2A] rounded"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredDishes.length === 0 ? (
          <div className="py-16 px-6 text-center bg-[#171614] border border-[#2A2824] rounded-lg">
            <p className="font-display text-2xl text-[#F3EFE6] mb-2">
              No seasonal cuts match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#B5AFA4] mb-6">
              Try searching for bluefin, uni, salmon, or reset to view tonight&apos;s full selection.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 min-h-[40px] bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-xs font-semibold rounded transition-colors cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {/* Photographed Signature Dishes Grid */}
            <AnimatePresence mode="popLayout">
              {photographedDishes.length > 0 && (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {photographedDishes.map((dish, idx) => {
                    const isAdded = recentlyAddedId === dish.id;
                    return (
                      <motion.article
                        key={dish.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.38,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={() => onSelectDish(dish)}
                        className="group flex flex-col bg-[#171614] border border-[#2A2824] hover:border-[#413D36] rounded-lg overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        {/* Uniform 4:3 Image Container */}
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#121110]">
                          <ResilientImage
                            src={dish.image!}
                            alt={dish.name}
                            fallbackTitle={dish.name}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>

                        {/* Uniform Card Body */}
                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            {/* Unboxed Metadata Line */}
                            <div className="flex items-center gap-2 text-xs text-[#B5AFA4] mb-2">
                              <span>{dish.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{dish.pieces}</span>
                            </div>

                            <h3 className="text-base font-semibold text-[#F3EFE6] leading-snug group-hover:text-[#C84B31] transition-colors">
                              {dish.name}
                            </h3>
                            <p className="text-xs text-[#8D877D] mt-0.5 mb-2.5">
                              {dish.origin} · {dish.agingOrPrep}
                            </p>
                            <p className="text-sm text-[#B5AFA4] line-clamp-2 leading-relaxed">
                              {dish.description}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#24221E] flex items-center justify-between gap-3">
                            <div>
                              <span className="text-[15px] font-semibold text-[#F3EFE6] tabular-nums">
                                ${dish.price}
                              </span>
                              <span className="block text-[11px] text-[#8D877D]">
                                {dish.availability}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleQuickAdd(dish, e)}
                              aria-label={`Add ${dish.name} to Order Bag`}
                              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3EFE6] ${
                                isAdded
                                  ? 'bg-[#2E5A44] text-[#F3EFE6]'
                                  : 'bg-[#23211E] hover:bg-[#C84B31] text-[#F3EFE6] border border-[#34312C] hover:border-[#C84B31]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Typographic À La Carte & Seasonal Ledger */}
            {ledgerDishes.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#2A2824] mb-6">
                  <h3 className="font-display text-2xl font-medium text-[#F3EFE6]">
                    À La Carte Counter Ledger
                  </h3>
                  <span className="text-xs text-[#B5AFA4] tabular-nums">
                    {ledgerDishes.length} Seasonal Selections
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                  {ledgerDishes.map((dish, idx) => {
                    const isAdded = recentlyAddedId === dish.id;
                    return (
                      <motion.div
                        key={dish.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.03,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={() => onSelectDish(dish)}
                        className="group py-5 border-b border-[#24221E] hover:border-[#3E3A33] flex items-start justify-between gap-4 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[#8D877D] mb-1">
                            <span>{dish.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{dish.pieces}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{dish.origin}</span>
                          </div>

                          <div className="flex items-baseline gap-2.5">
                            <h4 className="text-base font-semibold text-[#F3EFE6] group-hover:text-[#C84B31] transition-colors">
                              {dish.name}
                            </h4>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#7E786E] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                              aria-hidden="true"
                            />
                          </div>

                          <p className="text-sm text-[#B5AFA4] mt-1 line-clamp-2 leading-relaxed">
                            {dish.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2.5 shrink-0">
                          <span className="text-[15px] font-semibold text-[#F3EFE6] tabular-nums">
                            ${dish.price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleQuickAdd(dish, e)}
                            aria-label={`Add ${dish.name} to Order Bag`}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84B31] ${
                              isAdded
                                ? 'bg-[#2E5A44] text-[#F3EFE6]'
                                : 'bg-[#171614] hover:bg-[#C84B31] text-[#F3EFE6] border border-[#2A2824] hover:border-[#C84B31]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" aria-hidden="true" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
