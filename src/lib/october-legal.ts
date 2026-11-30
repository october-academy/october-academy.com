import { BUSINESS_INFO } from "@/lib/constants";
import type { LegalDocument } from "@/lib/legal";

// Documents for the October iOS app. The data list follows the app and server code
// (github.com/october-academy/october); change both together.

const OCTOBER_EFFECTIVE_DATE = "2026년 11월 30일";

export const OCTOBER_PRIVACY_DOCUMENT: LegalDocument = {
  slug: "privacy",
  basePath: "/october",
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
              "이름, 대명사, 생일, 첫 편지",
              "이름은 필수, 나머지는 선택",
              "서비스 안에서 이용자를 부르고 대화를 이용자에게 맞추기",
              "회원 탈퇴 시까지, 또는 이용자가 지울 때까지",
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
              "알림 발송, 기기별 알림 끄기",
              "회원 탈퇴 시까지, 또는 그 기기에서 알림을 끌 때까지",
            ],
            [
              "서비스 설정(기억 저장, 답장에 기억 쓰기, 끈 주제), 목표, 예약한 연락과 October가 먼저 보낸 제안",
              "서비스를 쓰면 생성",
              "이용자가 정한 대로 기억과 연락을 다루기",
              "회원 탈퇴 시까지",
            ],
            [
              "초대 코드 사용 시각과 잘못 입력한 시각, 통화 시작 기록과 시간대",
              "서비스를 쓰면 생성",
              "초대 코드 남용 방지, 통화 연결",
              "회원 탈퇴 시까지",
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
          text: "이용자가 백문백답이나 대화에서 건강에 관해 말한 내용은 개인정보 보호법상 민감정보에 해당할 수 있고, 서비스는 이를 기억으로 정리해 저장할 수 있습니다. 회사는 이 내용을 이용자에게 맞춘 대화에만 쓰며, 이용자는 설정에서 그 기억을 지우거나 기억 저장을 끌 수 있습니다.",
        },
        {
          type: "paragraph",
          text: "회사는 위치, 연락처, 사진, 광고 식별자를 수집하지 않으며, 쿠키나 분석 또는 광고를 위한 추적 도구를 쓰지 않습니다. 계정 서버는 요청마다 접속 기록을 남기지 않으며, 대화 내용을 로그에 쓰지 않습니다.",
        },
        {
          type: "paragraph",
          text: "음성 통화는 회사가 따로 연결한 계정에서만 동작합니다. 통화를 쓰면 음성이 실시간으로 OpenAI에 전송되어 받아쓰기와 답변에 쓰이며, 회사는 녹음 파일을 저장하지 않습니다. 통화에서 나눈 말은 받아쓴 글로 대화 기록에 남습니다.",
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
              "OpenRouter, Inc.(미국)와 OpenRouter가 요청마다 연결하는 AI 모델 제공사(DeepSeek 모델과 Perplexity 임베딩 모델을 운영하는 업체, 미국, 중국 등)",
              "대화와 편지 내용, 그와 관련된 기억과 백문백답 답변",
              "답장 생성, 기억 정리, 검색용 벡터 계산",
              "요청 처리 기간(업체 정책)",
            ],
            [
              "OpenAI, L.L.C.(미국)",
              "음성 통화의 음성과 받아쓴 글(통화를 쓸 때만)",
              "받아쓰기와 음성 답변",
              "요청 처리 기간(업체 정책)",
            ],
            [
              "Apple Inc.(미국)",
              "푸시 알림 토큰, 알림 문구(대화 내용은 담지 않음), 탈퇴 시 Apple 로그인 권한",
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
      id: "october-privacy-article-4",
      title: "제4조 (보유 기간과 파기)",
      blocks: [
        {
          type: "ordered-list",
          items: [
            {
              text: "이용자가 앱의 설정에서 계정을 삭제하면 회사는 계정과 대화, 기억, 백문백답, 알림 정보를 지체 없이 지우고, 로그인 계정을 지우며, Apple로 가입했다면 Apple 로그인 권한을 해제합니다. 같은 기기의 앱에 남은 기록도 함께 지웁니다.",
            },
            {
              text: "삭제한 계정이 다시 쓰이지 않도록 내부 식별값과 삭제 표시, 설정 변경 이력, 사용한 초대 코드의 사용 시각을 남기며, 데이터베이스 복구용 명령 기록도 남습니다. 여기에는 이메일, 이름, 대화 내용이 들어 있지 않습니다.",
            },
            {
              text: "가입했지만 초대 코드를 입력하지 않은 로그인 계정은 14일이 지난 뒤 매주 하는 정리 때 지우며, 같은 방식으로 삭제 표시를 남깁니다.",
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
            { text: "이용자는 앱의 설정에서 기억을 보고 지우고, 기록을 내보내고, 계정을 삭제할 수 있습니다." },
            { text: "그 밖에 개인정보의 열람, 정정, 삭제, 처리 정지를 원하면 아래 연락처로 요청할 수 있으며, 회사는 지체 없이 조치합니다. 법정대리인이나 위임받은 사람을 통해서도 요청할 수 있으며, 이때는 위임장을 함께 보내야 합니다." },
            { text: "서비스는 만 14세 이상을 위한 것이며, 회사는 만 14세 미만 아동의 개인정보를 알고 수집하지 않습니다. 만 14세 미만이 가입한 사실을 알게 되면 그 계정을 지웁니다." },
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
          text: "서비스는 이용자가 AI와 대화하고 편지를 쓰며, 이용자가 말한 내용을 기억해 다음 대화에 반영하는 기능을 제공합니다. 서비스는 현재 무료이며, 초대받은 이용자만 쓸 수 있는 시범 운영 단계입니다. 회사는 기능을 바꾸거나 일시적으로 멈출 수 있으며, 중요한 변경은 앱이나 이 페이지에 미리 알립니다.",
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
            { text: "이용자는 Apple, Google, 이메일 중 하나로 가입하고 초대 코드를 입력해 서비스를 시작합니다. 만 14세 미만은 가입할 수 없습니다." },
            { text: "이용자는 자신의 계정을 직접 관리해야 하며, 다른 사람이 쓰게 해서는 안 됩니다." },
            { text: "이용자는 언제든 앱의 설정에서 계정을 삭제할 수 있습니다. 삭제하면 계정과 기록이 모두 지워지며 되돌릴 수 없고, 다시 쓰려면 새 초대 코드가 필요합니다." },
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
          text: "서비스의 답장은 AI가 만든 것으로, 틀리거나 이용자의 상황에 맞지 않을 수 있습니다. 답장은 의료, 법률, 재무, 심리 상담 등 전문가의 판단을 대신하지 않습니다. 위급한 상황에서는 112, 119 또는 자살예방상담전화 109 등 전문 기관에 바로 연락하십시오.",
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
            { text: "법령을 어기거나 다른 사람의 권리를 침해하는 내용을 입력하지 않습니다." },
            { text: "서비스를 자동화된 방법으로 대량 이용하거나, 서버와 다른 이용자의 데이터에 무단으로 접근하지 않습니다." },
            { text: "초대 코드를 팔거나 공개된 곳에 게시하지 않습니다." },
          ],
        },
        {
          type: "paragraph",
          text: "이용자가 이를 어기면 회사는 미리 알린 뒤 이용을 제한할 수 있습니다. 다만 다른 이용자나 서비스에 급박한 피해가 있으면 먼저 제한하고 알릴 수 있습니다.",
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
            { text: `문의: ${BUSINESS_INFO.email}` },
          ],
        },
      ],
    },
  ],
};
