"use client";

/* ============================================================
   NAWY — the problem and the buyer's journey (boards 02 to 05).
   Coordinates are the Figma frames' own, one unit per Figma pixel.
   ============================================================ */

import type React from "react";
import { At, Bar, Board, CountUp, Fig, Header, Laptop, Phone, Tablet, asset, Img, type Heading, seq } from "./kit";
import { Ico, u } from "./parts";

/* ---------- 01 · Cover ---------- */
export type D01 = { kicker: string; heading: Heading };
export const d01: D01 = {
  kicker: "Case study · Mobile web, iOS & Android",
  heading: ["One home search,", "built for the phone first."],
};
export function B01({ d }: { d: D01 }) {
  return (
    <Board h={1320} bg="var(--nb-strong)" label={d.heading.join(" ")}>
      <At x={-420} y={-520} w={1100} h={1100} rise={false} desk>
        <Img className="nb-img" src={asset("01-ellipse-a.svg")} alt="" />
      </At>
      <At x={1180} y={520} w={1300} h={1300} rise={false} desk>
        <Img className="nb-img" src={asset("01-ellipse-b.svg")} alt="" />
      </At>
      <At x={120} y={96} w={320} i={0} className="nb-logo nb-logo--start" style={{ gap: u(8) }}>
        <Img src={asset("logo-mark.svg")} alt="" style={{ width: u(47.379), height: u(43.155) }} />
        <Img src={asset("logo-word-white.svg")} alt="Nawy" style={{ width: u(139.896), height: u(43.733) }} />
      </At>
      <At x={1220} y={104} w={580} as="p" i={1} className="fs-18 nb-muted nb-lh-n nb-end nb-m-small">{d.kicker}</At>
      <At x={120} y={230} as="h2" i={2} className="nb-display fs-96 nb-lh-108 nb-nowrap nb-m-display">
        <span className="nb-white">{d.heading[0]}</span><span className="nb-teal">{d.heading[1]}</span>
      </At>
      <Fig x={133} y={354} fw={1696} fh={1108} i={3}>
        <At x={0} y={148} w={1213} rise={false}><Laptop src={asset("01-laptop-screen.webp")} alt="Nawy website home page on desktop" /></At>
        <At x={1161.91} y={3.75} w={526.488} rise={false}><Phone src={asset("01-phone-screen.webp")} alt="Nawy mobile website home page" /></At>
      </Fig>
    </Board>
  );
}

/* ---------- 02 · The problem ---------- */
export type D02 = {
  eyebrow: string; heading: Heading; lead: string;
  cards: { title: string; body: string }[];
  stat: string; statText: string;
};
export const d02: D02 = {
  eyebrow: "The problem",
  heading: ["90% arrive on a phone.", "The product had to start there."],
  lead: "Buyers came from campaigns and Google search on their phones, landed on the mobile website, and downloaded the app once they were interested. Desktop was 8% of traffic and tablet 2%.",
  cards: [
    { title: "Arrive from an ad", body: "Visitors from a campaign or a search need the price on screen one." },
    { title: "A tab is easy to lose", body: "A browser tab is closed in a second. Nothing brings the buyer back." },
    { title: "Compounds only", body: "Results opened on compounds, so buyers dug inside each one for a unit." },
  ],
  stat: "90%",
  statText: "of traffic came from phones. Desktop was 8%, tablet 2%.",
};
const ICONS_02 = [
  { src: "icon-megaphone.svg" },
  { src: "icon-tab.svg", group: "20.83% 12.5%", inner: "-6.07% -4.72%" },
  { src: "icon-tag.svg", group: "16.67% 12.5% 8.33% 12.5%", inner: "-4.72%" },
];
export function B02({ d }: { d: D02 }) {
  return (
    <Board h={1080} bg="var(--nb-page)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} top={169} />
      {d.cards.map((c, i) => (
        <At key={i} x={120 + i * 570} y={433} w={540} h={300} i={3 + i} className="nb-card">
          <div className="nb-icon-tile" style={seq(3 + i)}><Ico box={28} {...ICONS_02[i]} /></div>
          <p className="fs-28 nb-medium nb-navy nb-lh-n nb-nowrap nb-m-title" style={{ marginTop: u(36) }}>{c.title}</p>
          <p className="fs-18 nb-grey nb-lh-16 nb-m-body" style={{ marginTop: u(8), width: u(440) }}>{c.body}</p>
        </At>
      ))}
      <At x={120} y={783} as="p" i={6} className="fs-120 nb-light nb-blue nb-lh-n nb-nowrap nb-m-stat">
        <CountUp value={d.stat} />
      </At>
      <At x={440} y={833} w={560} as="p" i={7} className="fs-22 nb-grey nb-lh-15 nb-m-body">{d.statText}</At>
    </Board>
  );
}

/* ---------- 02c · How buyers arrive ---------- */
export type D02c = {
  eyebrow: string; heading: Heading; lead: string;
  chips: [string, string]; appName: string;
  steps: { title: string; body: string }[];
  trafficLabel: string;
  traffic: { value: string; label: string }[];
};
export const d02c: D02c = {
  eyebrow: "How buyers arrive",
  heading: ["Mobile web opens the door.", "The app keeps the buyer."],
  lead: "Nawy was mobile first. Traffic came from campaigns and Google search on the phone, so mobile web was the front door and the app was where interest turned into an account.",
  chips: ["Campaign", "Google search"],
  appName: "Nawy",
  steps: [
    { title: "Ad or Google search", body: "A campaign or a search result opens on the phone." },
    { title: "Mobile web", body: "The phone browser shows compounds with their prices." },
    { title: "Get the app", body: "Interested buyers move to the app for a better experience." },
    { title: "Create an account", body: "In the app they save homes and talk to sales." },
  ],
  trafficLabel: "Traffic by device",
  traffic: [
    { value: "90%", label: "Phone" },
    { value: "8%", label: "Desktop" },
    { value: "2%", label: "Tablet" },
  ],
};
export function B02c({ d }: { d: D02c }) {
  return (
    <Board h={1460} bg="var(--nb-strong)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone="dark" />

      {/* The route, left to right: ad, mobile web, the app, the account. */}
      <Fig x={120} y={400} fw={1650} fh={628} i={3}>
        <At x={180} y={320} w={1320} h={4} rise={false} className="nb-wipe" style={seq(4)}>
          <Img className="nb-img" src={asset("02c-connector.svg")} alt="" />
        </At>
        <At x={0} y={60} w={360} h={460} rise={false} className="nb-photo-card">
          <div className="nb-photo-card__img">
            <Img className="nb-img" src={asset("02c-photo-car.webp")} alt="" />
          </div>
          {d.chips.map((c, i) => (
            <span key={i} className="nb-glass nb-glass--chip" style={{ position: "absolute", left: u(20), top: u(300 + i * 70) }}>{c}</span>
          ))}
        </At>
        <At x={470} y={0} w={300} rise={false}><Phone src={asset("01-phone-screen.webp")} alt="Nawy mobile website" /></At>
        <At x={870} y={214} w={360} rise={false} className="nb-appblock">
          <div className="nb-appicon" style={seq(5)}><Img src={asset("app-icon-mark.svg")} alt="" /></div>
          <p className="fs-24 nb-semibold nb-white nb-center nb-lh-n" style={{ marginTop: u(24) }}>{d.appName}</p>
          <div className="nb-badge nb-badge--lg nb-pop" style={{ marginTop: u(15), ...seq(6) }}><Img src={asset("icon-apple.svg")} alt="" />App Store</div>
          <div className="nb-badge nb-badge--lg nb-pop" style={{ marginTop: u(20), ...seq(7) }}><Img src={asset("icon-play.svg")} alt="" />Google Play</div>
        </At>
        <At x={1350} y={0} w={300} rise={false}><Phone src={asset("02c-phone-app.webp")} alt="Nawy app" /></At>
      </Fig>

      {d.steps.map((s, i) => (
        <At key={i} x={120 + i * 440} y={1070} w={340} i={4 + i}>
          <p className="fs-18 nb-medium nb-teal nb-lh-n nb-m-small">{String(i + 1).padStart(2, "0")}</p>
          <p className="fs-26 nb-semibold nb-white nb-lh-n nb-nowrap nb-m-title" style={{ marginTop: u(3) }}>{s.title}</p>
          <p className="fs-18 nb-lh-15 nb-on-dark-soft nb-m-body" style={{ marginTop: u(7) }}>{s.body}</p>
        </At>
      ))}

      <At x={120} y={1270} as="p" i={8} className="fs-18 nb-medium nb-on-dark-soft nb-lh-n nb-m-small">{d.trafficLabel}</At>
      <At x={120} y={1310} w={1680} h={66} i={9} className="nb-traffic">
        <Bar className="nb-traffic__bar" style={{ insetInlineStart: 0, width: "89.643%", background: "var(--nb-teal)" }} />
        <Bar className="nb-traffic__bar" style={{ insetInlineStart: "90%", width: "7.643%", background: "var(--nb-accent)" }} i={1} />
        <Bar className="nb-traffic__bar" style={{ insetInlineStart: "98%", width: "2%", background: "var(--nb-muted)" }} i={2} />
        <p className="nb-traffic__label fs-20 nb-medium nb-white nb-m-small" style={{ insetInlineStart: 0 }}>
          <CountUp value={d.traffic[0].value} />{"\u00a0\u00a0"}{d.traffic[0].label}
        </p>
        <p className="nb-traffic__label fs-20 nb-medium nb-on-dark-strong nb-m-small" style={{ insetInlineEnd: "10.714%" }}>
          <CountUp value={d.traffic[1].value} />{"\u00a0\u00a0"}{d.traffic[1].label}
        </p>
        <p className="nb-traffic__label fs-20 nb-medium nb-on-dark-strong nb-m-small" style={{ insetInlineEnd: 0 }}>
          <CountUp value={d.traffic[2].value} />{"\u00a0\u00a0"}{d.traffic[2].label}
        </p>
      </At>
    </Board>
  );
}

/* ---------- 02b · Scene: search at home ---------- */
export type D02b = {
  eyebrow: string; heading: Heading; lead: string;
  path: string; pathNote: string;
  cardTitle: string; cardBody: [string, string];
};
export const d02b: D02b = {
  eyebrow: "The search",
  heading: ["It starts", "on the sofa."],
  lead: "Most buyers search on the phone, often straight from an ad. Every screen had to answer the next question before they closed the tab.",
  path: "Search  ·  Results  ·  Unit  ·  Call",
  pathNote: "The path every buyer follows, from a search to a sales call.",
  cardTitle: "Search your way",
  cardBody: ["By area, developer", "or compound name"],
};
export function B02b({ d }: { d: D02b }) {
  return (
    <Board h={1200} bg="var(--nb-page)" label={d.eyebrow}>
      <Fig x={60} y={60} fw={1800} fh={1080} i={0} className="nb-fig--scene">
        <div className="nb-frame" style={{ borderRadius: "var(--r-48)" }}>
          <Img className="nb-crop" src={asset("02b-photo-sofa.webp")} alt="A buyer searching on the sofa"
               style={{ inset: 0, width: "100%", height: "100%", objectPosition: "100% 50%" }} />
        </div>
        <At x={60} y={60} w={440} h={180} i={1} className="nb-glass nb-glass--card nb-searchcard">
          <div className="nb-searchcard__img">
            <Img className="nb-crop" src={asset("3d-house.webp")} alt=""
                 style={{ left: u(-90), top: u(-6), width: u(320), height: u(180) }} />
          </div>
          <p className="fs-22 nb-semibold nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(182.5), top: u(38.5) }}>{d.cardTitle}</p>
          <p className="fs-18 nb-ink nb-lh-14 nb-nowrap" style={{ position: "absolute", left: u(182.5), top: u(76.5) }}>
            {d.cardBody[0]}<br />{d.cardBody[1]}
          </p>
        </At>
      </Fig>
      <At x={1300} y={60} w={560} h={1080} i={2} className="nb-slab">
        <p className="nb-eyebrow nb-teal nb-m-small">{d.eyebrow}</p>
        <h2 className="nb-display fs-64 nb-white nb-m-display" style={{ marginTop: u(21), width: u(440) }}>
          <span className="nb-teal">{d.heading[0]}</span><span>{d.heading[1]}</span>
        </h2>
        <p className="fs-20 nb-lh-16 nb-m-body nb-slab__body" style={{ marginTop: u(61), width: u(420) }}>{d.lead}</p>
        <div className="nb-slab__foot">
          <div className="nb-rule" style={{ height: 1, width: u(432) }} />
          <p className="fs-18 nb-medium nb-lh-n nb-m-small nb-slab__path" style={{ marginTop: u(29), whiteSpace: "pre" }}>{d.path}</p>
          <p className="fs-18 nb-lh-15 nb-on-dark-faint nb-m-small" style={{ marginTop: u(11), width: u(420) }}>{d.pathNote}</p>
        </div>
      </At>
    </Board>
  );
}

/* ---------- 03 · Step 1, search ---------- */
export type D03 = { eyebrow: string; heading: Heading; lead: string; pills: [string, string, string] };
export const d03: D03 = {
  eyebrow: "Step 1 · Search",
  heading: ["Looking for a premium compound.", "It starts in the phone browser."],
  lead: "Buyers arrive from a campaign or a Google search and search by area, compound name or developer. Results open as compounds or properties, with the start price and payment plan in view.",
  pills: ["Mobile web", "iOS & Android app", "Tablet"],
};
export function B03({ d }: { d: D03 }) {
  return (
    <Board h={1460} bg="var(--nb-tint)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} />
      <Fig x={150} y={430} fw={1710} fh={970} i={3}>
        <At x={810} y={200} w={900} rise={false} className="nb-shadow-photo"><Tablet src={asset("03-tablet-screen.webp")} alt="Nawy search results on a tablet" /></At>
        <At x={470} y={130} w={362.06} rise={false}><Phone src={asset("03-phone-app.webp")} alt="Search in the app" /></At>
        <At x={0} y={0} w={421} rise={false}><Phone src={asset("03-phone-web.webp")} alt="Search on the mobile website" /></At>
        <At x={118.5} y={910} i={1} className="nb-glass nb-glass--pill nb-pill">
          <Ico box={24} src="icon-tab-sm.svg" group="20.83% 12.5%" inner="-6.07% -4.72%" />{d.pills[0]}
        </At>
        <At x={527.5} y={910} i={2} className="nb-glass nb-glass--pill nb-pill">
          <Ico box={24} src="icon-phone-device.svg" group="12.5% 29.17%" inner="-4.72% -8.5%" />{d.pills[1]}
        </At>
        <At x={1110} y={880} i={3} className="nb-glass nb-glass--pill nb-pill">
          <Ico box={24} src="icon-monitor.svg" group="16.67% 12.5%" inner="-5.31% -4.72%" />{d.pills[2]}
        </At>
      </Fig>
    </Board>
  );
}

/* ---------- 03b · The switch ---------- */
export type D03b = {
  eyebrow: string; heading: Heading; lead: string;
  chartLabel: string; before: string; beforeValue: string; after: string; afterValue: string;
  big: string; bigText: string;
};
export const d03b: D03b = {
  eyebrow: "The fix",
  heading: ["Most buyers wanted units,", "not compounds."],
  lead: "Search results used to open on compounds only, so buyers had to enter each compound to find a unit, and many left there. One button now lets them switch between compounds and properties.",
  chartLabel: "Drop-off on the search results page",
  before: "Before", beforeValue: "58%",
  after: "After the switch", afterValue: "13%",
  big: "13%",
  bigText: "of buyers now leave the results page, down from 58%. Most of them go straight to units.",
};
export function B03b({ d }: { d: D03b }) {
  return (
    <Board h={1320} bg="var(--nb-page)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} />
      <At x={120} y={470} w={620} h={240} i={3} className="nb-chart">
        <p className="fs-20 nb-medium nb-grey nb-lh-n nb-nowrap nb-m-body">{d.chartLabel}</p>
        <p className="fs-18 nb-medium nb-muted nb-lh-n nb-m-small" style={{ marginTop: u(40) }}>{d.before}</p>
        <div className="nb-chart__row" style={{ marginTop: u(9) }}>
          <Bar className="nb-chart__bar" style={{ width: u(406), background: "var(--nb-line)", "--nb-bar-pct": parseFloat(d.beforeValue) } as React.CSSProperties} />
          <span className="fs-28 nb-semibold nb-muted nb-lh-n nb-m-title"><CountUp value={d.beforeValue} /></span>
        </div>
        <p className="fs-18 nb-medium nb-navy nb-lh-n nb-m-small" style={{ marginTop: u(30) }}>{d.after}</p>
        <div className="nb-chart__row" style={{ marginTop: u(9) }}>
          <Bar className="nb-chart__bar" style={{ width: u(91), background: "var(--nb-teal)", "--nb-bar-pct": parseFloat(d.afterValue) } as React.CSSProperties} i={2} />
          <span className="fs-28 nb-semibold nb-navy nb-lh-n nb-m-title"><CountUp value={d.afterValue} /></span>
        </div>
      </At>
      <At x={110} y={760} as="p" i={4} className="fs-220 nb-medium nb-navy nb-lh-n nb-track-giant nb-nowrap nb-m-giant">
        <CountUp value={d.big} />
      </At>
      <At x={120} y={1040} w={620} as="p" i={5} className="nb-lead nb-m-body">{d.bigText}</At>
      <Fig x={1023} y={390} fw={704} fh={878} i={3}>
        <At x={25.644} y={11.494} w={355.49} rise={false} className="nb-shadow-photo">
          <div style={{ transform: "rotate(-4deg)" }}><Phone src={asset("03-phone-web.webp")} alt="Results as compounds" /></div>
        </At>
        <At x={322.034} y={58.114} w={355.49} rise={false} className="nb-shadow-photo">
          <div style={{ transform: "rotate(4deg)" }}><Phone src={asset("03b-phone-properties.webp")} alt="Results as properties" /></div>
        </At>
        <At x={5} y={612} w={680} h={266} i={2} className="nb-glass nb-glass--switch">
          <Img src={asset("03b-switch-compounds.webp")} alt="Switch set to compounds" className="nb-img--contain"
               style={{ position: "absolute", left: u(39.25), top: u(26.5), width: u(598.5), height: u(95) }} />
          <Img src={asset("03b-switch-properties.webp")} alt="Switch set to properties" className="nb-img--contain"
               style={{ position: "absolute", left: u(39.25), top: u(137.5), width: u(598.5), height: u(95) }} />
        </At>
      </Fig>
    </Board>
  );
}

/* ---------- 03c · Web on tablet ---------- */
export type D03c = { planLabel: string; planValue: string; planYears: string; switchLabel: string; switchValue: string };
export const d03c: D03c = {
  planLabel: "Payment plan", planValue: "5% downpayment", planYears: "12 years",
  switchLabel: "Results view", switchValue: "Compounds  /  Properties",
};
export function B03c({ d }: { d: D03c }) {
  return (
    <Board h={1240} bg="var(--nb-brand-gradient)" label="Nawy on a tablet">
      <div className="nb-layer" aria-hidden="true"><Img className="nb-img" src={asset("03c-grid.svg")} alt="" /></div>
      <Fig x={0} y={0} fw={1920} fh={1240} i={0} className="nb-fig--bleed">
        <At x={332} y={140} w={1256} rise={false} className="nb-shadow-ipad"><Tablet src={asset("03c-tablet-screen.webp")} alt="Nawy home page on a tablet" /></At>
        <At x={90} y={479} w={407} h={108} i={1} className="nb-glass nb-glass--solid">
          <p className="fs-14 nb-medium nb-grey nb-lh-n" style={{ position: "absolute", left: u(18.5), top: u(14.5) }}>{d.planLabel}</p>
          <p className="fs-28 nb-semibold nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(18.5), top: u(38.5) }}>{d.planValue}</p>
          <p className="fs-17 nb-medium nb-blue nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(312.5), top: u(49.5) }}>{d.planYears}</p>
        </At>
        <At x={160} y={745} w={300} h={112} i={2} className="nb-glass nb-glass--solid">
          <p className="fs-14 nb-medium nb-grey nb-lh-n" style={{ position: "absolute", left: u(18.5), top: u(14.5) }}>{d.switchLabel}</p>
          <div className="nb-switchpill" style={{ position: "absolute", left: u(18.5), top: u(48.5) }}>
            <span className="fs-15 nb-semibold nb-white nb-lh-n" style={{ whiteSpace: "pre" }}>{d.switchValue}</span>
          </div>
        </At>
        <At x={363} y={171} w={1194} h={834} rise={false} className="nb-screen-blend">
          <Img className="nb-img" src={asset("03c-reflection-b.svg")} alt="" />
        </At>
        <At x={1406} y={362} w={537} h={878} i={3} className="nb-hand">
          <Img src={asset("hand-app.webp")} alt="The Nawy app in a hand"
               style={{ position: "absolute", height: "100.02%", left: "-151.4%", top: "-0.01%", width: "381.75%", maxWidth: "none" }} />
        </At>
      </Fig>
    </Board>
  );
}

/* ---------- 04 · Step 2, judge the home ---------- */
export type D04 = { eyebrow: string; heading: Heading; lead: string; labels: [string, string, string]; desktop: string };
export const d04: D04 = {
  eyebrow: "Step 2 · Judge the home",
  heading: ["One home, read in seconds.", "Photos, plan and map."],
  lead: "Buyers reach the unit page from a compound page or straight from the properties view. It opens on the photos, with the masterplan and map one tap away, then the developer and resale prices and the payment plan.",
  labels: ["Gallery", "Masterplan", "Map"],
  desktop: "Desktop · unit page",
};
export function B04({ d }: { d: D04 }) {
  return (
    <Board h={1500} bg="var(--nb-strong)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} tone="dark" second="nb-white" leadClass="nb-muted" />
      <Fig x={100} y={470} fw={1760} fh={910} i={3}>
        <At x={0} y={0} w={1150} rise={false} className="nb-shadow-photo"><Laptop src={asset("04-laptop-unit.webp")} alt="The unit page on desktop" /></At>
        <At x={999.566} y={68.006} w={320} rise={false} className="nb-shadow-photo">
          <div style={{ transform: "rotate(-7deg)" }}><Phone src={asset("04-phone-gallery.webp")} alt="Unit gallery" /></div>
        </At>
        <At x={1200} y={30} w={320} rise={false} className="nb-shadow-photo"><Phone src={asset("04-phone-masterplan.webp")} alt="Unit on the masterplan" /></At>
        <At x={1398.046} y={107.006} w={320} rise={false} className="nb-shadow-photo">
          <div style={{ transform: "rotate(7deg)" }}><Phone src={asset("04-phone-map.webp")} alt="Unit on the map" /></div>
        </At>
        <At x={20} y={780} w={260} h={48} i={1} className="nb-tag">{d.desktop}</At>
        {d.labels.map((l, i) => (
          <At key={i} x={[980, 1230, 1490][i]} y={860} w={200} h={48} i={2 + i} className="nb-tag">{l}</At>
        ))}
      </Fig>
    </Board>
  );
}

/* ---------- 04b · Scene: at the compound ---------- */
export type D04b = { eyebrow: string; heading: Heading; lead: string; url: string; facts: { label: string; value: string }[] };
export const d04b: D04b = {
  eyebrow: "On site",
  heading: ["Standing at the gate,", "the price plan is in his hand."],
  lead: "Down payment, instalment years and offers sit on the unit page, so the buyer can weigh the price plan wherever they are, even at the compound gate.",
  url: "nawy.com/compounds/new-cairo",
  facts: [
    { label: "Down payment", value: "from 5%" },
    { label: "Instalments", value: "up to 12 years" },
    { label: "Offers", value: "shown on the unit" },
  ],
};
const ICONS_04b = ["icon-trend.svg", "icon-calendar.svg", "icon-tag-white.svg"];
export function B04b({ d }: { d: D04b }) {
  return (
    <Board h={1420} bg="var(--nb-page)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} headingW={1100} />
      <Fig x={60} y={380} fw={1800} fh={980} i={3} className="nb-fig--scene">
        <div className="nb-frame" style={{ borderRadius: "var(--r-48)" }}>
          <Img className="nb-crop" src={asset("04b-photo-gate.webp")} alt="A buyer at the compound gate"
               style={{ left: u(-60), top: u(-60), width: u(1920), height: u(1080) }} />
        </div>
        <At x={48} y={44} w={470} h={64} i={1} className="nb-glass nb-glass--tab">
          <Img src={asset("icon-globe.svg")} alt="" style={{ position: "absolute", left: u(20.5), top: u(18.5), width: u(24), height: u(24) }} />
          <p className="fs-18 nb-medium nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(56.5), top: u(17.5) }}>{d.url}</p>
        </At>
        {d.facts.map((f, i) => (
          <At key={i} x={1420} y={300 + i * 150} w={340} h={124} i={2 + i} desk className="nb-glass nb-glass--fact">
            <div className="nb-icon-tile nb-icon-tile--navy" style={{ position: "absolute", left: u(18.5), top: u(26.5) }}>
              <Img src={asset(ICONS_04b[i])} alt="" style={{ width: u(32), height: u(32) }} />
            </div>
            <p className="fs-16 nb-medium nb-grey nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(106.5), top: u(30.5) }}>{f.label}</p>
            <p className="fs-24 nb-semibold nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(106.5), top: u(54.5) }}>{f.value}</p>
          </At>
        ))}
      </Fig>
      {/* Below 768 the chips would shrink with the photo; they sit under it. */}
      <At x={60} y={1380} className="nb-mob nb-m-facts" as="div">
        {d.facts.map((f, i) => (
          <div key={i} className="nb-m-fact">
            <span className="nb-icon-tile nb-icon-tile--navy"><Img src={asset(ICONS_04b[i])} alt="" /></span>
            <span><span className="nb-grey nb-m-small">{f.label}</span><span className="nb-semibold nb-navy nb-m-title">{f.value}</span></span>
          </div>
        ))}
      </At>
    </Board>
  );
}

/* ---------- 05 · Step 3, call ---------- */
export type D05 = { eyebrow: string; heading: Heading; lead: string; cards: { title: string; body: string }[]; desktop: string };
export const d05: D05 = {
  eyebrow: "Step 3 · Call",
  heading: ["A person is one tap away.", "On every screen."],
  lead: "Call and WhatsApp stay fixed at the bottom of the phone and next to the price on desktop. Every call or chat becomes a lead in the CRM, and a sales agent follows up.",
  cards: [
    { title: "Call", body: "Fixed at the bottom of every unit page." },
    { title: "WhatsApp", body: "Ask about instalments and offers in chat." },
  ],
  desktop: "Desktop: next to the price",
};
const ICONS_05 = [
  { src: "icon-call.svg", group: "16.67% 20.83% 22.92% 18.75%", inner: "-5.86%" },
  { src: "icon-whatsapp.svg", group: "15.65% 14.4% 17.68% 18.75%", inner: "-5.31% -5.3%" },
];
export function B05({ d }: { d: D05 }) {
  return (
    <Board h={1300} bg="var(--nb-tint)" label={d.eyebrow}>
      <Header eyebrow={d.eyebrow} heading={d.heading} lead={d.lead} />
      <Fig x={140} y={392} fw={1780} fh={908} i={3} className="nb-fig--bleed">
        <At x={860} y={78} w={1500} rise={false} className="nb-shadow-photo"><Laptop src={asset("05-laptop-properties.webp")} alt="Properties on desktop with call next to the price" /></At>
        <At x={375} y={85} w={785} h={1090} rise={false} className="nb-hand nb-hand--soft">
          <Img src={asset("hand-app.webp")} alt="Call and WhatsApp fixed on the unit page"
               style={{ position: "absolute", height: "110.37%", left: "-144.09%", top: "-10.35%", width: "366.61%", maxWidth: "none" }} />
        </At>
        {d.cards.map((c, i) => (
          <At key={i} x={i * 70} y={248 + i * 240} w={380} h={190} i={1 + i} className="nb-glass nb-glass--pill nb-glass--r24">
            <div style={{ position: "absolute", left: u(26.5), top: u(28.5) }}><Ico box={34} {...ICONS_05[i]} /></div>
            <p className="fs-26 nb-medium nb-navy nb-lh-n nb-nowrap" style={{ position: "absolute", left: u(26.5), top: u(82.5) }}>{c.title}</p>
            <p className="fs-16 nb-grey nb-lh-n" style={{ position: "absolute", left: u(26.5), top: u(122.5), width: u(320) }}>{c.body}</p>
          </At>
        ))}
        <At x={930} y={0} i={3} className="nb-glass nb-glass--pill nb-pill">
          <Ico box={24} src="icon-monitor.svg" group="16.67% 12.5%" inner="-5.31% -4.72%" />{d.desktop}
        </At>
      </Fig>
    </Board>
  );
}
