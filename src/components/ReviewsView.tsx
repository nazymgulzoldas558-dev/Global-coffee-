import { FormEvent, useMemo, useState } from 'react';
import { Lang, ReviewItem, UI_DICT, VisitType } from '../data/coffeeData';

interface ReviewsViewProps {
  lang: Lang;
  reviews: ReviewItem[];
  onAddReview: (review: Omit<ReviewItem, 'id'>) => void;
}

const DRINK_OPTIONS = [
  { value: 'Раф бал торты', label: 'Раф бал торты / Раф медовик' },
  { value: 'Шырғанақ шайы', label: 'Шырғанақ шайы / Облепиховый чай' },
  { value: 'Үйеңкі какао', label: 'Үйеңкі какао / Кленовый какао' },
  { value: 'Кофелі шие', label: 'Кофелі шие / Кофейная вишня' },
  { value: 'Матча латте', label: 'Матча латте / Латте матча' },
];

export function ReviewsView({ lang, reviews, onAddReview }: ReviewsViewProps) {
  const t = UI_DICT[lang];

  const [branch, setBranch] = useState<VisitType>('dine');
  const [drink, setDrink] = useState(DRINK_OPTIONS[0].value);
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['coffee']);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<'all' | VisitType>('all');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const tagLabels: Record<string, string> = useMemo(
    () => ({
      coffee: t.tag_coffee,
      vibe: t.tag_vibe,
      service: t.tag_service,
      gift: t.tag_gift,
    }),
    [t]
  );

  const toggleTag = (key: string) => {
    setSelectedTags((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setStatus({ type: 'err', msg: t.rev_err_empty });
      return;
    }

    onAddReview({
      author: author.trim() || t.rev_guest,
      branch,
      drink: drink === '__service__' ? t.rev_opt_service : drink,
      rating,
      tags: selectedTags,
      text: trimmed,
      date: t.rev_just_now,
    });

    setAuthor('');
    setText('');
    setStatus({ type: 'ok', msg: t.rev_ok_sent });
  };

  const avgScore = useMemo(() => {
    if (!reviews.length) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return reviews;
    return reviews.filter((r) => r.branch === filter);
  }, [reviews, filter]);

  const translateTag = (tag: string) => tagLabels[tag] || tag;

  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-9 md:px-8">
      <div className="mb-8">
        <div className="mb-2 text-xs font-semibold text-[#DFB471]">{t.rev_kicker}</div>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#F7EFE4]">
          {t.rev_hero_title}
        </h1>
        <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.6] text-[#C4B3A0]">
          {t.rev_hero_lead}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.15fr)]">
        {/* Left: Review Form */}
        <section
          aria-label={t.rev_form_title}
          className="rounded-[24px] border border-[#DFB471]/28 bg-[#19120D] p-6 shadow-[0_18px_42px_rgba(0,0,0,0.45)]"
        >
          <h2 className="font-[family-name:var(--font-display)] text-[22px] font-extrabold text-[#F7EFE4]">
            {t.rev_form_title}
          </h2>
          <p className="mt-1 mb-5 text-[13px] text-[#C4B3A0]">{t.rev_form_sub}</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Visit Type */}
            <div>
              <span className="mb-2 block text-xs font-bold text-[#DFB471]">
                {t.rev_lbl_visit}
              </span>
              <div className="flex flex-wrap gap-2">
                {(['dine', 'takeaway'] as VisitType[]).map((val) => {
                  const active = branch === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setBranch(val)}
                      className={`min-h-[42px] rounded-full border px-4 text-[13px] font-bold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                          : 'border-[#DFB471]/28 bg-[#130E0A] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                      }`}
                    >
                      {val === 'dine' ? t.visit_dine : t.visit_take}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drink Select */}
            <div>
              <label
                htmlFor="review-drink-select"
                className="mb-2 block text-xs font-bold text-[#DFB471]"
              >
                {t.rev_lbl_drink}
              </label>
              <select
                id="review-drink-select"
                value={drink}
                onChange={(e) => setDrink(e.target.value)}
                className="min-h-[46px] w-full rounded-[14px] border border-[#DFB471]/28 bg-[#130E0A] px-3.5 text-sm font-semibold text-[#F7EFE4] focus:border-[#DFB471] focus:outline-none"
              >
                {DRINK_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
                <option value="__service__">{t.rev_opt_service}</option>
              </select>
            </div>

            {/* Star Picker */}
            <div>
              <span className="mb-2 block text-xs font-bold text-[#DFB471]">
                {t.rev_lbl_rating}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((val) => {
                  const lit = val <= rating;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRating(val)}
                      aria-label={`${val} / 5`}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-[12px] border text-2xl leading-none transition-all duration-150 cursor-pointer ${
                        lit
                          ? 'border-[#DFB471] bg-[#DFB471]/15 text-[#F0CA86]'
                          : 'border-[#DFB471]/25 bg-[#130E0A] text-[#C4B3A0]/30 hover:border-[#DFB471]/60'
                      }`}
                    >
                      ★
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold text-[#F0CA86] tabular-nums">
                  {t.rev_hints[rating]}
                </span>
              </div>
            </div>

            {/* Tags */}
            <div>
              <span className="mb-2 block text-xs font-bold text-[#DFB471]">
                {t.rev_lbl_tags}
              </span>
              <div className="flex flex-wrap gap-2">
                {(['coffee', 'vibe', 'service', 'gift'] as const).map((key) => {
                  const active = selectedTags.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleTag(key)}
                      className={`min-h-[40px] rounded-full border px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                          : 'border-[#DFB471]/25 bg-[#130E0A] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                      }`}
                    >
                      {tagLabels[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="review-author-input"
                className="mb-2 block text-xs font-bold text-[#DFB471]"
              >
                {t.rev_lbl_name}
              </label>
              <input
                id="review-author-input"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t.rev_name_ph}
                className="min-h-[46px] w-full rounded-[14px] border border-[#DFB471]/28 bg-[#130E0A] px-3.5 text-sm font-semibold text-[#F7EFE4] placeholder:text-[#C4B3A0]/50 focus:border-[#DFB471] focus:outline-none"
              />
            </div>

            {/* Review Text */}
            <div>
              <label
                htmlFor="review-text-input"
                className="mb-2 block text-xs font-bold text-[#DFB471]"
              >
                {t.rev_lbl_text}
              </label>
              <textarea
                id="review-text-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.rev_text_ph}
                className="min-h-[112px] w-full resize-y rounded-[14px] border border-[#DFB471]/28 bg-[#130E0A] px-3.5 py-3 text-sm font-medium leading-relaxed text-[#F7EFE4] placeholder:text-[#C4B3A0]/50 focus:border-[#DFB471] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="min-h-[50px] w-full rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] text-[15px] font-extrabold text-[#140E0A] shadow-[0_10px_24px_rgba(223,180,113,0.22)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
            >
              {t.rev_btn_submit}
            </button>

            {status && (
              <div
                className={`rounded-[14px] border px-4 py-3 text-[13px] font-bold ${
                  status.type === 'ok'
                    ? 'border-[#A8E6BE]/35 bg-[#2E7D4F]/22 text-[#A8E6BE]'
                    : 'border-[#FFB3B3]/35 bg-[#A62E2E]/22 text-[#FFB3B3]'
                }`}
              >
                {status.msg}
              </div>
            )}
          </form>
        </section>

        {/* Right: Rating Summary + Feed */}
        <section aria-label="Guest reviews">
          <div className="mb-5 grid grid-cols-1 items-center gap-5 rounded-[20px] border border-[#DFB471]/28 bg-[#19120D] p-5 sm:grid-cols-[auto_1fr]">
            <div className="border-b border-[#DFB471]/25 pb-4 text-center sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
              <div className="font-[family-name:var(--font-display)] text-[44px] font-extrabold leading-none text-[#F0CA86] tabular-nums">
                {avgScore}
              </div>
              <div className="my-1 text-base tracking-[2px] text-[#DFB471]" aria-hidden="true">
                ★★★★★
              </div>
              <div className="text-xs font-bold text-[#C4B3A0] tabular-nums">
                {reviews.length} {t.rev_count_word}
              </div>
            </div>

            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((s) => {
                const count = reviews.filter((r) => r.rating === s).length;
                const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
                return (
                  <div
                    key={s}
                    className="grid grid-cols-[32px_1fr_28px] items-center gap-2 text-xs font-bold text-[#C4B3A0] tabular-nums"
                  >
                    <span>{s} ★</span>
                    <div className="h-2 overflow-hidden rounded-full bg-[#DFB471]/15">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#DFB471] to-[#F0CA86] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: t.rev_flt_all },
                { id: 'dine', label: t.visit_dine },
                { id: 'takeaway', label: t.visit_take },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`min-h-[40px] rounded-full border px-4 text-[13px] font-bold transition-colors cursor-pointer ${
                  filter === opt.id
                    ? 'border-[#DFB471] bg-[#DFB471] text-[#140E0A]'
                    : 'border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0] hover:border-[#DFB471] hover:text-[#F7EFE4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredReviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-[20px] border border-[#DFB471]/25 bg-[#19120D] p-5"
              >
                <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[15px] font-extrabold text-[#F7EFE4]">{rev.author}</div>
                    <div className="mt-0.5 text-xs font-medium text-[#C4B3A0]">
                      {rev.branch === 'dine' ? t.visit_dine : t.visit_take} · {rev.date}
                    </div>
                  </div>
                  <div
                    className="whitespace-nowrap text-sm tracking-[1px] text-[#F0CA86]"
                    aria-label={`${rev.rating} / 5`}
                  >
                    {'★'.repeat(rev.rating)}
                    {'☆'.repeat(5 - rev.rating)}
                  </div>
                </div>

                <div className="mb-2 text-xs font-semibold text-[#DFB471]">
                  {rev.drink}
                  {rev.tags.length > 0 && (
                    <span className="text-[#C4B3A0]">
                      {' '}
                      · {rev.tags.map(translateTag).join(' · ')}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[#F7EFE4]/90">{rev.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
