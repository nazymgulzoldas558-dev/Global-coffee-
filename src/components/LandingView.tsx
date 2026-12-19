import { useRef, useState } from 'react';
import {
  Armchair,
  ArrowRight,
  CakeSlice,
  Check,
  Coffee,
  CreditCard,
  Smile,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_DRINKS,
  DrinkItem,
  formatPrice,
  getDrinkTitle,
  GOOGLE_PLAY_URL,
  IMAGES,
  LANDING_SHOWCASE,
  Lang,
  UI_DICT,
} from '../data/coffeeData';

const HERO_VIDEO_URL = '/assets/aistudio/video5276074749963842108__1__1551d5e2.mp4';

interface LandingViewProps {
  lang: Lang;
  onNavigateMenu: () => void;
  onNavigateReviews: () => void;
  onOpenDrink: (drink: DrinkItem) => void;
}

export function LandingView({
  lang,
  onNavigateMenu,
  onNavigateReviews,
  onOpenDrink,
}: LandingViewProps) {
  const t = UI_DICT[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.paused) {
      el.play().catch(() => {
        // Ignore autoplay rejection
      });
    }
  };

  const soundLabel = isMuted
    ? lang === 'kk'
      ? 'Дыбысты қосу'
      : lang === 'ru'
        ? 'Включить звук'
        : 'Unmute video'
    : lang === 'kk'
      ? 'Дыбысты өшіру'
      : lang === 'ru'
        ? 'Выключить звук'
        : 'Mute video';

  const features = [
    { icon: Coffee, label: t.feat_1 },
    { icon: CakeSlice, label: t.feat_2 },
    { icon: Armchair, label: t.feat_3 },
  ];

  const steps = [
    { num: 1, icon: Coffee, label: t.step_1 },
    { num: 2, icon: CreditCard, label: t.step_2 },
    { num: 3, icon: Check, label: t.step_3 },
    { num: 4, icon: Smile, label: t.step_4 },
  ];

  const landingReviews = [
    {
      initial: t.landing_rev_1_name.charAt(0),
      name: t.landing_rev_1_name,
      text: t.landing_rev_1_text,
    },
    {
      initial: t.landing_rev_2_name.charAt(0),
      name: t.landing_rev_2_name,
      text: t.landing_rev_2_text,
    },
    {
      initial: t.landing_rev_3_name.charAt(0),
      name: t.landing_rev_3_name,
      text: t.landing_rev_3_text,
    },
  ];

  return (
    <div>
      {/* Hero Section with Full-Bleed Coffee Video */}
      <section
        id="hero"
        className="relative flex min-h-[78vh] max-h-[820px] items-center overflow-hidden bg-[#0B0806] py-16 md:min-h-[84vh] md:py-24"
      >
        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          poster={IMAGES.hero}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,8,6,0.88) 0%, rgba(11,8,6,0.58) 42%, rgba(11,8,6,0.12) 100%), linear-gradient(180deg, rgba(11,8,6,0.28) 0%, rgba(11,8,6,0) 32%, rgba(11,8,6,0.92) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 md:px-8">
          <div className="max-w-[580px]">
            <h1 className="font-[family-name:var(--font-sans)] text-[clamp(44px,6vw,74px)] font-extrabold leading-[0.94] tracking-[-0.025em] text-[#F7EFE4] uppercase">
              GLOBAL
              <span className="mt-1 block text-[#DFB471]">COFFEE</span>
            </h1>
            <p className="mt-3 font-[family-name:var(--font-script)] text-[clamp(30px,3.8vw,44px)] leading-[1.15] text-[#F0CA86]">
              {t.hero_script}
            </p>
            <p className="mt-4 max-w-[460px] text-[15px] sm:text-base leading-[1.65] text-[#C4B3A0]">
              {t.hero_desc}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onNavigateMenu}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-bold text-[#140E0A] whitespace-nowrap shadow-[0_10px_28px_rgba(223,180,113,0.24)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
              >
                <span>{t.hero_menu_btn}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DFB471] bg-[#130E0A]/75 px-6 text-sm font-semibold text-[#F0CA86] whitespace-nowrap transition-colors hover:bg-[#DFB471]/15"
              >
                <Smartphone className="h-4 w-4" />
                <span>{t.hero_app_btn}</span>
              </a>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={soundLabel}
          title={soundLabel}
          className="absolute right-5 bottom-14 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DFB471]/40 bg-[#130E0A]/70 text-[#F0CA86] backdrop-blur-sm transition-colors hover:border-[#DFB471] hover:bg-[#221811]/90 md:right-8 md:bottom-16"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </section>

      {/* 3-Column Feature Strip */}
      <div className="relative z-20 mx-auto -mt-9 mb-14 max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#DFB471]/20 overflow-hidden rounded-[20px] border border-[#DFB471]/30 bg-[#16100B]/95 shadow-[0_20px_44px_rgba(0,0,0,0.55)] sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-2.5 px-5 py-6 text-center"
            >
              <Icon className="h-7 w-7 text-[#DFB471] stroke-[1.6]" />
              <span className="text-sm font-semibold text-[#F7EFE4]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Showcase Section */}
      <section className="py-10 md:py-12">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.12] text-[#F7EFE4]">
                {t.menu_title}
              </h2>
              <p className="mt-1.5 text-[15px] text-[#C4B3A0]">{t.menu_sub}</p>
            </div>
            <button
              type="button"
              onClick={onNavigateMenu}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFB471] bg-[#130E0A]/75 px-5 text-sm font-semibold text-[#F0CA86] whitespace-nowrap transition-colors hover:bg-[#DFB471]/15 cursor-pointer"
            >
              <span>{t.menu_all_btn}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
            {LANDING_SHOWCASE.map(({ drinkId, image, price }) => {
              const drink = ALL_DRINKS.find((d) => d.id === drinkId);
              if (!drink) return null;
              const title = getDrinkTitle(drink, lang);
              return (
                <button
                  key={drinkId}
                  type="button"
                  onClick={() => onOpenDrink(drink)}
                  className="group flex flex-col overflow-hidden rounded-[16px] border border-[#DFB471]/25 bg-[#19120D] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#DFB471] hover:bg-[#221811] cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#130E0A]">
                    <img
                      src={image}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-1 px-4 py-4 text-center">
                    <span className="text-[15px] font-bold text-[#F7EFE4]">{title}</span>
                    <span className="text-sm font-bold text-[#DFB471] tabular-nums">
                      {formatPrice(price)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.18fr_1fr_0.58fr]">
          <div className="overflow-hidden rounded-[20px] border border-[#DFB471]/28 shadow-[0_20px_44px_rgba(0,0,0,0.5)]">
            <img
              src={IMAGES.interior}
              alt="Global Coffee house interior with brass lamps and dark marble bar"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.14] text-[#F7EFE4] [text-wrap:balance]">
              {t.about_title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#C4B3A0]">{t.about_desc}</p>
            <button
              type="button"
              onClick={onNavigateMenu}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-bold text-[#140E0A] whitespace-nowrap shadow-[0_8px_24px_rgba(223,180,113,0.2)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
            >
              <span>{t.about_btn}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="text-center font-[family-name:var(--font-script)] text-[38px] leading-[1.12] text-[#DFB471] lg:-rotate-6">
            {t.about_callout_line1}
            <br />
            {t.about_callout_line2}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section
        className="py-12 md:py-14 text-center"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(223,180,113,0.08), transparent 68%)',
        }}
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.15] text-[#F7EFE4]">
            {t.steps_title}
          </h2>
          <p className="mt-1.5 text-[15px] text-[#C4B3A0]">{t.steps_sub}</p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {steps.map(({ num, icon: Icon, label }) => (
              <div
                key={num}
                className="flex flex-col items-center gap-3.5 rounded-[16px] border border-[#DFB471]/25 bg-[#19120D]/75 px-4 py-6"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-[#DFB471] bg-[#DFB471]/10 text-[#F0CA86]">
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#DFB471] text-xs font-extrabold text-[#140E0A] tabular-nums">
                    {num}
                  </span>
                  <Icon className="h-6 w-6 stroke-[1.7]" />
                </div>
                <span className="max-w-[170px] text-sm font-semibold text-[#F7EFE4]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-12 md:py-14">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.15] text-[#F7EFE4]">
                {t.reviews_title}
              </h2>
              <p className="mt-1.5 text-[15px] text-[#C4B3A0]">{t.reviews_sub}</p>
            </div>
            <button
              type="button"
              onClick={onNavigateReviews}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFB471] bg-[#130E0A]/75 px-5 text-sm font-semibold text-[#F0CA86] whitespace-nowrap transition-colors hover:bg-[#DFB471]/15 cursor-pointer"
            >
              <span>{t.reviews_btn}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {landingReviews.map((rev) => (
              <article
                key={rev.name}
                className="flex flex-col gap-3 rounded-[16px] border border-[#DFB471]/25 bg-[#19120D] p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DFB471] to-[#8B5E3C] text-sm font-extrabold text-[#140E0A]">
                    {rev.initial}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F7EFE4]">{rev.name}</div>
                    <div className="text-xs tracking-[1.5px] text-[#F0CA86]" aria-label="5 out of 5">
                      ★★★★★
                    </div>
                  </div>
                </div>
                <p className="text-[13.5px] leading-[1.55] text-[#C4B3A0]">{rev.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
