import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CartItem,
  formatPrice,
  getDrinkTitle,
  Lang,
  UI_DICT,
  VisitType,
} from '../data/coffeeData';

interface CartDrawerProps {
  open: boolean;
  lang: Lang;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onNavigateMenu: () => void;
}

export function CartDrawer({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigateMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [visitType, setVisitType] = useState<VisitType>('dine');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [orderNumber, setOrderNumber] = useState<string>('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const t = UI_DICT[lang];
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  if (!open) return null;

  const handleClose = () => {
    if (step === 'done') {
      setStep('cart');
    }
    onClose();
  };

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    const num = `GC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(num);
    setConfirmedTotal(total);
    onClearCart();
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#060402]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.sheet_title}
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-[#DFB471]/28 bg-[#130E0A] shadow-[-16px_0_48px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DFB471]/20 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#DFB471]" />
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7EFE4]">
              {step === 'done' ? t.checkout_done_title : t.sheet_title}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFB471]/25 bg-[#19120D] text-[#DFB471] transition-colors hover:border-[#DFB471] hover:bg-[#221811] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFB471] bg-[#DFB471]/15 text-[#F0CA86]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#F7EFE4]">
                #{orderNumber}
              </div>
              <p className="max-w-[280px] text-sm leading-relaxed text-[#C4B3A0]">
                {t.checkout_done_sub}
              </p>
              <div className="mt-2 w-full rounded-[16px] border border-[#DFB471]/25 bg-[#19120D] p-4 text-sm">
                <div className="flex items-center justify-between text-[#C4B3A0]">
                  <span>{t.checkout_visit}</span>
                  <span className="font-semibold text-[#F7EFE4]">
                    {visitType === 'dine' ? t.visit_dine : t.visit_take}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#DFB471]/15 pt-2">
                  <span className="text-[#C4B3A0]">{t.sheet_total}</span>
                  <span className="font-extrabold text-[#F0CA86] tabular-nums">
                    {formatPrice(confirmedTotal)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setGuestName('');
                  setPhone('');
                  setNote('');
                  onClose();
                  onNavigateMenu();
                }}
                className="mt-3 inline-flex min-h-[46px] items-center justify-center rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-8 text-sm font-bold text-[#140E0A] hover:brightness-105 cursor-pointer"
              >
                {t.checkout_new_order}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFB471]/25 bg-[#19120D] text-[#DFB471]/70">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="max-w-[260px] text-sm leading-relaxed text-[#C4B3A0]">
                {t.sheet_empty}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateMenu();
                }}
                className="min-h-[44px] rounded-full border border-[#DFB471] bg-[#19120D] px-6 text-sm font-semibold text-[#F0CA86] hover:bg-[#DFB471]/15 cursor-pointer"
              >
                {t.menu_all_btn}
              </button>
            </div>
          ) : step === 'cart' ? (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="rounded-[16px] border border-[#DFB471]/22 bg-[#19120D] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F7EFE4]">
                        {getDrinkTitle(item, lang)}
                      </div>
                      <div className="mt-0.5 text-xs text-[#C4B3A0]">{item.meta}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label="Remove item"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#C4B3A0]/70 hover:bg-[#DFB471]/10 hover:text-[#F0CA86] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#DFB471]/25 bg-[#130E0A] px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label="Decrease"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#DFB471] hover:bg-[#DFB471]/15 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-extrabold text-[#F7EFE4] tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label="Increase"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#DFB471] hover:bg-[#DFB471]/15 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-extrabold text-[#F0CA86] tabular-nums">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirm} className="space-y-4">
              <div>
                <span className="mb-2 block text-xs font-bold text-[#DFB471]">
                  {t.checkout_visit}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['dine', 'takeaway'] as VisitType[]).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setVisitType(val)}
                      className={`min-h-[42px] rounded-full border px-4 text-xs font-bold transition-colors cursor-pointer ${
                        visitType === val
                          ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                          : 'border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0]'
                      }`}
                    >
                      {val === 'dine' ? t.visit_dine : t.visit_take}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-name"
                  className="mb-2 block text-xs font-bold text-[#DFB471]"
                >
                  {t.checkout_name}
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.checkout_name_ph}
                  className="min-h-[46px] w-full rounded-[14px] border border-[#DFB471]/28 bg-[#19120D] px-3.5 text-sm font-semibold text-[#F7EFE4] placeholder:text-[#C4B3A0]/50 focus:border-[#DFB471] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="mb-2 block text-xs font-bold text-[#DFB471]"
                >
                  {t.checkout_phone}
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.checkout_phone_ph}
                  className="min-h-[46px] w-full rounded-[14px] border border-[#DFB471]/28 bg-[#19120D] px-3.5 text-sm font-semibold text-[#F7EFE4] placeholder:text-[#C4B3A0]/50 focus:border-[#DFB471] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="co-note"
                  className="mb-2 block text-xs font-bold text-[#DFB471]"
                >
                  {t.checkout_note}
                </label>
                <textarea
                  id="co-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.checkout_note_ph}
                  className="min-h-[84px] w-full resize-none rounded-[14px] border border-[#DFB471]/28 bg-[#19120D] px-3.5 py-2.5 text-sm font-medium text-[#F7EFE4] placeholder:text-[#C4B3A0]/50 focus:border-[#DFB471] focus:outline-none"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'done' && items.length > 0 && (
          <div className="border-t border-[#DFB471]/20 bg-[#19120D] px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#C4B3A0]">{t.sheet_total}</span>
              <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#F0CA86] tabular-nums">
                {formatPrice(total)}
              </span>
            </div>

            {step === 'cart' ? (
              <div className="grid grid-cols-[auto_1fr] gap-2.5">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="min-h-[48px] rounded-full border border-[#DFB471]/30 bg-transparent px-5 text-sm font-semibold text-[#C4B3A0] transition-colors hover:border-[#DFB471] hover:text-[#F7EFE4] cursor-pointer"
                >
                  {t.sheet_clear}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="min-h-[48px] rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-extrabold text-[#140E0A] shadow-[0_10px_24px_rgba(223,180,113,0.22)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
                >
                  {t.sheet_submit}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-[auto_1fr] gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[48px] rounded-full border border-[#DFB471]/30 bg-transparent px-5 text-sm font-semibold text-[#C4B3A0] transition-colors hover:border-[#DFB471] hover:text-[#F7EFE4] cursor-pointer"
                >
                  {t.checkout_back}
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="min-h-[48px] rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-extrabold text-[#140E0A] shadow-[0_10px_24px_rgba(223,180,113,0.22)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
                >
                  {t.sheet_confirm}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
