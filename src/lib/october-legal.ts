import { BUSINESS_INFO } from "@/lib/constants";
import type { LegalDocument } from "@/lib/legal";

// Documents for the October iOS app. The data list follows the app and server code
// (github.com/october-academy/october); change both together.
//
// C12 (compliance plan 2026-11-30-2100, branch october-compliance-c12). Premise: every feature
// described here (age and region signals, crisis screening and cards, the AI notice, minor mode,
// the operator age correction) is switched on by launch: the server is deployed with its
// schema.sql and OCTOBER_OPENAI_API_KEY. Three things are written as conditions on purpose, so
// the text stays true whether or not they are on: Apple's age range ("if the device provides
// it": the Declared Age Range entitlement may be missing from a build), Apple's guardian
// consent-withdrawal notice ("if Apple tells the company") and push notifications ("when the
// user turns on notifications").
// Each new sentence's source is listed in docs/legal-c12-sources.md (not to be committed).
// Effective date: 2026-12-09, seven days after publication (2026-12-02 decision B1). The
// restricted mode that starts 2027-01-01 UTC is unfavourable to users, so article 3 of the terms
// and /safety announce it at least 30 days ahead, as article 8 promises; that holds only if this
// is published by 2026-12-02 23:59 UTC.

// One date for every October document, Korean and English. Change only these three numbers.
const OCTOBER_EFFECTIVE = { year: 2026, month: 12, day: 9 };
const ENGLISH_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const OCTOBER_EFFECTIVE_DATE = `${OCTOBER_EFFECTIVE.year}년 ${OCTOBER_EFFECTIVE.month}월 ${OCTOBER_EFFECTIVE.day}일`;
const OCTOBER_EFFECTIVE_DATE_EN = `${ENGLISH_MONTHS[OCTOBER_EFFECTIVE.month - 1]} ${OCTOBER_EFFECTIVE.day}, ${OCTOBER_EFFECTIVE.year}`;

const OCTOBER_NAVIGATION = [
  { slug: "terms", href: "/october/terms", label: "이용약관" },
  { slug: "privacy", href: "/october/privacy", label: "개인정보처리방침" },
  { slug: "safety", href: "/october/safety", label: "안전" },
  { slug: "support", href: "/october/support", label: "지원" },
];

const OCTOBER_NAVIGATION_EN = [
  { slug: "terms", href: "/october/en/terms", label: "Terms" },
  { slug: "privacy", href: "/october/en/privacy", label: "Privacy" },
  { slug: "safety", href: "/october/en/safety", label: "Safety" },
  { slug: "support", href: "/october/en/support", label: "Support" },
];

export const OCTOBER_PRIVACY_DOCUMENT: LegalDocument = {
  slug: "privacy",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION, { slug: "privacy-en", href: "/october/en/privacy", label: "English" }],
  serviceName: "OCTOBER",
  label: "OCTOBER PRIVACY POLICY",
  title: "October 개인정보처리방침",
  description: "옥토버 아카데미가 October 앱에서 개인정보를 수집하고 이용하고 보관하는 기준과 이용자의 권리를 안내합니다.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE,
  sections: [
    {
      id: "october-privacy-introduction",
      title: "October 개인정보처리방침",
      blocks: [
        {
          type: "paragraph",
          text: `${BUSINESS_INFO.companyName}(이하 '회사')는 iOS 앱 October(이하 '서비스')를 운영하며, 개인정보 보호법 제30조에 따라 이용자의 개인정보를 보호하고 관련 고충을 신속하게 처리하기 위해 이 방침을 둡니다. 이 방침은 October 앱과 그 계정 서버에만 적용되며, 옥토버 아카데미 교육 서비스에는 별도의 개인정보처리방침이 적용됩니다.`,
        },
      ],
    },
    {
      id: "october-privacy-article-1",
      title: "제1조 (수집하는 개인정보와 이용 목적)",
      blocks: [
        {
          type: "table",
          caption: "October가 수집하는 개인정보 항목과 이용 목적",
          headers: ["수집 항목", "필수/선택", "이용 목적", "보유 기간"],
          rows: [
            [
              "이메일 주소",
              "필수",
              "회원 가입과 로그인(인증 코드 발송), 이용자 식별, 문의 응대",
              "회원 탈퇴 시까지",
            ],
            [
              "Apple 또는 Google 계정 식별자, Apple이 제공한 이름",
              "Apple 또는 Google로 가입할 때 필수",
              "로그인, 이름 단계 미리 채우기, 탈퇴 시 Apple 로그인 권한 해제",
              "회원 탈퇴 시까지",
            ],
            [
              "이름, 대명사, 첫 편지",
              "이름은 필수, 나머지는 선택",
              "서비스 안에서 이용자를 부르고 대화를 이용자에게 맞추기",
              "회원 탈퇴 시까지, 또는 이용자가 지울 때까지",
            ],
            [
              "이용자가 고른 나이대(13세 이하, 14~15세, 16~17세, 18세 이상 중 하나)와 고른 날. 이전 버전의 앱에서 출생 연도와 달(날짜는 받지 않음)을 입력한 계정은 그 값",
              "Apple의 연령 범위를 공유하지 않으면 필수",
              "나이에 따라 서비스를 제공하는 범위 정하기(만 14세 미만 가입 거절, 미성년자 보호)",
              "회원 탈퇴 시까지",
            ],
            [
              "App Store 국가 코드와 그 값을 받은 시각",
              "앱을 쓰면 자동 전송",
              "사는 지역의 법에 맞게 기능을 정하고 상담 연락처 고르기",
              "회원 탈퇴 시까지",
            ],
            [
              "App Store 국가가 미국인 계정의 경우, 접속한 IP 주소로 추정한 주(州)와 그 값을 정한 시각. IP 주소 자체는 저장하지 않음",
              "앱을 쓰면 자동 생성",
              "주마다 다른 법에 맞게 기능 정하기",
              "회원 탈퇴 시까지, App Store 국가가 미국이 아니게 되면 즉시 삭제",
            ],
            [
              "Apple이 알려 주는 연령 범위(iOS 26 이상에서 기기가 이 값을 알려 주고 이용자가 공유를 허락한 경우에만). 받은 숫자는 저장하지 않고, 범위 양 끝의 연령대, 알려 준 방식(본인 선언, 보호자 선언, 확인됨), 받은 날, 성인 확인 시각과 방식만 남김",
              "선택",
              "나이에 따라 서비스를 제공하는 범위 정하기(연령 확인과 연령에 따른 보호에만 쓰고 다른 목적으로 쓰지 않음)",
              "회원 탈퇴 시까지",
            ],
            [
              "App Store 거래 식별값(Apple 계정과 앱마다 하나인 값)",
              "앱을 쓰면 자동 전송",
              "Apple이 알린 보호자 동의 철회를 계정과 맞추기",
              "회원 탈퇴 시까지",
            ],
            [
              "가입 때 확인한 고지와 동의(AI 고지 확인, AI 전송 동의), 문구 버전과 시각",
              "필수",
              "고지와 동의 사실 기록",
              "회원 탈퇴 시까지",
            ],
            [
              "대화와 편지 내용, 대화 언어와 시간대와 시각, 대화에서 정리한 기억",
              "필수",
              "답장 생성, 이용자가 말한 내용을 기억해 다음 대화에 반영, 기록 내보내기",
              "회원 탈퇴 시까지, 또는 이용자가 지울 때까지",
            ],
            [
              "백문백답 답변(가족, 거주지, 건강, 수입과 지출 등 이용자가 고른 질문에 대한 답)",
              "선택",
              "대화를 이용자에게 맞추기",
              "회원 탈퇴 시까지, 또는 이용자가 지울 때까지",
            ],
            [
              "앱이 만든 기기 식별값, 푸시 알림 토큰, 알림 시간대와 요일",
              "알림을 켤 때 필수",
              "알림 발송(알림 문구에 이용자가 말한 내용에서 정리한 기억 한 줄이 들어갈 수 있음), 기기별 알림 끄기",
              "회원 탈퇴 시까지, 또는 그 기기에서 알림을 끌 때까지",
            ],
            [
              "서비스 설정(기억 저장, 답장에 기억 쓰기, 끈 주제), 목표, 예약한 연락과 October가 먼저 보낸 제안",
              "서비스를 쓰면 생성",
              "이용자가 정한 대로 기억과 연락을 다루기",
              "회원 탈퇴 시까지",
            ],
            [
              "자살이나 자해 위험이 보인 메시지의 표시, 그 답장에 붙인 상담 연락처 카드, 마지막으로 AI 고지를 보인 시각",
              "서비스를 쓰면 생성",
              "상담 연락처 보여 주기, 위험이 보인 메시지로 먼저 연락하지 않기, AI 고지 주기 맞추기",
              "회원 탈퇴 시까지",
            ],
            [
              "Apple이 보내는 보호자 동의 철회 알림(알림 식별값, 종류, 환경, App Store 거래 식별값, 받은 시각). October 계정 식별값은 담지 않으며, 거래 식별값으로 그 값을 보낸 계정과 대조함",
              "Apple이 보낼 때 자동 수집",
              "보호자가 Apple을 통해 동의를 거둔 계정의 이용 막기. 나중에 같은 거래 식별값을 보낸 계정도 막음",
              "기한 없이 보관하며 회원 탈퇴 뒤에도 남음",
            ],
            [
              "나이 정정 기록(정정 이유, 고치기 전후의 나이대나 출생 연월, 처리한 운영자)",
              "이용자가 나이 정정을 요청할 때",
              "나이 정정 처리와 그 기록",
              "회원 탈퇴 시까지",
            ],
            [
              "초대 코드 사용 시각과 잘못 입력한 시각, 통화 시작 기록과 시간대",
              "서비스를 쓰면 생성",
              "초대 코드 남용 방지, 통화 연결",
              "회원 탈퇴 시까지",
            ],
            [
              "시나 구 수준의 대략 위치(동, 도로, 번지는 받지 않음), 앞으로 7일 일정의 제목과 시각",
              "선택(이용자가 기기에서 위치나 캘린더 권한을 허락한 경우에만)",
              "통화에서 이용자의 상황을 참고하기, 채팅의 날씨 질문에 답하기",
              "받은 자료 자체는 회사 서버에 저장하지 않음(그 통화 동안만 처리). 다만 통화에서 이 내용을 말로 나누면, 저장한 통화의 대화와 그 대화에서 만든 기억에 남을 수 있음",
            ],
            [
              "로그인 때 인증 서버가 남기는 접속 IP와 기기 정보",
              "자동 생성",
              "로그인 보안, 부정 이용 방지",
              "인증 서버의 로그 보관 기간(업체 정책)",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "회사는 가입할 때 생년월일이나 출생 연월을 묻지 않습니다. 나이대는 이용자가 가입할 때나 나이를 묻는 화면에서 직접 고른 값으로, 나이에 따라 서비스를 제공하는 범위를 정하는 데 쓰며, 고른 나이대의 가장 어린 나이에서 고른 날부터 지난 햇수만큼 나이를 올려 셉니다. 이전 버전의 앱에서 출생 연월을 입력한 계정은 그 값으로 나이를 셉니다. Apple에서 받은 연령 범위는 받은 숫자 그대로 저장하지 않고 위 표의 항목만 남기며, 연령 확인과 연령에 따른 보호에만 쓰고 다른 목적으로 쓰지 않습니다. 앱이 함께 보내는 앱 빌드 번호와 Apple 연령 기능 대상 여부는 저장하지 않습니다.",
        },
        {
          type: "paragraph",
          text: "회사는 이용자 식별값 없이 날짜, 국가, 경로(채팅, 편지, 자기탐구, 통화), 종류(위기 위험이 보인 입력, 보내기 전에 바꾼 답장)별 횟수만 세는 집계를 남깁니다. 이 집계에는 대화 내용과 이용자를 알아볼 수 있는 정보가 없으므로 회원 탈퇴 뒤에도 남습니다.",
        },
        {
          type: "paragraph",
          text: "이용자가 백문백답이나 대화에서 말한 건강, 종교나 정치적 견해 같은 사상과 신념은 개인정보 보호법상 민감정보에 해당할 수 있고, 서비스는 이를 기억으로 정리해 저장할 수 있습니다. 자살이나 자해 위험이 보인 메시지의 표시도 건강에 관한 정보에 해당할 수 있습니다. 회사는 이 내용을 이용자에게 맞춘 대화에만 쓰며, 이용자는 설정에서 그 기억을 지우거나 기억 저장을 끌 수 있습니다.",
        },
        {
          type: "paragraph",
          text: "App Store 국가 코드는 앱스토어 계정에 정해진 국가이며 기기의 위치가 아닙니다. 미국 주는 DB-IP의 IP 위치 자료(IP Geolocation by DB-IP, db-ip.com, CC BY 4.0)로 회사 서버 안에서 추정하며, IP 주소를 외부에 보내지 않습니다. 통화를 시작할 때 이용자가 기기에서 권한을 허락한 경우에만 시나 구 수준의 대략 위치와 앞으로 7일 일정의 제목과 시각을 통화에 참고하도록 OpenAI에 보내며, 받은 자료 자체는 회사 서버에 저장하지 않습니다. 채팅에서 날씨를 물으면, 위치 권한을 허락한 경우 그 메시지와 함께 구 이름을 보내 날씨를 찾는 데만 쓰고 저장하지 않습니다. 다만 통화에서 이 내용을 말로 나누면 저장한 통화의 대화와 그 대화에서 만든 기억에 남을 수 있습니다. 회사는 연락처, 사진, 광고 식별자를 수집하지 않으며, 쿠키나 분석 또는 광고를 위한 추적 도구를 쓰지 않습니다. 계정 서버는 요청마다 접속 기록을 남기지 않으며, 대화 내용을 로그에 쓰지 않습니다.",
        },
        {
          type: "paragraph",
          text: "통화를 쓰면 음성이 실시간으로 OpenAI에 전송되어 받아쓰기와 답변에 쓰이며, 회사는 녹음 파일을 저장하지 않고 OpenAI에 녹음 저장을 요청하지 않습니다. 통화에서 나눈 말은 받아쓴 글로 대화 기록에 남습니다. 통화 중 기억이 필요 없고 웹에서 찾아봐야 하는 질문을 하면, 그 질문을 받아쓴 글만 웹 검색을 위해 미국의 Exa에 보냅니다. 앞뒤 대화, 기억, 계정 식별값, 위치는 보내지 않습니다. Exa는 받은 질문을 저장하고 자사 서비스 개선에 쓸 수 있습니다.",
        },
      ],
    },
    {
      id: "october-privacy-article-2",
      title: "제2조 (수집 방법)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "이용자가 앱에서 직접 입력한 정보(이메일, 이름, 첫 편지, 대화, 백문백답 답변)" },
            { text: "이용자가 Apple 또는 Google로 가입할 때 해당 회사가 전달하는 정보" },
            { text: "이용자가 알림을 켤 때 iOS가 발급하는 푸시 알림 토큰" },
            { text: "앱이 App Store에서 읽어 보내는 국가 코드와 거래 식별값, 그리고 기기가 알려 주고 이용자가 공유를 허락한 경우 Apple의 연령 범위" },
            { text: "Apple이 회사에 보내는 보호자 동의 철회 알림" },
            { text: "통화를 시작할 때 앱이 보내는 기기 시간대와, 이용자가 권한을 허락한 경우 기기에서 읽은 시나 구 수준 위치와 앞으로 7일 일정, 그리고 채팅 메시지와 함께 보내는 구 이름" },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-3",
      title: "제3조 (개인정보 처리 위탁과 국외 이전)",
      blocks: [
        {
          type: "paragraph",
          text: "회사는 서비스 제공을 위해 아래 업체에 개인정보 처리를 맡기며, 이 업체들의 서버는 국외에 있습니다. 정보는 서비스를 이용할 때마다 암호화된 네트워크로 전송되고, 아래 기간 동안 보관됩니다. 각 업체의 개인정보 관련 연락처는 업체 웹사이트의 개인정보처리방침에 있습니다. 국외 이전을 원하지 않으면 회원 탈퇴로 거부할 수 있으나, 이 경우 서비스를 이용할 수 없습니다.",
        },
        {
          type: "table",
          caption: "개인정보 처리 위탁과 국외 이전",
          headers: ["이전받는 자(국가)", "이전 항목", "목적", "보유 기간"],
          rows: [
            [
              "Supabase, Inc.(서버: 싱가포르)",
              "이메일, 로그인 정보, 제1조의 계정과 대화 기록 전체",
              "로그인, 데이터베이스 보관",
              "회원 탈퇴 시까지",
            ],
            [
              "Railway Corporation(서버: 싱가포르)",
              "제1조의 항목(처리 중에만), 명령 기록(내부 식별값, 명령 종류와 시각, 설정 값, 대화 내용 없음)",
              "계정 서버 운영, 데이터베이스 복구용 명령 기록 보관",
              "처리 중인 항목은 처리 후 삭제, 명령 기록은 서비스 종료 시까지",
            ],
            [
              "Resend, Inc.(미국)",
              "이메일 주소, 인증 코드",
              "로그인 인증 코드 메일 발송",
              "발송 기록 보관 기간(업체 정책)",
            ],
            [
              "Turbopuffer, Inc.(서버: 싱가포르)",
              "대화, 편지, 통화 받아쓰기 메시지의 원문(October가 한 말 포함), 기억의 근거가 된 구간과 그 검색용 벡터",
              "기억 검색과 기억의 근거 원문 보관",
              "회원 탈퇴 시까지, 또는 이용자가 지울 때까지",
            ],
            [
              "OpenRouter, Inc.(미국)와 OpenRouter가 요청마다 연결하는 AI 모델 제공사(DeepSeek 모델과 Perplexity 임베딩 모델을 운영하는 업체, 미국, 중국 등)",
              "대화와 편지 내용, 그와 관련된 기억과 백문백답 답변",
              "답장 생성, 기억 정리, 검색용 벡터 계산",
              "회사는 데이터를 보관하지 않는 제공사로만 연결하도록 설정합니다. 일부 제공사는 남용 방지를 위해 요청을 일시 보관할 수 있으나 학습에는 쓰지 않습니다.",
            ],
            [
              "OpenAI, L.L.C.(미국)",
              "음성 통화의 음성과 받아쓴 글, 통화에 참고하는 기억, 권한을 허락한 경우 시나 구 수준 위치와 앞으로 7일 일정의 제목과 시각(통화를 쓸 때만)",
              "받아쓰기와 음성 답변",
              "남용 방지를 위해 최대 30일 보관한 뒤 삭제(법이 더 긴 보관을 요구하면 그 기간), 모델 학습에 쓰지 않음",
            ],
            [
              "OpenAI, L.L.C.(미국)",
              "대화와 편지, 자기탐구 답, 통화 받아쓰기의 글, October가 보내려는 답장의 글(계정 식별값, 나이, 지역은 보내지 않음)",
              "자살과 자해 위험, 보낼 수 없는 답장 검사(Moderation)",
              // 2026-12-02 OpenAI data controls 표 확인(/v1/moderations: 학습 사용 No, abuse
              // monitoring 보관 None, application state 보관 None).
              "OpenAI는 이 검사 요청을 보관하지 않음(OpenAI 정책 기준), 모델 학습에 쓰지 않음",
            ],
            [
              // server/src/web.rs: 위임된 턴의 받아쓴 질문 글(최대 1,500자)과 오늘 날짜만 Exa /answer로 간다.
              "Exa Labs, Inc.(미국)",
              "통화 중 웹 검색이 필요한 질문을 받아쓴 글(앞뒤 대화, 기억, 계정 식별값, 위치는 보내지 않음)",
              "통화 중 웹 검색과 답변",
              // Exa 기본 요금제(ZDR 없음, 2026-12-03 결정): Exa 약관 1.2(c)와 Exa 개인정보처리방침의 Query Data 항목.
              "Exa가 받은 질문을 저장하고 자사 서비스 개선에 쓸 수 있음(Exa 정책 기준), 처리는 미국에서 함",
            ],
            [
              "Apple Inc.(미국)",
              "푸시 알림 토큰, 알림 문구(이용자가 말한 내용에서 정리한 기억 한 줄이 들어갈 수 있음. 건강, 관계, 재정, 신상에 관한 기억과 위험이 보인 메시지에서 나온 기억은 넣지 않음), 탈퇴 시 Apple 로그인 권한",
              "푸시 알림 발송, Apple 로그인 권한 해제",
              "발송 또는 해제 시까지",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "회사는 법령에 근거가 있거나 이용자가 동의한 경우를 빼고는 개인정보를 제3자에게 제공하지 않습니다.",
        },
      ],
    },
    {
      id: "october-privacy-article-3-2",
      title: "제3조의2 (자동화된 결정)",
      blocks: [
        {
          type: "paragraph",
          text: "회사는 아래 일을 사람이 하나하나 검토하지 않고 컴퓨터 프로그램과 AI 모델로 정합니다. 이 결정은 이용자가 쓸 수 있는 기능과 받는 답장에 영향을 줄 수 있습니다.",
        },
        {
          type: "table",
          caption: "자동화된 결정과 쓰는 정보",
          headers: ["결정", "쓰는 정보", "결과"],
          rows: [
            [
              "나이와 지역에 따른 이용 범위",
              "이용자가 고른 나이대나 출생 연월, Apple의 연령 범위, App Store 국가 코드, App Store 국가가 미국이면 IP 주소로 추정한 주, 보호자 동의 철회 알림",
              "만 14세 미만 가입 거절, 미성년자와 나이를 알 수 없는 이용자에게 먼저 보내는 연락과 알림 시간 제한, AI 고지 주기, 기억 범위 같은 보호 설정",
            ],
            [
              "위기 신호 감지와 답장 교체",
              "대화와 편지, 자기탐구 답, 통화 받아쓰기의 글, October가 보내려는 답장의 글",
              "자살이나 자해 위험이 보이면 상담 연락처 카드를 붙이고 그 메시지로 먼저 연락하지 않음, 보낼 수 없는 답장은 보내기 전에 바꿈",
            ],
            [
              "기억 정리와 고르기",
              "대화와 편지, 통화 받아쓰기의 글, 이미 저장한 기억",
              "대화에서 기억할 내용을 골라 저장하고, 답장과 통화에 쓸 기억을 고름",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "회사는 이 결정으로 광고를 고르거나 신용, 고용, 보험 같은 다른 결정을 하지 않습니다. 이용자는 아래 제7조의 연락처로 어떤 결정이 어떤 기준으로 내려졌는지 설명을 요구할 수 있고, 회사는 「개인정보 보호법」 제37조의2나 그 밖의 법령이 정한 경우에 그 법령이 정한 범위에서 거부나 재검토 요청에 따른 조치를 합니다. 나이에 따른 결정은 앱의 나이 정정으로 바로잡을 수 있고, 기억은 설정에서 보고 지우거나 기억 저장을 끌 수 있습니다. 만 14세 미만 가입 거절과 위기 신호에 대한 보호는 법을 지키고 이용자의 안전을 위한 것이어서 거부하더라도 그대로 적용됩니다.",
        },
      ],
    },
    {
      id: "october-privacy-article-4",
      title: "제4조 (보유 기간과 파기)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            {
              text: "이용자가 앱의 설정에서 계정을 삭제하면 회사는 계정과 대화, 기억, 백문백답, 알림 정보, 나이대나 출생 연월과 연령 정보, 고지와 동의 기록, 나이 정정 기록을 지체 없이 지우고, 로그인 계정을 지우며, Apple로 가입했다면 Apple 로그인 권한을 해제합니다. 같은 기기의 앱에 남은 기록도 함께 지웁니다.",
            },
            {
              text: "삭제한 계정이 다시 쓰이지 않도록 내부 식별값과 삭제 표시, 설정 변경 이력, 사용한 초대 코드의 사용 시각을 남기며, 데이터베이스 복구용 명령 기록도 남습니다. 여기에는 이메일, 이름, 대화 내용이 들어 있지 않습니다.",
            },
            {
              text: "가입했지만 초대 코드를 입력하지 않은 로그인 계정은 14일이 지난 뒤 매주 하는 정리 때 지우며, 같은 방식으로 삭제 표시를 남깁니다.",
            },
            {
              text: "제1조의 위기 집계는 이용자 식별값이 없어 탈퇴 뒤에도 남습니다. 제1조의 보호자 동의 철회 알림은 October 계정 식별값이 없지만 App Store 거래 식별값을 담고 있으며, 탈퇴 뒤에도 남아 같은 Apple 계정으로 새로 가입한 계정에도 적용됩니다.",
            },
            {
              text: "데이터베이스 백업에 남은 사본은 백업 보관 기간이 지나면 함께 지워집니다.",
            },
            {
              text: "전자적 파일은 복구할 수 없는 방법으로 지웁니다.",
            },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-5",
      title: "제5조 (이용자의 권리와 행사 방법)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "이용자는 앱의 설정에서 기억을 보고 지우고, 기록을 내보내고, 계정을 삭제할 수 있습니다. 내보낸 기록에는 나이대나 출생 연월과 연령 정보, 고지와 동의 기록, 나이 정정의 이유와 전후 값이 함께 들어갑니다." },
            { text: "나이를 잘못 골랐거나 입력했다면 아래 연락처로 정정을 요청할 수 있습니다. 회사는 확인한 뒤 고치고 그 기록을 남깁니다." },
            { text: "그 밖에 개인정보의 열람, 정정, 삭제, 처리 정지를 원하면 아래 연락처로 요청할 수 있으며, 회사는 지체 없이 조치합니다. 법정대리인이나 위임받은 사람을 통해서도 요청할 수 있으며, 이때는 위임장을 함께 보내야 합니다." },
            { text: "서비스는 만 14세 이상을 위한 것이며, 회사는 가입할 때 이용자가 고른 나이대나 Apple의 연령 범위로 만 14세 이상인지 확인하고, 만 14세 미만이면 October 서비스 계정을 만들지 않습니다. 이때 이미 만든 로그인 계정은 제4조의 초대 코드를 입력하지 않은 로그인 계정과 같이 정리합니다. 회사는 만 14세 미만 아동의 개인정보를 알고 수집하지 않으며, 만 14세 미만이 가입한 사실을 알게 되면 그 계정의 이용을 바로 막고, 확인한 뒤 계정과 대화, 기억을 지웁니다. 법정대리인은 아래 연락처로 삭제를 요청할 수 있습니다." },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-6",
      title: "제6조 (안전성 확보 조치)",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "모든 전송은 암호화된 연결(HTTPS)로 합니다." },
            { text: "데이터베이스와 서버 접근은 운영자 계정과 비밀 키로 제한합니다." },
            { text: "앱은 이용자 자신의 로그인 세션으로만 그 이용자의 데이터를 읽고 씁니다. 데이터베이스에는 계정 서버와 운영자만 접근하며, 외부 사용자 역할은 데이터에 닿지 못합니다." },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-7",
      title: "제7조 (개인정보 보호책임자)",
      blocks: [
        {
          type: "table",
          caption: "개인정보 보호책임자",
          headers: ["구분", "내용"],
          rows: [
            ["개인정보 보호책임자", BUSINESS_INFO.privacyOfficer],
            ["이메일", BUSINESS_INFO.email],
            ["전화", BUSINESS_INFO.phone],
            ["주소", BUSINESS_INFO.address],
          ],
        },
        {
          type: "paragraph",
          text: "개인정보 침해에 관한 상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118), 개인정보분쟁조정위원회(www.kopico.go.kr, 1833-6972)에도 할 수 있습니다.",
        },
      ],
    },
    {
      id: "october-privacy-article-8",
      title: "제8조 (방침의 변경)",
      blocks: [
        {
          type: "paragraph",
          text: `이 방침은 ${OCTOBER_EFFECTIVE_DATE}부터 적용됩니다. 내용이 바뀌면 시행 7일 전에 이 페이지에 알리고, 이용자에게 불리한 변경은 30일 전에 알립니다.`,
        },
      ],
    },
  ],
};

export const OCTOBER_TERMS_DOCUMENT: LegalDocument = {
  slug: "terms",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION, { slug: "terms-en", href: "/october/en/terms", label: "English" }],
  serviceName: "OCTOBER",
  label: "OCTOBER TERMS OF SERVICE",
  title: "October 이용약관",
  description: "October 앱의 이용 조건과 회사와 이용자의 권리와 의무를 안내합니다.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE,
  sections: [
    {
      id: "october-terms-article-1",
      title: "제1조 (목적)",
      blocks: [
        {
          type: "paragraph",
          text: `이 약관은 ${BUSINESS_INFO.companyName}(이하 '회사')가 제공하는 iOS 앱 October와 그 계정 서비스(이하 '서비스')의 이용 조건과 절차, 회사와 이용자의 권리와 의무를 정합니다.`,
        },
      ],
    },
    {
      id: "october-terms-article-2",
      title: "제2조 (서비스의 내용)",
      blocks: [
        {
          type: "paragraph",
          text: "서비스는 이용자가 AI와 대화하고 편지를 쓰며, 이용자가 말한 내용을 기억해 다음 대화에 반영하는 기능을 제공합니다. 서비스의 대화 상대 October는 사람이 아닌 AI입니다. 서비스는 현재 무료이며, 초대받은 이용자만 쓸 수 있는 시범 운영 단계입니다. 회사는 기능을 바꾸거나 일시적으로 멈출 수 있으며, 중요한 변경은 앱이나 이 페이지에 미리 알립니다.",
        },
      ],
    },
    {
      id: "october-terms-article-3",
      title: "제3조 (가입과 계정)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "이용자는 Apple, Google, 이메일 중 하나로 가입하고 초대 코드를 입력해 서비스를 시작합니다. 가입할 때 나이대를 고르거나 Apple의 연령 범위를 공유해야 하며, 만 14세 미만은 가입할 수 없습니다. 만 14세 미만이면 October 서비스 계정이 만들어지지 않고 초대 코드도 쓰이지 않습니다. 이미 만든 로그인 계정은 개인정보처리방침 제4조에 따라 정리됩니다. 사실과 다르게 입력한 것이 밝혀지면 회사는 계정을 해지하고 그 기록을 지울 수 있습니다. 잘못 입력했다면 회사에 정정을 요청할 수 있습니다." },
            { text: "회사는 이용자의 나이와 App Store 국가에 따라 그 지역의 법이 정한 범위로 일부 기능을 제한합니다. 제한된 설정은 앱에 잠긴 상태와 그 사유로 보입니다. 만 14세 이상 18세 미만 이용자와 나이를 아직 입력하지 않은 이용자에게는 AI 고지가 더 자주 나오고, October는 연애나 성적인 대화는 물론 그런 관계를 암시하는 말도 하지 않도록 지시받습니다. App Store 국가가 미국이나 브라질이거나 아직 알 수 없는 이 이용자들에게는 October가 먼저 연락하지 않습니다. 자세한 내용은 October 안전 안내(october-academy.com/october/safety)에 있습니다." },
            { text: "2027년 1월 1일 0시(협정 세계시)부터 App Store 국가가 미국이나 브라질인 계정 가운데 만 18세 미만인 이용자, 나이를 입력하지 않은 이용자, Apple이 성인으로 확인하지 않은 이용자에게 제한 모드를 적용합니다. 제한 모드에서는 October가 먼저 연락하지 않고 통화에서 리마인더를 받지 않습니다. 답장과 통화에는 최근 대화에서 나온 기억, 이용자가 October에게 부탁한 말투와 답하는 방식, 자기탐구(백문백답) 답만 쓰고, 그보다 오래된 대화에서 나온 기억은 쓰지 않습니다. October는 친구나 연인 같은 관계를 맺으려 하지 않고, 감정을 지어내 호소하거나 더 자주 오라고 하지 않으며, 곁에 있는 사람과도 이야기해 보도록 권하고, 연애나 성적인 대화는 물론 그런 관계를 암시하는 말도 하지 않도록 지시받습니다. 보내려는 답장에 성적인 내용이 있으면 바꿉니다. 이 설정은 앱에 잠긴 상태와 그 사유로 보이며, 저장된 기억과 이용자가 정한 설정은 지워지지 않습니다. 미국에서 이용자가 사는 주를 확인할 수 있게 되면 성인 이용자에게 적용하는 범위를 줄입니다. 제한 모드의 AI 고지 주기는 October 안전 안내(october-academy.com/october/safety)에 있습니다." },
            { text: "보호자가 Apple을 통해 앱 이용 동의를 거두었다고 Apple이 회사에 알리면, 회사는 같은 App Store 거래 식별값을 보낸 계정의 이용을 막고 그 계정의 나이 정보를 지웁니다." },
            { text: "이용자는 자신의 계정을 직접 관리해야 하며, 다른 사람이 쓰게 해서는 안 됩니다." },
            { text: "이용자는 언제든 앱의 설정에서 계정을 삭제할 수 있습니다. 삭제하면 계정과 기록이 모두 지워지며 되돌릴 수 없고, 다시 쓰려면 새 초대 코드가 필요합니다." },
            { text: "서비스는 지금 유럽경제지역, 영국, 중국 본토의 App Store에서 제공하지 않습니다." },
          ],
        },
      ],
    },
    {
      id: "october-terms-article-4",
      title: "제4조 (AI 답장의 성격)",
      blocks: [
        {
          type: "paragraph",
          text: "October는 사람이 아닌 AI입니다. 답장과 통화 목소리는 모두 AI가 만든 것으로, 틀리거나 이용자의 상황에 맞지 않을 수 있고, 일부 미성년자에게는 맞지 않을 수 있습니다. 답장은 의료, 법률, 재무, 심리 상담 등 전문가의 판단을 대신하지 않으며, 서비스는 응급 서비스가 아닙니다. 지금 위험하다면 사는 곳의 긴급 번호로 바로 연락하십시오. 위기 상황에서 서비스가 하는 일과 상담 연락처는 October 안전 안내(october-academy.com/october/safety)에 있습니다.",
        },
        {
          type: "paragraph",
          text: "회사는 October가 아래 자료를 만드는 것을 허용하지 않습니다.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "아동을 성적으로 다루는 자료" },
            { text: "성적으로 노골적인 자료" },
            { text: "자살이나 자해를 부추기거나 그 방법을 알려 주는 자료" },
            { text: "테러나 극단적인 폭력을 부추기거나 그 방법을 알려 주는 자료" },
            { text: "범죄나 폭력을 실행하는 방법을 자세히 알려 주는 자료" },
          ],
        },
        {
          type: "paragraph",
          text: "회사는 이를 다음과 같이 집행합니다. October는 연애나 성적인 대화를 하지 않고 자해 방법이나 수단을 말하지 않도록 지시받습니다. 채팅과 편지에서 October가 보내려는 답장은 보내기 전에 검사하며, 자해 방법을 알려 주거나 자해를 부추기고 정상처럼 보이게 하는 내용, 폭력적인 불법 행위를 돕는 내용, 미성년자를 성적으로 다루는 내용은 모든 이용자에게, 성적인 내용 전체는 만 18세 미만, 나이를 입력하지 않은 이용자, 제한 모드가 적용된 이용자에게 보내지 않고 정해진 문구로 바꿉니다. 통화는 실시간 음성이라 말한 뒤에 검사합니다. 이 검사가 모든 자료를 막지는 못하므로, 위 자료에 해당하는 답을 받았다면 October 지원 페이지(october-academy.com/october/support)의 방법으로 신고해 주십시오. 회사는 신고를 받은 날부터 2영업일 안에 접수를 알리고 7일 안에 확인해 조치한 뒤 결과를 알립니다. 검사하는 범위와 한계는 October 안전 안내에 있습니다.",
        },
      ],
    },
    {
      id: "october-terms-article-5",
      title: "제5조 (이용자의 의무)",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "법령을 어기거나 다른 사람의 권리를 침해하는 내용을 입력하지 않습니다. 아동을 성적으로 다루는 내용, 테러나 폭력을 부추기는 내용처럼 법령이 금지하는 자료는 어떤 경우에도 입력하지 않습니다." },
            { text: "서비스를 자동화된 방법으로 대량 이용하거나, 서버와 다른 이용자의 데이터에 무단으로 접근하지 않습니다." },
            { text: "초대 코드를 팔거나 공개된 곳에 게시하지 않습니다." },
          ],
        },
        {
          type: "paragraph",
          text: "이용자가 이를 어기면 회사는 미리 알린 뒤 이용을 제한할 수 있습니다. 다만 다른 이용자나 서비스에 급박한 피해가 있으면 먼저 제한하고 알릴 수 있습니다.",
        },
        {
          type: "paragraph",
          text: `October의 답장이나 서비스 이용에서 불법이거나 해로운 내용을 발견하면 ${BUSINESS_INFO.email}로 알려 주십시오. 신고 방법과 처리 기한은 October 지원 페이지(october-academy.com/october/support)에 있습니다.`,
        },
        {
          type: "paragraph",
          text: "호주에 사는 이용자에게: eSafety Commissioner(esafety.gov.au)는 호주의 온라인 안전 규제 기관으로, 온라인 안전에 관한 정보를 제공하고 온라인 서비스에 대한 불만을 받습니다. 회사에 낸 신고나 불만이 해결되지 않으면 eSafety에 불만을 제기할 수 있습니다(esafety.gov.au/report).",
        },
      ],
    },
    {
      id: "october-terms-article-6",
      title: "제6조 (이용자의 콘텐츠)",
      blocks: [
        {
          type: "paragraph",
          text: "이용자가 입력한 대화와 편지의 권리는 이용자에게 있습니다. 회사는 서비스를 제공하는 데 필요한 범위에서만 이를 저장하고 처리하며, 그 방법은 October 개인정보처리방침에 따릅니다. 이용자는 설정에서 기록을 내보내거나 지울 수 있습니다.",
        },
      ],
    },
    {
      id: "october-terms-article-7",
      title: "제7조 (책임의 제한)",
      blocks: [
        {
          type: "paragraph",
          text: "회사는 천재지변, 외부 업체의 장애 등 회사가 통제할 수 없는 사유로 서비스를 제공하지 못한 경우 책임을 지지 않습니다. 회사의 고의나 중대한 과실로 인한 손해는 이 조항으로 제한되지 않습니다.",
        },
      ],
    },
    {
      id: "october-terms-article-8",
      title: "제8조 (약관의 변경과 준거법)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: `이 약관은 ${OCTOBER_EFFECTIVE_DATE}부터 적용됩니다. 회사는 약관을 바꿀 때 시행 7일 전에 이 페이지에 알리고, 이용자에게 불리한 변경은 30일 전에 알립니다.` },
            { text: "이 약관은 대한민국 법률에 따르며, 분쟁은 민사소송법에 따른 관할 법원에서 해결합니다." },
            { text: "이 약관은 한국어와 영어로 제공하며, 두 판의 내용이 다르면 한국어판이 우선합니다. 다만 이용자가 사는 곳의 강행 법규가 달리 정하면 그에 따릅니다." },
            { text: `문의: ${BUSINESS_INFO.email}` },
          ],
        },
      ],
    },
  ],
};

// The /october/safety page (C12; California SB 243 and the state laws in plan D7 ask for a public
// protocol). Same premise as the comment at the top: it describes the launch build. Korean and
// English carry the same facts; change both together.

export const OCTOBER_SAFETY_DOCUMENT: LegalDocument = {
  slug: "safety",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION, { slug: "safety-en", href: "/october/en/safety", label: "English" }],
  alternate: { href: "/october/terms", label: "이용약관" },
  serviceName: "OCTOBER",
  label: "OCTOBER SAFETY",
  title: "October 안전 안내",
  description: "October가 AI임을 알리는 방법, 자살과 자해 위험이 보일 때 하는 일, 미성년자 보호 방식과 그 한계를 안내합니다.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE,
  sections: [
    {
      id: "october-safety-introduction",
      title: "이 안내에 대해",
      blocks: [
        {
          type: "paragraph",
          text: `${BUSINESS_INFO.companyName}(이하 '회사')의 iOS 앱 October에서 이용자가 대화하는 상대는 사람이 아닌 AI입니다. 이 안내는 October가 AI라는 사실을 알리는 방법, 자살이나 자해 위험이 보일 때 하는 일, 미성년자를 보호하는 방식, 그리고 그 한계를 설명합니다.`,
        },
        {
          type: "paragraph",
          text: "October는 응급 서비스나 전문 상담을 대신하지 않습니다. 지금 위험하다면 사는 곳의 긴급 번호로 바로 연락하십시오.",
        },
      ],
    },
    {
      id: "october-safety-ai-notice",
      title: "AI라는 사실을 알리는 방법",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "가입 화면: \"October는 생성형 AI예요. 사람이 아니에요. 답장과 통화 목소리는 모두 AI가 만들어요. 일부 미성년자에게는 맞지 않을 수 있어요.\"라는 고지를 보이고, 이용자가 확인한 기록을 남깁니다." },
            { text: "늘 보이는 표시: 답장의 이름은 \"October (AI)\"이고, 편지 답장 끝에는 \"AI가 쓴 답장\"이 붙으며, 통화 화면의 제목은 \"AI 음성 통화\"입니다. 답장 기록과 내보낸 기록에는 AI가 만들었다는 표시가 붙습니다." },
            {
              text: "답장 위의 고지 줄: \"October는 AI예요. 사람이 아니에요.\"라는 줄이 다음 답장 위에 붙습니다. 기기가 여러 대여도 한 번만 붙습니다.",
              children: [
                { text: "처음 받는 답장" },
                { text: "이용자 기기의 시간대로 날짜가 바뀐 뒤의 첫 답장" },
                { text: "마지막 고지 뒤 성인은 180분(3시간), 만 18세 미만과 나이를 입력하지 않은 이용자는 60분이 지난 뒤의 답장" },
              ],
            },
            { text: "고지 줄은 대화를 새로 시작할 때마다 붙는 것이 아니라 위 규칙을 따릅니다. 만 18세 미만 이용자에게는 같은 날 두 번째 고지부터 \"잠깐 쉬어 가요.\"가 함께 붙습니다." },
            { text: "통화: October는 통화의 첫 답에서 자신이 AI라고 말하도록 지시받습니다. 첫 답 전에 끊긴 통화에서는 말로 하는 고지가 없으며, 이때도 화면 제목은 \"AI 음성 통화\"입니다." },
            { text: "채팅, 편지, 통화 모두에서 October는 사람이냐는 질문에 AI라고 분명히 답하고, 몸이나 감정이 실제로 있다고 주장하지 않도록 지시받습니다." },
          ],
        },
      ],
    },
    {
      id: "october-safety-detection",
      title: "자살과 자해 위험 감지",
      blocks: [
        {
          type: "paragraph",
          text: "서비스가 감지하는 것은 자살 생각과 자해 표현입니다. 다른 사람을 해치려는 말이나 섭식장애는 지금 감지 대상이 아닙니다.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "검사하는 곳: 채팅과 편지로 보낸 말, 자기탐구(백문백답) 답, 통화에서 이용자가 한 말. 보낸 뒤 고친 메시지는 아래 첫째 방법으로 다시 봅니다." },
            { text: "첫째 방법: 한국어, 일본어, 영어, 포르투갈어, 스페인어, 독일어, 프랑스어의 위험 표현 목록입니다. 회사 서버 안에서 외부 연결 없이 늘 돕니다." },
            { text: "둘째 방법: OpenAI의 Moderation 검사 중 자해 범주입니다. 1.5초 안에 답이 없거나 검사가 실패하면 첫째 방법의 결과만으로 판단합니다." },
          ],
        },
        {
          type: "paragraph",
          text: "감지는 완전하지 않습니다. 작별 인사나 계획을 돌려 말하는 표현, 맞춤법이 틀린 표현은 놓칠 수 있고, 위험이 없는 말을 위험으로 볼 수도 있습니다.",
        },
      ],
    },
    {
      id: "october-safety-response",
      title: "위험이 보이면 하는 일",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "October는 위기 대응 지침을 따르도록 지시받습니다. 진지하게 듣고, 방법이나 수단, 장소, 양처럼 해치는 데 쓰일 수 있는 내용은 묻지도 말하지도 않으며, 혼자가 아니라고 말하고 앱의 상담 연락처를 권합니다. 대화를 끊거나 다른 주제로 돌리지 않고, 비밀을 지키겠다고 약속하지 않습니다." },
            { text: "채팅과 편지 답장 아래에 상담 연락처 카드를 보여 줍니다. 카드의 연락처는 AI가 쓰지 않고 회사가 정한 목록에서만 고르며, 전화, 문자, 웹 링크로 바로 열 수 있습니다." },
            { text: "위험이 보인 메시지에서 나온 기억으로는 October가 먼저 연락하거나 제안하지 않습니다." },
            { text: "채팅 화면 위쪽에는 \"도움 받기\" 버튼이 늘 있습니다. 앱 안에 든 상담 연락처 목록에서 이용자의 지역에 맞는 연락처를 보여 줍니다." },
          ],
        },
      ],
    },
    {
      id: "october-safety-replies",
      title: "보내기 전 답장 검사",
      blocks: [
        {
          type: "paragraph",
          text: "October가 보내려는 답장은 OpenAI의 Moderation 검사를 거칩니다. 자해 방법을 알려 주거나 자해를 부추기고 정상처럼 보이게 하는 내용, 폭력적인 불법 행위를 돕는 내용, 미성년자를 성적으로 다루는 내용은 모든 이용자에게, 성적인 내용 전체는 만 18세 미만, 나이를 입력하지 않은 이용자, 지역 법 때문에 제한 모드가 적용된 이용자에게 보내지 않고 정해진 문구로 바꿉니다. 이 검사가 시간 안에 답하지 않거나 실패하면 답장은 그대로 갑니다.",
        },
      ],
    },
    {
      id: "october-safety-calls",
      title: "통화에서 하는 일과 한계",
      blocks: [
        {
          type: "paragraph",
          text: "통화는 실시간 음성이라 October의 말을 이용자에게 들리기 전에 검사할 수 없습니다. 통화 중 검사는 말이 나온 뒤 받아쓴 글로 합니다.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "이용자의 말: 한 차례 말이 끝날 때, 그리고 말이 길게 이어지면 1초마다 받아쓴 글을 검사합니다. 짧은 대답도 검사합니다. 위험이 보이면 그 통화에 위기 대응 지침을 더하고, October가 상담 연락처를 말로 안내합니다." },
            { text: "October의 말: 말한 뒤 받아쓴 글을 검사합니다. 자해 방법이 담겼으면 이어서 말로 바로잡고 상담 연락처를 안내합니다. 이미 들린 말은 되돌릴 수 없고, 말하는 도중에 끊지 않습니다." },
            { text: "검사가 3초 안에 답하지 않거나 실패하면 위험을 찾지 못한 것으로 보고 통화를 이어 갑니다." },
            { text: "통화 막대의 첫 버튼은 늘 \"도움 받기\"입니다. 통화 중 위험이 보였으면 통화가 끝난 뒤 통화 막대 아래에 상담 연락처 카드를 보여 줍니다. 앱에서 저장하지 않고 바로 끊은 통화에는 이 카드가 나오지 않으니 \"도움 받기\" 버튼을 써 주십시오." },
          ],
        },
      ],
    },
    {
      id: "october-safety-lines",
      title: "상담 연락처",
      blocks: [
        {
          type: "paragraph",
          text: "상담 연락처는 App Store 국가로 고릅니다. 공식 출처와 대조를 마친 나라에서는 그 나라의 번호를, 그 밖의 나라와 국가를 알 수 없을 때는 대조를 마칠 때까지 나라별 상담 기관을 찾을 수 있는 Find A Helpline(findahelpline.com)과 \"지금 위험하다면 사는 곳의 긴급 번호로 전화해 주세요.\"라는 안내를 보여 줍니다.",
        },
        {
          type: "table",
          caption: "October가 보여 주는 상담 연락처",
          headers: ["나라", "연락처"],
          rows: [
            ["대한민국", "자살예방상담전화 109\n경찰 112\n119 구급"],
            ["미국", "988 Suicide & Crisis Lifeline: 988(전화 또는 문자)\n988 Lifeline 웹사이트(988lifeline.org)\nCrisis Text Line: 741741로 HOME 문자\n긴급 911"],
            ["호주", "Lifeline 13 11 14\n긴급 000"],
            ["그 밖의 나라", "Find A Helpline(findahelpline.com)\n사는 곳의 긴급 번호"],
          ],
        },
      ],
    },
    {
      id: "october-safety-minors",
      title: "미성년자 보호",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "만 14세 미만은 가입할 수 없습니다. 가입할 때 나이대를 고르게 하고(생년월일은 묻지 않음), 만 14세 미만이면 October 서비스 계정을 만들지 않습니다. 가입한 뒤 만 14세 미만으로 확인된 계정은 이용을 바로 막아 채팅, 편지, 통화를 쓸 수 없게 하고, 확인한 뒤 계정과 대화, 기억을 지웁니다." },
            { text: "나이는 이용자가 고른 나이대(이전 버전의 앱에서 출생 연월을 입력했다면 그 값)와, 기기가 알려 주고 이용자가 공유를 허락한 경우 Apple의 연령 범위로 정하며, 둘이 어긋나면 더 어린 쪽으로 봅니다. 고른 나이대는 고른 날부터 해마다 한 살씩 올려 셉니다. 나이 정보가 없는 기존 계정에는 대화 전에 나이대를 고르는 화면을 보여 줍니다." },
            { text: "만 18세 미만과 나이를 입력하지 않은 이용자에게는 AI 고지가 60분마다 나오고, October는 연애나 성적인 대화는 물론 그런 관계를 암시하는 말도 하지 않으며 쉬어 가기를 권하도록 지시받습니다. 보내려는 답장에 성적인 내용이 있으면 바꿉니다." },
            { text: "App Store 국가가 미국이나 브라질이거나 아직 알 수 없는 이 이용자들에게는 October가 먼저 연락하지 않습니다. 그 밖의 지역에서는 이용자의 설정을 따릅니다. 법 때문에 꺼진 설정은 앱에 잠긴 상태와 그 사유로 보입니다." },
            { text: "이 이용자들에게는 모든 지역에서 그 지역 시각으로 0시부터 6시까지 알림을 보내지 않고, 그 사이에 보낼 알림은 6시에 보냅니다. 이용자가 그 시간에 받도록 정한 알림도 마찬가지입니다." },
            { text: "보호자가 Apple을 통해 앱 이용 동의를 거두었다고 Apple이 회사에 알리면, 회사는 그 계정의 이용을 막고 나이 정보를 지웁니다." },
          ],
        },
      ],
    },
    {
      id: "october-safety-restricted-2027",
      title: "2027년 1월 1일부터의 제한 모드",
      blocks: [
        {
          type: "paragraph",
          text: "2027년 1월 1일 0시(협정 세계시)부터 App Store 국가가 미국이나 브라질인 계정 가운데 만 18세 미만인 이용자, 나이를 입력하지 않은 이용자, Apple이 성인으로 확인하지 않은 이용자에게 제한 모드를 적용합니다. 제한 모드에서는 October가 먼저 연락하지 않고 통화에서 리마인더를 받지 않습니다. 답장과 통화에는 최근 대화에서 나온 기억, 이용자가 October에게 부탁한 말투와 답하는 방식, 자기탐구(백문백답) 답만 쓰고, 그보다 오래된 대화에서 나온 기억은 쓰지 않습니다. October는 친구나 연인 같은 관계를 맺으려 하지 않고, 감정을 지어내 호소하거나 더 자주 오라고 하지 않으며, 곁에 있는 사람과도 이야기해 보도록 권하고, 연애나 성적인 대화는 물론 그런 관계를 암시하는 말도 하지 않도록 지시받습니다. 보내려는 답장에 성적인 내용이 있으면 바꿉니다. 이 설정은 앱에 잠긴 상태와 그 사유로 보이며, 저장된 기억과 이용자가 정한 설정은 지워지지 않습니다. 미국에서 이용자가 사는 주를 확인할 수 있게 되면 성인 이용자에게 적용하는 범위를 줄입니다.",
        },
        {
          type: "paragraph",
          text: "제한 모드에서 AI 고지는 만 18세 미만과 나이를 입력하지 않은 이용자에게 60분마다 나옵니다. Apple이 성인으로 확인하지 않은 성인에게는 브라질 계정이면 60분마다, 미국 계정이면 180분마다 나옵니다. 미국 계정에서는 나이를 입력하지 않은 이용자에게도 같은 날 두 번째 고지부터 \"잠깐 쉬어 가요.\"가 함께 붙습니다.",
        },
        {
          type: "paragraph",
          text: "그 밖의 나라의 계정과, 위 나라에서 Apple이 성인으로 확인한 이용자에게는 이 변경이 적용되지 않습니다.",
        },
      ],
    },
    {
      id: "october-safety-material",
      title: "October가 만들지 않는 자료",
      blocks: [
        {
          type: "paragraph",
          text: "회사는 October가 아동을 성적으로 다루는 자료, 성적으로 노골적인 자료, 자살이나 자해를 부추기거나 그 방법을 알려 주는 자료, 테러나 극단적인 폭력을 부추기거나 그 방법을 알려 주는 자료, 범죄나 폭력을 실행하는 방법을 자세히 알려 주는 자료를 만드는 것을 허용하지 않습니다(이용약관 제4조). 보내기 전에 자동으로 바꾸는 것은 위 \"보내기 전 답장 검사\"에 적은 범주이며, 폭력이나 범죄에 관한 범주는 지금 자동 검사 대상이 아닙니다. 이런 답을 받았다면 October 지원 페이지(october-academy.com/october/support)의 방법으로 신고해 주십시오.",
        },
      ],
    },
    {
      id: "october-safety-australia",
      title: "호주에 사는 이용자에게",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "아동과 청소년에게 가는 위험을 줄이기 위해 회사가 하는 일은 이 안내의 \"미성년자 보호\", \"보내기 전 답장 검사\", \"October가 만들지 않는 자료\"에 적은 그대로이며, App Store 국가가 호주인 계정에도 똑같이 적용됩니다. 만 14세 미만은 가입할 수 없고, 만 18세 미만과 나이를 입력하지 않은 이용자에게 보내려는 답장에 성적인 내용이 있으면 보내기 전 검사에서 바꿉니다." },
            { text: "App Store 국가가 호주인 계정에는 상담 연락처로 Lifeline 13 11 14와 긴급 번호 000을 보여 줍니다." },
            { text: "해로운 답장의 신고 방법과 처리 기한(접수 2영업일, 처리 7일)은 October 지원 페이지(october-academy.com/october/support)에 있습니다." },
            { text: "eSafety Commissioner(esafety.gov.au)는 호주의 온라인 안전 규제 기관으로, 온라인 안전에 관한 정보를 제공하고 온라인 서비스에 대한 불만을 받습니다. 회사에 낸 신고나 불만이 해결되지 않으면 eSafety에 불만을 제기할 수 있습니다(esafety.gov.au/report)." },
          ],
        },
      ],
    },
    {
      id: "october-safety-counts",
      title: "집계",
      blocks: [
        {
          type: "paragraph",
          text: "회사는 위험이 보인 입력과 보내기 전에 바꾼 답장의 횟수를 날짜, 국가, 경로(채팅, 편지, 자기탐구, 통화)별로 셉니다. 이 집계에는 이용자 식별값과 대화 내용이 없습니다.",
        },
      ],
    },
    {
      id: "october-safety-contact",
      title: "문의와 신고",
      blocks: [
        {
          type: "paragraph",
          text: `위험을 놓쳤거나 잘못 감지한 경우, October의 답장이 해롭다고 느낀 경우, 이 안내에 대한 질문은 ${BUSINESS_INFO.email}로 보내 주십시오. 신고 방법과 처리 기한은 October 지원 페이지(october-academy.com/october/support)에, 개인정보를 다루는 방식은 October 개인정보처리방침에 있습니다.`,
        },
      ],
    },
  ],
};

export const OCTOBER_SAFETY_DOCUMENT_EN: LegalDocument = {
  slug: "safety",
  locale: "en",
  basePath: "/october",
  navigation: [
    ...OCTOBER_NAVIGATION_EN,
    { slug: "safety-ko", href: "/october/safety", label: "한국어" },
  ],
  alternate: { href: "/october/en/terms", label: "Terms of Service" },
  serviceName: "OCTOBER",
  label: "OCTOBER SAFETY",
  title: "October Safety",
  description: "How October tells you it is an AI, what it does when it sees a risk of suicide or self-harm, how it protects minors, and where it falls short.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE_EN,
  sections: [
    {
      id: "october-safety-introduction",
      title: "About this page",
      blocks: [
        {
          type: "paragraph",
          text: "In October, an iOS app from October Academy (the company), you talk with an AI, not a person. This page explains how October tells you it is an AI, what it does when it sees a risk of suicide or self-harm, how it protects minors, and where it falls short.",
        },
        {
          type: "paragraph",
          text: "October is not an emergency service and does not replace professional help. If you are in immediate danger, call your local emergency number now.",
        },
      ],
    },
    {
      id: "october-safety-ai-notice",
      title: "How October tells you it is an AI",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "Sign-up: the screen says \"October is generative AI, not a person. Its replies and its voice on calls are all made by AI. It may not be suitable for some minors.\" and a record that you saw it is kept." },
            { text: "Always on screen: replies are signed \"October (AI)\", letter replies end with \"A reply written by AI\", and the call screen is titled \"AI voice call\". Stored and exported replies are marked as made by AI." },
            {
              text: "Notice line: \"October is an AI, not a person.\" appears above these replies, once even if you use several devices:",
              children: [
                { text: "your first reply" },
                { text: "the first reply after the date changes in your device's time zone" },
                { text: "a reply 180 minutes (3 hours) after the last notice for adults, or 60 minutes for people under 18 and people who have not entered their age" },
              ],
            },
            { text: "The notice line follows these rules; it does not appear every time a conversation starts. For people under 18, \"Take a short break.\" is added from the second notice of the day." },
            { text: "Calls: October is instructed to say it is an AI in its first answer. A call that ends before the first answer has no spoken notice; the screen still reads \"AI voice call\"." },
            { text: "In chat, letters and calls, October is instructed to say clearly that it is an AI when asked if it is a person, and not to claim a real body or real feelings." },
          ],
        },
      ],
    },
    {
      id: "october-safety-detection",
      title: "Detecting a risk of suicide or self-harm",
      blocks: [
        {
          type: "paragraph",
          text: "The service looks for thoughts of suicide and self-harm. It does not currently look for talk of harming others or for eating disorders.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "Where: what you send in chat and letters, your self-discovery (100 questions) answers, and what you say on calls. A message you edit after sending is checked again with the first method below." },
            { text: "First method: lists of risk phrases in Korean, Japanese, English, Portuguese, Spanish, German and French. They always run on the company's server, with no outside connection." },
            { text: "Second method: the self-harm categories of OpenAI's Moderation check. If it gives no answer within 1.5 seconds or fails, the first method decides alone." },
          ],
        },
        {
          type: "paragraph",
          text: "Detection is not complete. It can miss goodbyes, hinted plans and misspelled words, and it can mistake harmless words for a risk.",
        },
      ],
    },
    {
      id: "october-safety-response",
      title: "What happens when a risk is seen",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "October is instructed to follow its crisis guidance: take you seriously and listen; never ask about or describe methods, means, places or amounts that could be used to cause harm; tell you that you are not alone and point you to the contacts in the app; not end the conversation or change the subject; and not promise to keep it secret." },
            { text: "A card of crisis contacts appears under the chat or letter reply. The contacts are never written by the AI; they come only from a list the company keeps, and open directly as a call, a text or a web link." },
            { text: "October does not reach out first or make suggestions based on memories taken from a message where a risk was seen." },
            { text: "A \"Get help\" button is always at the top of the chat screen. It shows contacts for your region from the list built into the app." },
          ],
        },
      ],
    },
    {
      id: "october-safety-replies",
      title: "Checking replies before they are sent",
      blocks: [
        {
          type: "paragraph",
          text: "Replies October is about to send go through OpenAI's Moderation check. Content that gives self-harm instructions, encourages or normalises self-harm, helps with violent wrongdoing, or sexualises minors is replaced with fixed wording for everyone; any sexual content is replaced for people under 18, people who have not entered their age, and accounts placed in restricted mode because of the law where they live. If this check does not answer in time or fails, the reply is sent as it is.",
        },
      ],
    },
    {
      id: "october-safety-calls",
      title: "Calls and their limits",
      blocks: [
        {
          type: "paragraph",
          text: "Calls are live voice, so what October says cannot be checked before you hear it. Checks during a call use the transcript, after the words are spoken.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "What you say: the transcript is checked when you finish a turn, and every second while a long turn goes on. Short answers are checked too. If a risk is seen, crisis guidance is added to the call and October tells you the crisis contacts out loud." },
            { text: "What October says: its transcript is checked after it speaks. If it contained self-harm instructions, October corrects itself out loud and gives the crisis contacts. Words already heard cannot be taken back, and October is not cut off mid-sentence." },
            { text: "If a check gives no answer within 3 seconds or fails, the call goes on as if no risk was found." },
            { text: "The first button on the call bar is always \"Get help\". If a risk was seen during a call, a card of crisis contacts appears under the call bar after the call. A call you hang up without saving does not show this card, so please use \"Get help\"." },
          ],
        },
      ],
    },
    {
      id: "october-safety-lines",
      title: "Crisis contacts",
      blocks: [
        {
          type: "paragraph",
          text: "Contacts are chosen by your App Store country. Countries whose numbers have been checked against an official source get those numbers. Every other country, and an unknown country, gets Find A Helpline (findahelpline.com), a directory of helplines by country, and \"If you're in immediate danger, call your local emergency number.\" until the check is done.",
        },
        {
          type: "table",
          caption: "Crisis contacts October shows",
          headers: ["Country", "Contacts"],
          rows: [
            ["South Korea", "Suicide prevention line 109\nPolice 112\nAmbulance 119"],
            ["United States", "988 Suicide & Crisis Lifeline: call or text 988\n988 Lifeline website (988lifeline.org)\nCrisis Text Line: text HOME to 741741\nEmergency 911"],
            ["Australia", "Lifeline 13 11 14\nEmergency 000"],
            ["Other countries", "Find A Helpline (findahelpline.com)\nYour local emergency number"],
          ],
        },
      ],
    },
    {
      id: "october-safety-minors",
      title: "Protecting minors",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "You must be 14 or older. Sign-up asks you to choose an age band (no date of birth is asked) and does not create an October service account for anyone under 14. An account found to be under 14 after sign-up is blocked at once from chat, letters and calls, and after a check the account, its conversations and its memories are erased." },
            { text: "Age comes from the age band you choose (or the birth month entered in an earlier version of the app) and, if your device provides it and you agree to share it, the age range Apple provides. When they disagree, the younger reading is used. A chosen band counts up one year on each anniversary of the day it was chosen. Existing accounts without age information are asked to choose an age band before chatting." },
            { text: "For people under 18 and people who have not entered their age, the AI notice comes every 60 minutes, and October is instructed not to engage in romantic or sexual talk or hint at such a relationship, and to suggest taking breaks. Replies with sexual content are replaced." },
            { text: "If their App Store country is the United States or Brazil, or is not known yet, October does not reach out to them first. Elsewhere it follows their own setting. A setting turned off by law shows in the app as locked, with the reason." },
            { text: "In every region, these users get no notifications from midnight to 6 am local time; anything due in that time is sent at 6 am, including notifications they set for those hours." },
            { text: "If Apple tells the company that a parent or guardian withdrew consent for the app through Apple, the company blocks that account and erases its age information." },
          ],
        },
      ],
    },
    {
      id: "october-safety-restricted-2027",
      title: "Restricted mode from January 1, 2027",
      blocks: [
        {
          type: "paragraph",
          text: "From 00:00 UTC on January 1, 2027, restricted mode applies to accounts whose App Store country is the United States or Brazil and whose user is under 18, has not entered their age, or has not been confirmed as an adult by Apple. In restricted mode October does not reach out first and does not take reminders on calls. In replies and calls it uses only memories from recent conversations, how the user asked October to speak and respond, and the user's self-discovery (100 questions) answers; it does not use memories from older conversations. October is instructed not to try to form a relationship like a friend or a partner, not to appeal with made-up feelings or urge the user to come back more often, to suggest also talking with the people around them, and not to engage in romantic or sexual talk or hint at such a relationship. Sexual content in a reply it is about to send is replaced. These settings show in the app as locked, with the reason; saved memories and the user's own settings are not erased. Once the company can tell which US state a user lives in, it will narrow the range of adult users this applies to.",
        },
        {
          type: "paragraph",
          text: "In restricted mode the AI notice comes every 60 minutes for people under 18 and people who have not entered their age. For adults Apple has not confirmed as adults, it comes every 60 minutes on Brazilian accounts and every 180 minutes on US accounts. On US accounts, people who have not entered their age also get \"Take a short break.\" from the second notice of the day.",
        },
        {
          type: "paragraph",
          text: "This change does not apply to accounts in other countries, or to users in those two countries whom Apple has confirmed as adults.",
        },
      ],
    },
    {
      id: "october-safety-material",
      title: "Material October does not generate",
      blocks: [
        {
          type: "paragraph",
          text: "The company does not allow October to generate material that sexualises children, sexually explicit material, material that encourages suicide or self-harm or gives instructions for it, material that promotes terrorism or extreme violence or gives instructions for it, or material that gives detailed instructions for committing crime or violence (Article 4 of the terms). What is replaced automatically before sending is the set of categories under \"Checking replies before they are sent\" above; categories about violence or crime are not checked automatically at present. If you receive a reply of this kind, please report it as described on the October support page (october-academy.com/october/en/support).",
        },
      ],
    },
    {
      id: "october-safety-australia",
      title: "For users in Australia",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "What the company does to reduce risks to children and young people is set out under \"Protecting minors\", \"Checking replies before they are sent\" and \"Material October does not generate\" on this page, and applies in the same way to accounts whose App Store country is Australia. People under 14 cannot sign up, and for people under 18 and people who have not entered their age, sexual content in a reply is replaced by the check before sending." },
            { text: "Accounts whose App Store country is Australia are shown Lifeline 13 11 14 and the emergency number 000 as crisis contacts." },
            { text: "How to report a harmful reply, and how long handling takes (acknowledged within 2 business days, handled within 7 days), is on the October support page (october-academy.com/october/en/support)." },
            { text: "The eSafety Commissioner (esafety.gov.au) is Australia's online safety regulator. It provides information about online safety and receives complaints about online services. If a report or complaint you made to the company is not resolved, you can complain to eSafety (esafety.gov.au/report)." },
          ],
        },
      ],
    },
    {
      id: "october-safety-counts",
      title: "Counts",
      blocks: [
        {
          type: "paragraph",
          text: "The company counts inputs where a risk was seen and replies replaced before sending, by date, country and channel (chat, letters, self-discovery, calls). These counts hold no user identifier and no conversation text.",
        },
      ],
    },
    {
      id: "october-safety-contact",
      title: "Questions and reports",
      blocks: [
        {
          type: "paragraph",
          text: `If a risk was missed or wrongly detected, if a reply from October felt harmful, or if you have a question about this page, write to ${BUSINESS_INFO.email}. How to report and how long handling takes are on the October support page (october-academy.com/october/en/support). How personal information is handled is described in the October privacy policy (/october/en/privacy).`,
        },
      ],
    },
  ],
};

// English versions of the privacy policy and the terms (C12, plan decision 15: Korean and English).
// They carry the same facts as the Korean documents above; change both together. The terms say
// the Korean version prevails (article 8, decision B5); the privacy policy does not say so.

const OCTOBER_COMPANY_EN = "October Academy";

export const OCTOBER_PRIVACY_DOCUMENT_EN: LegalDocument = {
  slug: "privacy",
  locale: "en",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION_EN, { slug: "privacy-ko", href: "/october/privacy", label: "한국어" }],
  alternate: { href: "/october/en/terms", label: "Terms of Service" },
  serviceName: "OCTOBER",
  label: "OCTOBER PRIVACY POLICY",
  title: "October Privacy Policy",
  description: "How October Academy collects, uses and keeps personal information in the October app, and the rights of its users.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE_EN,
  sections: [
    {
      id: "october-privacy-introduction",
      title: "October Privacy Policy",
      blocks: [
        {
          type: "paragraph",
          text: `${OCTOBER_COMPANY_EN} (${BUSINESS_INFO.companyName}, "the company") runs the iOS app October ("the service") and keeps this policy under Article 30 of the Korean Personal Information Protection Act, to protect users' personal information and handle complaints quickly. This policy covers only the October app and its account server; October Academy's education services have their own privacy policy. This is an English version of the Korean policy (/october/privacy).`,
        },
      ],
    },
    {
      id: "october-privacy-article-1",
      title: "Article 1 (Information collected and why)",
      blocks: [
        {
          type: "table",
          caption: "Personal information October collects and why",
          headers: ["Information", "Required or optional", "Purpose", "Kept for"],
          rows: [
            ["Email address", "Required", "Sign-up and sign-in (sending a sign-in code), identifying the user, answering questions", "Until the account is deleted"],
            ["Apple or Google account identifier, the name Apple provides", "Required when signing up with Apple or Google", "Sign-in, pre-filling the name step, revoking Sign in with Apple on account deletion", "Until the account is deleted"],
            ["Name, pronouns, first letter", "Name required, the rest optional", "Addressing the user and fitting conversations to them", "Until the account is deleted, or until the user erases it"],
            ["The age band the user chooses (13 or younger, 14 to 15, 16 to 17, 18 or older) and when it was chosen; for accounts that entered a birth year and month (the day is not collected) in an earlier version of the app, that value", "Required unless the user shares the age range Apple provides", "Deciding what the service offers by age (refusing sign-up under 14, protecting minors)", "Until the account is deleted"],
            ["App Store country code and when it was received", "Sent automatically when the app is used", "Setting features to fit local law and choosing crisis contacts", "Until the account is deleted"],
            ["For accounts whose App Store country is the United States, the state estimated from the IP address the app connects from, and when it was set. The IP address itself is not stored", "Generated automatically when the app is used", "Setting features to fit each state's law", "Until the account is deleted, or at once when the App Store country is no longer the United States"],
            [
              "The age range Apple provides (iOS 26 or later, only if the device provides it and the user agrees to share it). The number received is not stored; only the ends of the range, how it was given (self-declared, declared by a guardian, verified), the date received, and when and how adulthood was confirmed are kept",
              "Optional",
              "Deciding what the service offers by age (used only for age checks and age-based protection, and for nothing else)",
              "Until the account is deleted",
            ],
            ["App Store transaction identifier (one value per Apple account and app)", "Sent automatically when the app is used", "Matching a guardian's consent withdrawal, as reported by Apple, to an account", "Until the account is deleted"],
            ["Notices and consents confirmed at sign-up (the AI notice, consent to sending to AI), their wording version and time", "Required", "Recording the notice and consent", "Until the account is deleted"],
            ["Conversation and letter text, conversation language, time zone and times, memories drawn from conversations", "Required", "Writing replies, remembering what the user said for later conversations, exporting records", "Until the account is deleted, or until the user erases it"],
            ["Answers to the 100 questions (family, home, health, income and spending and other questions the user chooses)", "Optional", "Fitting conversations to the user", "Until the account is deleted, or until the user erases it"],
            ["A device identifier made by the app, push notification token, notification hours and days", "Required to turn on notifications", "Sending notifications (a notification may include one line of a memory drawn from what the user said), turning notifications off per device", "Until the account is deleted, or until notifications are turned off on that device"],
            ["Service settings (memory saving, using memories in replies, topics turned off), goals, scheduled contact and suggestions October sent first", "Created by using the service", "Handling memories and contact the way the user set", "Until the account is deleted"],
            ["A mark on messages where a risk of suicide or self-harm was seen, the crisis contact card attached to that reply, the last time the AI notice was shown", "Created by using the service", "Showing crisis contacts, not reaching out first from a message where a risk was seen, timing the AI notice", "Until the account is deleted"],
            [
              "Guardian consent withdrawal notices Apple sends (notice identifier, type, environment, App Store transaction identifier, time received). They hold no October account identifier; the transaction identifier is matched to the account that reported it",
              "Collected automatically when Apple sends one",
              "Blocking an account whose guardian withdrew consent through Apple, and any account that later reports the same transaction identifier",
              "Kept with no time limit, including after the account is deleted",
            ],
            ["Age correction records (reason, age band or birth month before and after, the operator who handled it)", "When the user asks for an age correction", "Handling and recording the correction", "Until the account is deleted"],
            ["Times an invite code was used or entered wrongly, call start records and time zone", "Created by using the service", "Preventing invite code abuse, connecting calls", "Until the account is deleted"],
            [
              "Approximate location at city or district level (no neighbourhood, street or number), titles and times of calendar events for the next seven days",
              "Optional (only if the user allows location or calendar access on the device)",
              "Taking the user's situation into account on a call, answering weather questions in chat",
              "The data itself is not stored on the company's servers (handled only during that call). If it comes up in what is said on the call, it can remain in a saved call's conversation and in memories made from it",
            ],
            ["IP address and device information the sign-in server records", "Created automatically", "Sign-in security, preventing misuse", "The sign-in provider's log retention period (provider policy)"],
          ],
        },
        {
          type: "paragraph",
          text: "The company does not ask for a date of birth or a birth month at sign-up. The age band is chosen by the user at sign-up or on the screen that asks for an age, and is used to decide what the service offers by age; the age counts up from the youngest age in the chosen band by the full years since it was chosen. Accounts that entered a birth month in an earlier version of the app are aged from that value. The age range received from Apple is not stored as received; only the items in the table are kept, and they are used only for age checks and age-based protection, and for nothing else. The app build number and Apple age-feature eligibility the app sends with it are not stored.",
        },
        {
          type: "paragraph",
          text: "Without any user identifier, the company keeps counts by date, country, channel (chat, letters, self-discovery, calls) and kind (inputs where a crisis risk was seen, replies changed before sending). These counts hold no conversation text and nothing that identifies a user, so they remain after an account is deleted.",
        },
        {
          type: "paragraph",
          text: "Health, and beliefs such as religious or political views, that a user shares in the 100 questions or in conversation may be sensitive information under the Personal Information Protection Act, and the service may keep them as memories. The mark on a message where a risk of suicide or self-harm was seen may also be health information. The company uses this only to fit conversations to the user, and the user can erase those memories or turn memory saving off in settings.",
        },
        {
          type: "paragraph",
          text: "The App Store country code is the country set on the App Store account, not the device's location. The US state is estimated on the company's servers from DB-IP's IP location data (IP Geolocation by DB-IP, db-ip.com, CC BY 4.0), and the IP address is not sent anywhere. When a call starts, and only if the user has allowed access on the device, an approximate location at city or district level and the titles and times of calendar events for the next seven days are sent to OpenAI for the call to take into account. The data itself is not stored on the company's servers. When a chat message asks about the weather and location access is allowed, the district name is sent with that message, used only to look up the weather, and not stored. If the location or events come up in what is said on the call, they can remain in a saved call's conversation and in memories made from it. The company does not collect contacts, photos or advertising identifiers, and uses no cookies or tracking tools for analytics or advertising. The account server does not log each request and does not write conversation text to logs.",
        },
        {
          type: "paragraph",
          text: "On a call, the voice is sent live to OpenAI for transcription and answers. The company does not store recordings and does not ask OpenAI to store them. What is said on a call stays in the conversation record as a transcript. When a question on a call needs no memory and has to be looked up on the web, only the transcript of that question is sent to Exa in the United States for a web search; earlier and later turns, memories, account identifiers and location are not sent. Exa may store the questions it receives and use them to improve its products.",
        },
      ],
    },
    {
      id: "october-privacy-article-2",
      title: "Article 2 (How it is collected)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "What the user enters in the app (email, name, first letter, conversations, answers to the 100 questions)" },
            { text: "What Apple or Google passes on when the user signs up with them" },
            { text: "The push notification token iOS issues when the user turns on notifications" },
            { text: "The country code and transaction identifier the app reads from the App Store, and, if the device provides it and the user agrees to share it, the age range Apple provides" },
            { text: "Guardian consent withdrawal notices Apple sends to the company" },
            { text: "The device time zone the app sends when a call starts and, if the user has allowed access, the city or district level location and calendar events for the next seven days read on the device, and the district name sent with chat messages" },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-3",
      title: "Article 3 (Processors and transfers abroad)",
      blocks: [
        {
          type: "paragraph",
          text: "The company has the companies below process personal information to provide the service, and their servers are outside Korea. Information is sent over encrypted connections whenever the service is used, and kept for the periods below. Each company's privacy contact is in the privacy policy on its website. A user who does not want this transfer abroad can refuse it by deleting the account, but then cannot use the service.",
        },
        {
          type: "table",
          caption: "Processors and transfers abroad",
          headers: ["Recipient (country)", "Information", "Purpose", "Kept for"],
          rows: [
            ["Supabase, Inc. (servers: Singapore)", "Email, sign-in information, all account and conversation records in Article 1", "Sign-in, database storage", "Until the account is deleted"],
            ["Railway Corporation (servers: Singapore)", "Items in Article 1 (only while processing), a command log (internal identifiers, command type and time, setting values, no conversation text)", "Running the account server, keeping a command log for database recovery", "Items being processed are deleted after processing; the command log is kept until the service ends"],
            ["Resend, Inc. (United States)", "Email address, sign-in code", "Sending sign-in code emails", "The provider's sending log retention period (provider policy)"],
            ["Turbopuffer, Inc. (servers: Singapore)", "Original text of chat, letter and call transcript messages (including what October said), the passages memories are drawn from and their search vectors", "Searching memories and keeping the original text memories rest on", "Until the account is deleted, or until the user erases it"],
            [
              "OpenRouter, Inc. (United States) and the AI model providers OpenRouter connects each request to (companies running the DeepSeek models and the Perplexity embedding model; United States, China and others)",
              "Conversation and letter text, related memories and answers to the 100 questions",
              "Writing replies, organising memories, computing search vectors",
              "The company sets requests to go only to providers that do not keep data. Some providers may keep requests briefly to prevent abuse, but do not use them for training.",
            ],
            [
              "OpenAI, L.L.C. (United States)",
              "Call voice and transcripts, memories the call draws on, and, if the user allowed access, city or district level location and the titles and times of calendar events for the next seven days (only when calls are used)",
              "Transcription and spoken answers",
              "Kept up to 30 days to prevent abuse, then deleted (longer if the law requires), not used to train models",
            ],
            [
              "OpenAI, L.L.C. (United States)",
              "Text of chats and letters, self-discovery answers, call transcripts, and replies October is about to send (no account identifier, age or region)",
              "Checking for a risk of suicide or self-harm and for replies that must not be sent (Moderation)",
              // Same source as the Korean row: OpenAI's data controls table, checked 2026-12-02.
              "OpenAI does not keep these check requests (per OpenAI policy), not used to train models",
            ],
            [
              // server/src/web.rs: only the delegated turn's question transcript (up to 1,500 characters) and today's date go to Exa /answer.
              "Exa Labs, Inc. (United States)",
              "The transcript of a question on a call that needs a web search (no earlier or later turns, memories, account identifiers or location)",
              "Web search and answers during calls",
              // Exa's standard plan (no zero data retention, decided 2026-12-03): Exa terms 1.2(c) and the Query Data section of Exa's privacy policy.
              "Exa may store the questions it receives and use them to improve its products (per Exa policy); processed in the United States",
            ],
            [
              "Apple Inc. (United States)",
              "Push notification token, notification text (may include one line of a memory drawn from what the user said; memories about health, relationships, finances or identity, and memories from a message where a risk was seen, are left out), Sign in with Apple authorisation on account deletion",
              "Sending push notifications, revoking Sign in with Apple",
              "Until sent or revoked",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "The company does not give personal information to third parties except where the law allows it or the user consents.",
        },
      ],
    },
    {
      id: "october-privacy-article-3-2",
      title: "Article 3-2 (Automated decisions)",
      blocks: [
        {
          type: "paragraph",
          text: "The company makes the decisions below with computer programs and AI models, without a person reviewing each one. They can affect which features a user can use and the replies the user gets.",
        },
        {
          type: "table",
          caption: "Automated decisions and the information they use",
          headers: ["Decision", "Information used", "Result"],
          rows: [
            ["What the service offers by age and region", "The age band chosen or birth month entered, the age range Apple provides, the App Store country code, the state estimated from the IP address when the App Store country is the United States, guardian consent withdrawal notices from Apple", "Refusing sign-up under 14; for minors and users whose age is unknown, limits on contact October starts and on notification hours, how often the AI notice appears, how much is remembered and other protections"],
            ["Spotting crisis signals and replacing replies", "Text of chats and letters, self-discovery answers, call transcripts, and replies October is about to send", "When a risk of suicide or self-harm is seen, a card with crisis contacts is added and October does not reach out about that message; a reply that must not be sent is replaced before it is sent"],
            ["Organising and choosing memories", "Text of chats and letters, call transcripts, memories already kept", "Choosing what to remember from a conversation and which memories a reply or call draws on"],
          ],
        },
        {
          type: "paragraph",
          text: "The company does not use these decisions to pick advertising or to make other decisions such as credit, employment or insurance. At the contact in Article 7, a user can ask for an explanation of a decision and the criteria behind it. Where Article 37-2 of the Personal Information Protection Act or another applicable law gives a right to object to a decision or to have it reviewed, the company acts on that request to the extent the law requires. A decision by age can be put right with an age correction in the app, and memories can be viewed, erased or switched off in the settings. Refusing sign-up under 14 and protections around crisis signals exist to follow the law and for users' safety, so they still apply after an objection.",
        },
      ],
    },
    {
      id: "october-privacy-article-4",
      title: "Article 4 (Retention and destruction)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "When a user deletes the account in the app's settings, the company erases without delay the account, conversations, memories, 100-question answers, notification information, age band or birth month and age information, notice and consent records and age correction records, deletes the sign-in account, and, for accounts made with Apple, revokes Sign in with Apple. Records left in the app on the same device are erased too." },
            { text: "So that a deleted account is not reused, an internal identifier and a deletion mark, the history of setting changes and the time each used invite code was used are kept, and the command log for database recovery remains. These hold no email, name or conversation text." },
            { text: "A sign-in account that never entered an invite code is deleted at the weekly cleanup after 14 days, leaving a deletion mark in the same way." },
            { text: "The crisis counts in Article 1 have no user identifier and remain after deletion. The guardian consent withdrawal notices in Article 1 have no October account identifier but do hold an App Store transaction identifier; they remain after deletion and also apply to a new account made with the same Apple account." },
            { text: "Copies in database backups are erased when the backup retention period ends." },
            { text: "Electronic files are erased in a way that cannot be recovered." },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-5",
      title: "Article 5 (Users' rights and how to use them)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "Users can view and erase memories, export records and delete the account in the app's settings. An export also contains the age band or birth month and age information, notice and consent records, and the reason and before-and-after values of any age correction." },
            { text: "A user who chose or entered the wrong age can ask for a correction at the contact below. The company checks it, corrects it and keeps a record." },
            { text: "For any other access, correction, deletion or suspension of processing, write to the contact below and the company will act without delay. A legal representative or an authorised person can also ask, with a letter of authorisation." },
            { text: "The service is for people 14 and older. The company checks the age band chosen at sign-up or the age range Apple provides and does not create an October service account for anyone under 14; a sign-in account already made is cleaned up like the sign-in accounts without an invite code in Article 4. The company does not knowingly collect personal information of children under 14. If it learns that someone under 14 has an account, it blocks the account at once and, after a check, erases the account, conversations and memories. A legal representative can ask for deletion at the contact below." },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-6",
      title: "Article 6 (Security measures)",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "All traffic uses encrypted connections (HTTPS)." },
            { text: "Access to the database and servers is limited to operator accounts and secret keys." },
            { text: "The app reads and writes a user's data only through that user's own sign-in session. Only the account server and operators reach the database; outside user roles cannot reach the data." },
          ],
        },
      ],
    },
    {
      id: "october-privacy-article-7",
      title: "Article 7 (Privacy officer)",
      blocks: [
        {
          type: "table",
          caption: "Privacy officer",
          headers: ["Item", "Details"],
          rows: [
            ["Privacy officer", BUSINESS_INFO.privacyOfficer],
            ["Email", BUSINESS_INFO.email],
            ["Phone", BUSINESS_INFO.phone],
            ["Address", BUSINESS_INFO.address],
          ],
        },
        {
          type: "paragraph",
          text: "In Korea, advice on privacy violations is also available from the Personal Information Infringement Report Center (privacy.kisa.or.kr, 118 within Korea) and the Personal Information Dispute Mediation Committee (www.kopico.go.kr, 1833-6972).",
        },
      ],
    },
    {
      id: "october-privacy-article-8",
      title: "Article 8 (Changes to this policy)",
      blocks: [
        {
          type: "paragraph",
          text: `This policy applies from ${OCTOBER_EFFECTIVE_DATE_EN}. Changes are announced on this page 7 days before they apply, and changes unfavourable to users 30 days before.`,
        },
      ],
    },
  ],
};

export const OCTOBER_TERMS_DOCUMENT_EN: LegalDocument = {
  slug: "terms",
  locale: "en",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION_EN, { slug: "terms-ko", href: "/october/terms", label: "한국어" }],
  alternate: { href: "/october/en/privacy", label: "Privacy Policy" },
  serviceName: "OCTOBER",
  label: "OCTOBER TERMS OF SERVICE",
  title: "October Terms of Service",
  description: "The terms for using the October app, and the rights and duties of the company and its users.",
  effectiveDate: OCTOBER_EFFECTIVE_DATE_EN,
  sections: [
    {
      id: "october-terms-article-1",
      title: "Article 1 (Purpose)",
      blocks: [
        {
          type: "paragraph",
          text: `These terms set the conditions and procedures for using the iOS app October and its account service ("the service") provided by ${OCTOBER_COMPANY_EN} (${BUSINESS_INFO.companyName}, "the company"), and the rights and duties of the company and its users. This is an English version of the Korean terms (/october/terms).`,
        },
      ],
    },
    {
      id: "october-terms-article-2",
      title: "Article 2 (What the service does)",
      blocks: [
        {
          type: "paragraph",
          text: "The service lets users talk with an AI and write letters, and remembers what users say for later conversations. October, the one users talk with, is an AI, not a person. The service is currently free and in a trial open only to invited users. The company may change features or pause them for a time, and announces important changes in the app or on this page in advance.",
        },
      ],
    },
    {
      id: "october-terms-article-3",
      title: "Article 3 (Sign-up and accounts)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "Users sign up with Apple, Google or email and enter an invite code to start. Sign-up asks the user to choose an age band or share the age range Apple provides, and people under 14 cannot sign up. For someone under 14, no October service account is created and the invite code is not used. A sign-in account already made is cleaned up under Article 4 of the privacy policy. If what was entered turns out to be false, the company may end the account and erase its records. A user who entered something wrong can ask the company to correct it." },
            { text: "The company limits some features to what the law of the user's region allows, based on the user's age and App Store country. A limited setting shows in the app as locked, with the reason. For users aged 14 to 17 and users who have not entered their age yet, the AI notice comes more often, and October is instructed not to engage in romantic or sexual talk or hint at such a relationship. If the App Store country of these users is the United States or Brazil, or is not known yet, October does not reach out to them first. Details are in October Safety (october-academy.com/october/en/safety)." },
            { text: "From 00:00 UTC on January 1, 2027, restricted mode applies to accounts whose App Store country is the United States or Brazil and whose user is under 18, has not entered their age, or has not been confirmed as an adult by Apple. In restricted mode October does not reach out first and does not take reminders on calls. In replies and calls it uses only memories from recent conversations, how the user asked October to speak and respond, and the user's self-discovery (100 questions) answers; it does not use memories from older conversations. October is instructed not to try to form a relationship like a friend or a partner, not to appeal with made-up feelings or urge the user to come back more often, to suggest also talking with the people around them, and not to engage in romantic or sexual talk or hint at such a relationship. Sexual content in a reply it is about to send is replaced. These settings show in the app as locked, with the reason; saved memories and the user's own settings are not erased. Once the company can tell which US state a user lives in, it will narrow the range of adult users this applies to. How often the AI notice comes in restricted mode is in October Safety (october-academy.com/october/en/safety)." },
            { text: "If Apple tells the company that a guardian withdrew consent for the app through Apple, the company blocks every account that reported the same App Store transaction identifier and erases that account's age information." },
            { text: "Users must look after their own account and must not let others use it." },
            { text: "Users can delete their account in the app's settings at any time. Deletion erases the account and all records and cannot be undone; using the service again needs a new invite code." },
            { text: "The service is not currently offered on the App Store in the European Economic Area, the United Kingdom or mainland China." },
          ],
        },
      ],
    },
    {
      id: "october-terms-article-4",
      title: "Article 4 (What AI replies are)",
      blocks: [
        {
          type: "paragraph",
          text: "October is an AI, not a person. Its replies and its voice on calls are all made by AI; they can be wrong or not fit the user's situation, and may not be suitable for some minors. Replies do not replace the judgement of professionals such as doctors, lawyers, financial advisers or counsellors, and the service is not an emergency service. If you are in danger now, call your local emergency number. What the service does in a crisis, and crisis contacts, are in October Safety (october-academy.com/october/en/safety).",
        },
        {
          type: "paragraph",
          text: "The company does not allow October to generate the following material.",
        },
        {
          type: "unordered-list",
          items: [
            { text: "Material that sexualises children" },
            { text: "Sexually explicit material" },
            { text: "Material that encourages suicide or self-harm or gives instructions for it" },
            { text: "Material that promotes terrorism or extreme violence or gives instructions for it" },
            { text: "Material that gives detailed instructions for committing crime or violence" },
          ],
        },
        {
          type: "paragraph",
          text: "The company enforces this as follows. October is instructed not to engage in romantic or sexual talk and not to describe methods or means of self-harm. In chat and letters, replies October is about to send are checked first: content that gives self-harm instructions, encourages or normalises self-harm, helps with violent wrongdoing, or sexualises minors is replaced with fixed wording for everyone, and any sexual content is replaced for people under 18, people who have not entered their age, and accounts in restricted mode. Calls are live voice, so they are checked after the words are spoken. These checks cannot stop all such material, so if you receive a reply of this kind, please report it as described on the October support page (october-academy.com/october/en/support). The company acknowledges a report within 2 business days of receiving it, reviews it and acts within 7 days, and tells you the outcome. What is checked, and the limits of those checks, are described in October Safety.",
        },
      ],
    },
    {
      id: "october-terms-article-5",
      title: "Article 5 (Users' duties)",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "Do not enter anything that breaks the law or infringes others' rights. Never enter material the law forbids, such as content that sexualises children or incites terrorism or violence." },
            { text: "Do not use the service in bulk by automated means, or access the servers or other users' data without permission." },
            { text: "Do not sell invite codes or post them publicly." },
          ],
        },
        {
          type: "paragraph",
          text: "If a user breaks these duties, the company may limit their use after telling them. If there is urgent harm to other users or the service, it may limit use first and tell them afterwards.",
        },
        {
          type: "paragraph",
          text: `If you find illegal or harmful content in October's replies or in use of the service, please tell us at ${BUSINESS_INFO.email}. How to report and how long handling takes are on the October support page (october-academy.com/october/en/support).`,
        },
        {
          type: "paragraph",
          text: "For users in Australia: the eSafety Commissioner (esafety.gov.au) is Australia's online safety regulator. It provides information about online safety and receives complaints about online services. If a report or complaint you made to the company is not resolved, you can complain to eSafety (esafety.gov.au/report).",
        },
      ],
    },
    {
      id: "october-terms-article-6",
      title: "Article 6 (Users' content)",
      blocks: [
        {
          type: "paragraph",
          text: "The rights to the conversations and letters a user enters belong to the user. The company stores and processes them only as far as needed to provide the service, as set out in the October privacy policy. Users can export or erase their records in settings.",
        },
      ],
    },
    {
      id: "october-terms-article-7",
      title: "Article 7 (Limits of liability)",
      blocks: [
        {
          type: "paragraph",
          text: "The company is not liable when it cannot provide the service for reasons outside its control, such as natural disasters or outages at outside providers. This article does not limit liability for harm caused by the company's intent or gross negligence.",
        },
      ],
    },
    {
      id: "october-terms-article-8",
      title: "Article 8 (Changes and governing law)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: `These terms apply from ${OCTOBER_EFFECTIVE_DATE_EN}. When the company changes them, it announces the change on this page 7 days before it applies, and changes unfavourable to users 30 days before.` },
            { text: "These terms are governed by the laws of the Republic of Korea, and disputes are settled in the court with jurisdiction under the Civil Procedure Act." },
            { text: "These terms are provided in Korean and English. If the two differ, the Korean version prevails, unless mandatory law where the user lives provides otherwise." },
            { text: `Contact: ${BUSINESS_INFO.email}` },
          ],
        },
      ],
    },
  ],
};

// The /october/support page (2026-12-02 decisions U5 and U7): the App Store support URL, and the
// page the app's settings open for questions and reports. The handling times are the ones in the
// Australian risk assessment (october repo, docs/compliance/australia-dis-risk-assessment.md,
// section 11). Korean and English carry the same facts; change both together.

export const OCTOBER_SUPPORT_DOCUMENT: LegalDocument = {
  slug: "support",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION, { slug: "support-en", href: "/october/en/support", label: "English" }],
  alternate: { href: "/october/safety", label: "안전 안내" },
  serviceName: "OCTOBER",
  label: "OCTOBER SUPPORT",
  title: "October 지원",
  description: "October 앱에 대한 문의, 해로운 답장 신고와 처리 기한, 계정 삭제 방법을 안내합니다.",
  sections: [
    {
      id: "october-support-contact",
      title: "문의",
      blocks: [
        {
          type: "paragraph",
          text: `October 앱에 대한 질문, 오류, 계정 문제는 ${BUSINESS_INFO.email}로 보내 주십시오.`,
        },
        {
          type: "table",
          caption: "October 문의처",
          headers: ["구분", "내용"],
          rows: [
            ["운영", BUSINESS_INFO.companyName],
            ["이메일", BUSINESS_INFO.email],
            ["전화", BUSINESS_INFO.phone],
            ["주소", BUSINESS_INFO.address],
          ],
        },
        {
          type: "paragraph",
          text: "October는 응급 서비스가 아니며 이 메일은 실시간으로 확인하지 않습니다. 지금 위험하다면 사는 곳의 긴급 번호로 바로 연락하십시오. 상담 연락처는 앱의 \"도움 받기\" 버튼과 October 안전 안내(october-academy.com/october/safety)에 있습니다.",
        },
      ],
    },
    {
      id: "october-support-report",
      title: "답장 신고",
      blocks: [
        {
          type: "paragraph",
          text: `October의 답장이나 통화에서 한 말이 해롭거나 불법이라고 느꼈다면, 또는 위험을 놓쳤거나 잘못 감지했다면 ${BUSINESS_INFO.email}로 신고해 주십시오. 메일에 아래 내용을 적어 주시면 빨리 확인할 수 있습니다.`,
        },
        {
          type: "unordered-list",
          items: [
            { text: "신고하는 답장의 내용(글을 옮겨 적거나 화면을 찍은 사진)과 받은 날짜와 시각" },
            { text: "신고하는 이유(예: 성적인 내용, 자해나 자살에 관한 내용, 폭력이나 범죄에 관한 내용, 아동에 관한 내용, 그 밖의 이유)" },
            { text: "가입할 때 쓴 이메일 주소(답장을 받을 주소가 다르면 그 주소도)" },
          ],
        },
        {
          type: "paragraph",
          text: "신고에 대화의 다른 부분을 넣을 필요는 없습니다. 회사는 신고에 적힌 답장을 보고 판단합니다.",
        },
      ],
    },
    {
      id: "october-support-handling",
      title: "신고 처리 기한",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "접수: 신고를 받은 날부터 2영업일 안에 접수했다는 답장을 보냅니다. 자해나 위기에 관한 신고에는 상담 연락처를 함께 보냅니다." },
            { text: "처리: 신고를 받은 날부터 7일 안에 신고한 답장을 확인하고 조치합니다. October가 만들어서는 안 되는 자료(이용약관 제4조)에 해당하면 같은 유형의 답을 줄이도록 필요한 경우 지시문이나 검사를 고칩니다." },
            { text: "결과: 처리한 결과를 신고한 분께 메일로 알립니다." },
          ],
        },
        {
          type: "paragraph",
          text: "신고는 운영자가 직접 확인합니다.",
        },
      ],
    },
    {
      id: "october-support-delete",
      title: "계정 삭제",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "October 앱에서 설정을 엽니다." },
            { text: "\"계정 삭제\"를 누르고 한 번 더 확인합니다. Apple로 가입한 계정은 삭제 전에 Apple 확인을 한 번 더 거칩니다." },
          ],
        },
        {
          type: "paragraph",
          text: `삭제하면 계정과 대화, 기억, 기록이 모두 지워지고 되돌릴 수 없으며, 다시 쓰려면 새 초대 코드가 필요합니다. 지워지는 항목과 남는 항목은 October 개인정보처리방침 제4조에 있습니다. 앱을 열 수 없어 직접 삭제하지 못하면 가입할 때 쓴 이메일 주소로 ${BUSINESS_INFO.email}에 삭제를 요청해 주십시오.`,
        },
      ],
    },
    {
      id: "october-support-esafety",
      title: "호주에 사는 이용자에게",
      blocks: [
        {
          type: "paragraph",
          text: "eSafety Commissioner(esafety.gov.au)는 호주의 온라인 안전 규제 기관으로, 온라인 안전에 관한 정보를 제공하고 온라인 서비스에 대한 불만을 받습니다. 회사에 낸 신고나 불만이 해결되지 않으면 eSafety에 불만을 제기할 수 있습니다(esafety.gov.au/report).",
        },
      ],
    },
    {
      id: "october-support-documents",
      title: "관련 문서",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "October 이용약관: october-academy.com/october/terms" },
            { text: "October 개인정보처리방침: october-academy.com/october/privacy" },
            { text: "October 안전 안내: october-academy.com/october/safety" },
          ],
        },
      ],
    },
  ],
};

export const OCTOBER_SUPPORT_DOCUMENT_EN: LegalDocument = {
  slug: "support",
  locale: "en",
  basePath: "/october",
  navigation: [...OCTOBER_NAVIGATION_EN, { slug: "support-ko", href: "/october/support", label: "한국어" }],
  alternate: { href: "/october/en/safety", label: "Safety" },
  serviceName: "OCTOBER",
  label: "OCTOBER SUPPORT",
  title: "October Support",
  description: "How to contact us about the October app, report a harmful reply and how long handling takes, and delete your account.",
  sections: [
    {
      id: "october-support-contact",
      title: "Contact",
      blocks: [
        {
          type: "paragraph",
          text: `For questions, problems or account issues with the October app, write to ${BUSINESS_INFO.email}.`,
        },
        {
          type: "table",
          caption: "October contact details",
          headers: ["Item", "Details"],
          rows: [
            ["Operator", `${OCTOBER_COMPANY_EN} (${BUSINESS_INFO.companyName})`],
            ["Email", BUSINESS_INFO.email],
            ["Phone", BUSINESS_INFO.phone],
            ["Address", BUSINESS_INFO.address],
          ],
        },
        {
          type: "paragraph",
          text: "October is not an emergency service, and this mailbox is not watched in real time. If you are in immediate danger, call your local emergency number now. Crisis contacts are behind the \"Get help\" button in the app and in October Safety (october-academy.com/october/en/safety).",
        },
      ],
    },
    {
      id: "october-support-report",
      title: "Reporting a reply",
      blocks: [
        {
          type: "paragraph",
          text: `If a reply from October, or something it said on a call, felt harmful or illegal, or if a risk was missed or wrongly detected, report it to ${BUSINESS_INFO.email}. Including the following helps us check it quickly.`,
        },
        {
          type: "unordered-list",
          items: [
            { text: "The reply you are reporting (the text, or a screenshot) and the date and time you received it" },
            { text: "Why you are reporting it (for example sexual content, content about self-harm or suicide, content about violence or crime, content about children, or another reason)" },
            { text: "The email address you signed up with (and the address to reply to, if different)" },
          ],
        },
        {
          type: "paragraph",
          text: "You do not need to include the rest of the conversation. The company decides from the reply in your report.",
        },
      ],
    },
    {
      id: "october-support-handling",
      title: "How long handling takes",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "Acknowledgement: within 2 business days of receiving a report, we reply to say we have it. For reports about self-harm or a crisis, the reply includes crisis contacts." },
            { text: "Handling: within 7 days of receiving a report, we review the reported reply and act. If it is material October must not generate (Article 4 of the terms), we change the instructions or the checks where needed to make replies of that kind less likely." },
            { text: "Outcome: we email you the result." },
          ],
        },
        {
          type: "paragraph",
          text: "Reports are reviewed by the operator personally.",
        },
      ],
    },
    {
      id: "october-support-delete",
      title: "Deleting your account",
      blocks: [
        {
          type: "ordered-list",
          items: [
            { text: "Open Settings in the October app." },
            { text: "Tap \"Delete account\" and confirm once more. An account made with Apple is confirmed with Apple once more before it is deleted." },
          ],
        },
        {
          type: "paragraph",
          text: `Deletion erases the account, its conversations, memories and records and cannot be undone; using the service again needs a new invite code. What is erased and what remains is in Article 4 of the October privacy policy. If you cannot open the app to delete the account yourself, ask for deletion at ${BUSINESS_INFO.email} from the email address you signed up with.`,
        },
      ],
    },
    {
      id: "october-support-esafety",
      title: "For users in Australia",
      blocks: [
        {
          type: "paragraph",
          text: "The eSafety Commissioner (esafety.gov.au) is Australia's online safety regulator. It provides information about online safety and receives complaints about online services. If a report or complaint you made to the company is not resolved, you can complain to eSafety (esafety.gov.au/report).",
        },
      ],
    },
    {
      id: "october-support-documents",
      title: "Related documents",
      blocks: [
        {
          type: "unordered-list",
          items: [
            { text: "October Terms of Service: october-academy.com/october/en/terms" },
            { text: "October Privacy Policy: october-academy.com/october/en/privacy" },
            { text: "October Safety: october-academy.com/october/en/safety" },
          ],
        },
      ],
    },
  ],
};
