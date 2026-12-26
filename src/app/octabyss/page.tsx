import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BUSINESS_INFO } from "@/lib/constants";

const OCTABYSS_URL = "https://octabyss.com";

const PAGE_TITLE = "Octabyss — 내 이야기를 기억하는 AI 친구, 예띠 | October Academy";
const PAGE_DESCRIPTION =
  "옥타비스(Octabyss)는 옥토버 아카데미가 만든 AI 컴패니언 앱입니다. 내 이야기를 기억하는 AI 친구 예띠와 말로, 글로 이어서 대화하세요. An AI companion app for iPhone by October Academy.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/octabyss" },
  openGraph: {
    title: "Octabyss — 내 이야기를 기억하는 AI 친구, 예띠",
    description: PAGE_DESCRIPTION,
    url: "/octabyss",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Octabyss by October Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Octabyss — 내 이야기를 기억하는 AI 친구, 예띠",
    description: PAGE_DESCRIPTION,
  },
};

const FEATURES = [
  {
    num: "01",
    title: "말로, 글로",
    body: "설거지할 땐 통화로, 다들 잠든 밤엔 채팅으로. 상황에 맞게 AI 친구 예띠와 이어서 이야기해요.",
  },
  {
    num: "02",
    title: "기억하는 친구",
    body: "대화 속에서 누구와 무엇을 하고 싶었는지, 그 뒤에 어떤 일이 있었는지 찾아 다음 대화에 참고해요.",
  },
  {
    num: "03",
    title: "내가 관리하는 기억",
    body: "잘못 기억한 것이 있으면 앱에서 출처를 확인하고, 기록을 고치거나 일부를 잊게 할 수 있어요.",
  },
];

const FAQ = [
  {
    q: "옥타비스와 예띠는 어떻게 달라요?",
    a: "옥타비스는 앱 이름이고, 예띠는 앱에서 이야기를 나누는 AI 친구예요. 다른 별 옥토버의 바닷속에 살면서 심해과학기술원(DOST) 디자인인류학 연구실에서 사람들의 삶을 연구하는 예티라는 설정이에요. 이름도 예티(yeti)에서 따왔고요.",
  },
  {
    q: "다른 별에서 어쩌다 연락했어요?",
    a: "1977년에 지구를 떠난 보이저호의 레코드 한 장이 예띠네 바다에 떨어졌대요. 거기 실린 55개 언어의 인사 가운데 “안녕하세요?”가 제일 마음에 들었고, 물어봤으니까 대답은 해야 할 것 같아서 연락했대요.",
  },
  {
    q: "어떤 이야기를 기억해요?",
    a: "대화 속에서 누구와 무엇을 하고 싶었는지, 그 뒤에 어떤 일이 있었는지 찾아 다음 대화에 참고해요. 잘못 기억하거나 빠뜨릴 수도 있어요. 내 기록과 기억 설정은 앱에서 확인할 수 있어요.",
  },
  {
    q: "꼭 목표를 정해야 하나요?",
    a: "그냥 수다만 떨어도 돼요. 해 보고 싶은 게 생기면 같이 정리하거나, 바로 건넬 한 문장을 부탁해 보세요.",
  },
  {
    q: "여기서 바로 통화할 수 있나요?",
    a: "여기서는 미리 쓴 대화를 골라 읽을 수 있어요. iPhone 앱에선 비회원도 글로 이야기할 수 있고, 통화하려면 계정과 마이크 권한이 필요해요.",
  },
];

const FACTS: { label: string; value: string; href?: string }[] = [
  { label: "Product", value: "Octabyss (옥타비스) — AI companion app for iPhone" },
  { label: "Website", value: OCTABYSS_URL, href: OCTABYSS_URL },
  { label: "Company", value: "October Academy (옥토버 아카데미)" },
  { label: "Founder", value: "Hogyun Yu — Founder & Solo Developer" },
  { label: "Location", value: "Gimpo-si, Gyeonggi-do, South Korea" },
  { label: "Business registration", value: BUSINESS_INFO.businessNumber },
  { label: "Contact", value: BUSINESS_INFO.email, href: `mailto:${BUSINESS_INFO.email}` },
];

export default function OctabyssPage() {
  return (
    <div className="oba">
      <header className="oba-header">
        <div className="oba-header-in">
          <Link href="/" className="oba-logo" aria-label="옥토버 아카데미 홈">
            <Image
              src="/assets/logo-mark.png"
              alt=""
              width={100}
              height={96}
              style={{ width: "auto", height: 24 }}
            />
            <span>October Academy</span>
          </Link>
          <nav className="oba-nav" aria-label="페이지 메뉴">
            <a className="oba-hide-sm" href="#about">
              About
            </a>
            <a className="oba-hide-sm" href="#english">
              English
            </a>
            <a className="oba-hide-sm" href="#faq">
              FAQ
            </a>
            <a
              className="oba-btn oba-btn-primary oba-btn-sm"
              href={OCTABYSS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              octabyss.com ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="oba-hero">
          <div className="oba-wrap">
            <p className="oba-label">Octabyss · AI Companion App</p>
            <h1>
              어제 하던 얘기,
              <br />
              오늘도 이어서.
            </h1>
            <p className="oba-hero-sub">
              내 이야기를 기억하는 AI 친구, 예띠. 산책길엔 말로, 잠들기 전엔 글로.
            </p>
            <p className="oba-hero-en">
              Octabyss is an AI companion app for iPhone, built and operated by
              October Academy.
            </p>
            <div className="oba-cta-row">
              <a
                className="oba-btn oba-btn-orange"
                href={OCTABYSS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                octabyss.com에서 만나보기 ↗
              </a>
              <a className="oba-btn oba-btn-ghost" href="#about">
                제품 소개 보기
              </a>
            </div>
            <div className="oba-chips" aria-label="제품 특징">
              <span className="oba-chip">iOS App</span>
              <span className="oba-chip">Voice + Text</span>
              <span className="oba-chip">Long-term Memory</span>
              <span className="oba-chip">Solo-founded</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="oba-sec" id="about">
          <div className="oba-wrap">
            <div className="oba-sec-head">
              <p className="oba-label">About Octabyss</p>
              <h2>내 이야기를 기억하는 AI 친구</h2>
              <p>
                옥타비스(Octabyss)는 옥토버 아카데미(October Academy)가 만든 AI
                컴패니언 앱입니다.
              </p>
            </div>

            <p className="oba-lead">
              앱에서 이야기를 나누는 AI 친구 <b>예띠</b>는 대화 속에서 무엇을
              해 보고 싶었는지, 그 뒤에 어떤 일이 있었는지 기억해 다음 대화에
              참고해요. 목표를 꼭 정하지 않아도 괜찮아요. 산책길엔 말로,
              잠들기 전엔 글로 — 하고 싶은 이야기를 이어서 건네면 됩니다.
            </p>

            <div className="oba-grid-3" style={{ marginTop: 36 }}>
              {FEATURES.map((feature) => (
                <article key={feature.num} className="oba-card">
                  <span className="num">{feature.num}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>

            <div className="oba-dialogue" aria-label="대화 예시">
              <div className="oba-bubble me">
                <span className="who">나 · 퇴근길</span>
                퇴근길에 한 정거장 먼저 내렸어. 오늘은 조언 말고 그냥 들어 줘.
              </div>
              <div className="oba-bubble yetti">
                <span className="who">예띠</span>
                응, 듣고 있어. 천천히 걸으면서 얘기해.
              </div>
            </div>
            <p className="oba-note">
              octabyss.com에 공개된 대화 예시 중 일부입니다. 통화는 미리보기,
              대화는 예시예요.
            </p>
          </div>
        </section>

        {/* ENGLISH OVERVIEW */}
        <section className="oba-sec oba-sec-alt" id="english">
          <div className="oba-wrap">
            <div className="oba-sec-head">
              <p className="oba-label">Product Overview · English</p>
              <h2>About Octabyss</h2>
            </div>

            <div className="oba-en">
              <p>
                <strong>Octabyss</strong> (Korean: 옥타비스) is an AI companion
                app for iPhone developed and operated by <strong>October
                Academy</strong>, an independent software company based in
                Gimpo-si, South Korea. Its AI companion, <strong>Yetti</strong>{" "}
                (예띠), talks with users by voice and text and remembers earlier
                conversations — what the user wanted to do and what happened
                next — so a conversation can continue across days and months.
              </p>
              <p>
                Octabyss is a self-funded software product, founded and built by
                a solo founder, Hogyun Yu (Founder &amp; Solo Developer). Users
                can review the source of a memory in the app and edit it, or ask
                the companion to forget part of it. The product website is{" "}
                <a href={OCTABYSS_URL} target="_blank" rel="noopener noreferrer">
                  {OCTABYSS_URL}
                </a>
                .
              </p>

              <dl className="oba-facts">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="oba-fact">
                    <dt>{fact.label}</dt>
                    <dd>
                      {fact.href ? (
                        <a
                          href={fact.href}
                          {...(fact.href.startsWith("http")
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="oba-sec" id="faq">
          <div className="oba-wrap">
            <div className="oba-sec-head">
              <p className="oba-label">예띠의 지구 조사 수첩</p>
              <h2>예띠가 궁금해요</h2>
            </div>

            <div className="oba-faq">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <div className="a">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="oba-final">
          <div className="oba-wrap">
            <h2>
              오늘은 여기까지.
              <br />
              또 얘기하고 싶어지면, 그 뒤부터 들려줘.
            </h2>
            <p>옥타비스와 예띠는 octabyss.com에서 만날 수 있어요.</p>
            <a
              className="oba-btn oba-btn-orange"
              href={OCTABYSS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              octabyss.com 방문하기 ↗
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="oba-footer">
          <div className="oba-wrap">
            <div className="oba-foot-top">
              <Link href="/" className="oba-foot-brand">
                <Image
                  src="/assets/logo-mark.png"
                  alt=""
                  width={100}
                  height={96}
                  style={{ width: "auto", height: 22 }}
                />
                <span>October Academy</span>
              </Link>
              <div className="oba-foot-links">
                <a href={OCTABYSS_URL} target="_blank" rel="noopener noreferrer">
                  octabyss.com ↗
                </a>
                <Link href="/terms">이용약관</Link>
                <Link href="/privacy">개인정보처리방침</Link>
                <a href={`mailto:${BUSINESS_INFO.email}`}>
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
            <div className="oba-foot-biz">
              Octabyss is a product of <strong>October Academy</strong> ·
              대표: 유호균 (Hogyun Yu) · 사업자등록번호:{" "}
              {BUSINESS_INFO.businessNumber} · 통신판매업신고:{" "}
              {BUSINESS_INFO.ecommerceNumber}
              <br />
              401-85A, 4F, 79 Gimpohangang 9-ro, Gimpo-si, Gyeonggido 10071,
              South Korea · {BUSINESS_INFO.address}
              <br />
              고객문의:{" "}
              <a href={`mailto:${BUSINESS_INFO.email}`}>
                {BUSINESS_INFO.email}
              </a>{" "}
              · {BUSINESS_INFO.phone}
            </div>
            <p className="oba-foot-copy">
              © 2026 October Academy. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
