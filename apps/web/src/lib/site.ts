// 사이트 전체에서 쓰는 값은 여기 한 곳에서만 고칩니다.
// TODO 표시된 값은 확정되면 채워 주세요. (사업자 정보는 PG 심사 필수)
const TODO = "[입력 필요]";

export const site = {
  name: TODO, // 서비스명
  description: "바탕화면에서 함께 지내는 데스크탑 펫",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  product: {
    name: TODO,
    price: 0, // 원 단위, 1회 구매
  },

  downloads: {
    mac: "", // 체험판 다운로드 URL
    windows: "",
  },

  business: {
    companyName: TODO, // 상호
    ceo: TODO, // 대표자
    privacyOfficer: TODO, // 개인정보보호책임자
    email: TODO,
    phone: TODO,
    address: TODO,
    businessNumber: TODO, // 사업자등록번호
    mailOrderNumber: TODO, // 통신판매업 신고번호
  },
};

export const legalLinks = [
  { href: "/terms", label: "이용약관" },
  { href: "/refund", label: "환불정책" },
  { href: "/privacy", label: "개인정보처리방침" },
];
