"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPinIcon } from "@/components/icons";
import { travelStops, type TravelStop } from "@/data/portfolio";

export function TravelPanel() {
  const [activeStop, setActiveStop] = useState<TravelStop>(travelStops[0]);

  return (
    <section className="focus-panel travel-panel" aria-labelledby="travel-title">
      <header className="travel-panel__header">
        <div>
          <p className="eyebrow">Travel map</p>
          <h1 id="travel-title">Places, plans, and the memories attached to them.</h1>
        </div>
        <p>Select a sticker to open its travel note.</p>
      </header>

      <motion.div
        className="unfolded-map"
        initial={{ scaleX: 0.3, rotateY: 18, opacity: 0 }}
        animate={{ scaleX: 1, rotateY: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 92, damping: 17 }}
      >
        <div className="map-fold map-fold--one" />
        <div className="map-fold map-fold--two" />
        <div className="map-fold map-fold--three" />
        <svg
  className="map-land"
  viewBox="0 0 1000 500"
  aria-hidden="true"
>
  {/* North America */}
  <path d="
    M45 145
    L78 102
    L125 78
    L181 66
    L226 70
    L260 91
    L302 85
    L332 119
    L321 154
    L286 169
    L276 205
    L248 226
    L217 250
    L184 245
    L161 225
    L132 222
    L105 201
    L76 204
    L55 179
    Z
  " />

  {/* Central America */}
  <path d="
    M183 245
    L206 250
    L226 267
    L237 285
    L230 294
    L214 282
    L204 268
    L189 261
    Z
  " />

  {/* South America */}
  <path d="
    M229 286
    L265 276
    L302 291
    L329 320
    L317 353
    L304 389
    L280 418
    L257 450
    L242 437
    L244 398
    L234 369
    L229 333
    L214 306
    Z
  " />

  {/* Greenland */}
  <path d="
    M280 51
    L329 37
    L365 46
    L378 76
    L362 108
    L333 126
    L307 108
    L291 81
    Z
  " />

  {/* Europe + Asia */}
  <path d="
    M454 136
    L477 107
    L510 97
    L537 107
    L560 91
    L593 100
    L620 88
    L658 95
    L687 78
    L725 84
    L756 74
    L801 84
    L834 101
    L878 104
    L920 121
    L953 144
    L940 158
    L907 160
    L881 177
    L849 177
    L837 197
    L815 205
    L805 232
    L784 250
    L756 245
    L740 266
    L719 246
    L703 273
    L684 249
    L661 240
    L642 220
    L615 215
    L598 195
    L571 201
    L552 184
    L532 192
    L517 173
    L490 177
    L476 159
    Z
  " />

  {/* Arabian Peninsula */}
  <path d="
    M611 219
    L642 228
    L666 249
    L652 278
    L625 286
    L608 258
    L598 235
    Z
  " />

  {/* India */}
  <path d="
    M689 246
    L716 260
    L729 289
    L716 323
    L699 340
    L688 312
    L676 279
    Z
  " />

  {/* Southeast Asia */}
  <path d="
    M735 279
    L753 289
    L760 313
    L776 326
    L770 339
    L752 327
    L746 308
    L731 296
    Z
  " />

  {/* Africa */}
  <path d="
    M485 224
    L525 204
    L572 209
    L602 233
    L612 269
    L601 310
    L581 353
    L553 399
    L526 406
    L506 373
    L497 336
    L478 304
    L466 267
    Z
  " />

  {/* Madagascar */}
  <path d="
    M604 352
    L616 365
    L611 397
    L598 414
    L592 390
    Z
  " />

  {/* Japan */}
  <path d="
    M855 184
    L865 167
    L876 178
    L871 197
    L861 210
    L855 201
    Z
  " />

  {/* Australia */}
  <path d="
    M806 352
    L844 337
    L886 344
    L916 367
    L923 398
    L904 425
    L866 432
    L834 417
    L806 407
    L793 377
    Z
  " />

  {/* New Zealand */}
  <path d="
    M935 424
    L945 435
    L938 447
    L928 451
    L930 439
    Z
  " />
</svg>

        {travelStops.map((stop, index) => (
          <motion.button
            className={`travel-sticker ${activeStop.city === stop.city ? "is-active" : ""}`}
            key={stop.city}
            style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
            onClick={() => setActiveStop(stop)}
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: index % 2 ? 7 : -5 }}
            transition={{ delay: 0.38 + index * 0.08, type: "spring", stiffness: 220, damping: 14 }}
            whileHover={{ scale: 1.12, rotate: 0 }}
            aria-label={`Open travel note for ${stop.city}`}
          >
            <MapPinIcon />
            <span>{stop.city}</span>
          </motion.button>
        ))}

        <div className="map-legend">
          <strong>MS / Travel archive</strong>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.article
          className="travel-note"
          key={activeStop.city}
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ type: "spring", stiffness: 180, damping: 19 }}
        >
          {/* These bundled illustrations are placeholders for your own photos. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={activeStop.image} alt={`Stylized placeholder for ${activeStop.city}`} />
          <div>
            <p className="eyebrow">{activeStop.date}</p>
            <h2>{activeStop.city}, {activeStop.country}</h2>
            <p>{activeStop.blurb}</p>
            <blockquote>{activeStop.memory}</blockquote>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
