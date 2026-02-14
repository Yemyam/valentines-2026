import { useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import PageContent from "./PageContent";
import photo1 from "../assets/IMG-20251214-WA0020.jpg";
import photo2 from "../assets/IMG-20260102-WA0000.jpg";
import photo3 from "../assets/IMG-20260118-WA0018.jpg";
import photo4 from "../assets/IMG-20260118-WA0033.jpg";
import photo5 from "../assets/IMG-20251214-WA0035.jpg";
import photo6 from "../assets/IMG-20251214-WA0029.jpg";
import photo7 from "../assets/IMG-20251221-WA0017.jpg";
import photo8 from "../assets/IMG-20251221-WA0004.jpg";
import photo9 from "../assets/IMG-20260118-WA0017.jpg";

const TOTAL_PAGES = 12;

export default function Scrapbook() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipBook = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const isCover = currentPage === 0;
  const isBackCover = currentPage === TOTAL_PAGES - 1;
  const isSinglePage = isCover || isBackCover;

  return (
    <div className="animate-fade-in-up relative z-10 flex flex-col items-center px-4 py-8">
      {/* Book with spine shadow — shifts to center the visible page(s) */}
      <div
        className="rounded-sm transition-transform duration-700 ease-in-out"
        style={{
          transform: isSinglePage ? `translateX(${isCover ? "-25%" : "25%"})` : "translateX(0)",
        }}
      >
        <HTMLFlipBook
          ref={flipBook}
          width={480}
          height={690}
          size="stretch"
          minWidth={420}
          maxWidth={630}
          minHeight={600}
          maxHeight={870}
          maxShadowOpacity={0.4}
          drawShadow={true}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={(e: { data: number }) => setCurrentPage(e.data)}
          flippingTime={800}
          usePortrait={false}
          startPage={0}
          autoSize={true}
          clickEventForward={false}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
          className=""
          style={{}}
          startZIndex={0}
        >
          {/* ===== FRONT COVER ===== */}
          <PageContent variant="blush" className="items-center justify-center p-6">
            {/* Decorative corner flourishes */}
            <div className="absolute top-3 left-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute top-3 right-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute bottom-3 left-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute bottom-3 right-3 text-2xl text-rose-soft/30">&#10048;</div>

            {/* Border frame */}
            <div className="dotted-border flex flex-col items-center gap-4 px-4 py-8">
              {/* Heart cluster */}
              <div className="animate-gentle-pulse flex items-center gap-1">
                <span className="text-3xl text-rose-soft/60">&#x2764;</span>
                <span className="text-5xl text-rose-soft">&#x2764;</span>
                <span className="text-3xl text-rose-soft/60">&#x2764;</span>
              </div>

              <h1 className="mt-2 text-center font-display text-4xl font-bold text-ink">
                For Stephanie
              </h1>

              <div className="flex items-center gap-2">
                <div className="h-px w-8 bg-kraft/40" />
                <span className="font-body text-xs tracking-[0.2em] text-ink-light uppercase">
                  a scrapbook
                </span>
                <div className="h-px w-8 bg-kraft/40" />
              </div>

              <p className="mt-1 font-display text-lg text-ink-light">Happy Valentine&apos;s Day</p>
              <p className="font-display text-base text-ink-light/70">2026</p>
            </div>

            {/* Tap hint */}
            <p className="mt-6 animate-pulse font-body text-xs text-ink-light/50">
              tap to open &rarr;
            </p>
          </PageContent>

          {/* ===== PAGE 1 ===== */}
          <PageContent variant="cream" className="items-center justify-center p-8">
            {/* Washi tape on photo */}
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "-2deg" }}>
                {/* Tape holding photo */}
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #f4c2c2 4%, #f4c2c2 96%, transparent)",
                    transform: "translateX(-50%) rotate(1deg)",
                  }}
                />
                {/* Photo placeholder */}
                <img src={photo1} alt="" className="h-78 w-66 object-cover" />
              </div>

              {/* Caption */}
              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Sitting on our favorite blue couch.
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "5deg" }}>
                &#x1F495;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 2 ===== */}
          <PageContent variant="lavender" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "3deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #d4b8e0 4%, #d4b8e0 96%, transparent)",
                    transform: "translateX(-50%) rotate(-2deg)",
                  }}
                />
                <img src={photo2} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Hehe first kiss on camera at the Christmas market!
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "-6deg" }}>
                &#x2728;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 3 ===== */}
          <PageContent variant="peach" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "-1deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #f8d0b0 4%, #f8d0b0 96%, transparent)",
                    transform: "translateX(-50%) rotate(2deg)",
                  }}
                />
                <img src={photo3} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Super fun time at Surrey (weird smell...) fun park!!!
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "4deg" }}>
                &#x1F9E1;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 4 ===== */}
          <PageContent variant="sage" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "2deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #b8d4b8 4%, #b8d4b8 96%, transparent)",
                    transform: "translateX(-50%) rotate(-1deg)",
                  }}
                />
                <img src={photo4} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Sooooo funny when we have our tongues out!
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "-3deg" }}>
                &#x1F339;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 5 ===== */}
          <PageContent variant="cream" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "1deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #f4c2c2 4%, #f4c2c2 96%, transparent)",
                    transform: "translateX(-50%) rotate(-1deg)",
                  }}
                />
                <img src={photo5} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Your caption here
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "-4deg" }}>
                &#x1F31F;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 6 ===== */}
          <PageContent variant="lavender" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "-3deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #d4b8e0 4%, #d4b8e0 96%, transparent)",
                    transform: "translateX(-50%) rotate(2deg)",
                  }}
                />
                <img src={photo6} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Your caption here
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "7deg" }}>
                &#x1F495;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 7 ===== */}
          <PageContent variant="peach" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "2deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #f8d0b0 4%, #f8d0b0 96%, transparent)",
                    transform: "translateX(-50%) rotate(-2deg)",
                  }}
                />
                <img src={photo7} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Your caption here
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "-5deg" }}>
                &#x2728;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 8 ===== */}
          <PageContent variant="sage" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "-2deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #b8d4b8 4%, #b8d4b8 96%, transparent)",
                    transform: "translateX(-50%) rotate(1deg)",
                  }}
                />
                <img src={photo8} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Your caption here
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "3deg" }}>
                &#x1F33C;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 9 ===== */}
          <PageContent variant="cream" className="items-center justify-center p-8">
            <div className="relative flex flex-col items-center gap-5">
              <div className="polaroid relative" style={{ ["--rotate" as string]: "3deg" }}>
                <div
                  className="tape-strip -top-2 left-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #f4c2c2 4%, #f4c2c2 96%, transparent)",
                    transform: "translateX(-50%) rotate(-1deg)",
                  }}
                />
                <img src={photo9} alt="" className="h-78 w-66 object-cover" />
              </div>

              <p className="max-w-[260px] text-center font-display text-xl leading-relaxed text-ink">
                Your caption here
              </p>

              <span className="sticker text-2xl" style={{ ["--rotate" as string]: "-6deg" }}>
                &#x1F339;
              </span>
            </div>
          </PageContent>

          {/* ===== PAGE 10 — Letter ===== */}
          <PageContent variant="cream" className="items-center justify-center p-10">
            <div className="flex flex-col items-center gap-6 text-center">
              <span className="text-3xl">&#x1F48C;</span>

              <p className="max-w-[300px] font-display text-xl leading-relaxed text-ink">
                To my poo poo Stephanie, <br /> the past 2 months we have shared together have
                filled me with so much happiness and joy. Your beaming smile and infectious laugh
                never cease to make my heart flutter. You are so so so strong, caring, amazing and
                kind! I wish my arms were long enough to express how much I feel for you everyday.
                You brighten every single day I am with you, and I will always be here to support
                you through thick and thin. You complete me, and I hope I complete you too.
                <br />
                Love your number 1 fan and supporter, Ethan
              </p>

              <div className="flex items-center gap-2">
                <div className="h-px w-10 bg-kraft/40" />
                <span className="font-body text-xs text-ink-light">&#x2764;</span>
                <div className="h-px w-10 bg-kraft/40" />
              </div>
            </div>
          </PageContent>

          {/* ===== BACK COVER ===== */}
          <PageContent variant="blush" className="items-center justify-center p-8">
            <div className="absolute top-3 left-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute top-3 right-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute bottom-3 left-3 text-2xl text-rose-soft/30">&#10048;</div>
            <div className="absolute bottom-3 right-3 text-2xl text-rose-soft/30">&#10048;</div>

            <div className="dotted-border flex flex-col items-center gap-4 px-6 py-8 text-center">
              <div className="animate-gentle-pulse text-5xl text-rose-soft">&#x2764;</div>

              <h2 className="font-display text-3xl font-bold text-ink">I love you,</h2>
              <h2 className="font-display text-3xl font-bold text-ink">Stephanie</h2>

              <div className="flex items-center gap-2">
                <div className="h-px w-10 bg-kraft/40" />
                <span className="font-body text-xs text-ink-light">forever &amp; always</span>
                <div className="h-px w-10 bg-kraft/40" />
              </div>

              <p className="mt-1 font-display text-base text-ink-light/70">xoxo &#x1F48B;</p>
            </div>
          </PageContent>
        </HTMLFlipBook>
      </div>
    </div>
  );
}
