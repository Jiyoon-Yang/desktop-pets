// 상점에 파는 펫. 그림은 임시(public/pets/{id}.png), 최종 그림이 오면 파일만 교체합니다.
export const PET_PRICE = 3000; // 원, 한 마리 가격 (미정, 임시값)

export const pets = [
  { id: "rabbit", name: "토끼" },
  { id: "cat", name: "고양이" },
  { id: "dog", name: "강아지" },
  { id: "frog", name: "개구리" },
  { id: "chick", name: "병아리" },
  { id: "panda", name: "판다" },
  { id: "otter", name: "수달" },
  { id: "tiger", name: "호랑이" },
  { id: "mouse", name: "쥐" },
  { id: "pig", name: "돼지" },
  { id: "horse", name: "말" },
  { id: "bear", name: "곰" },
  { id: "sheep", name: "양" },
  { id: "fox", name: "여우" },
  { id: "raccoon", name: "너구리" },
  { id: "elephant", name: "코끼리" },
  { id: "penguin", name: "펭귄" },
  { id: "hen", name: "닭" },
  { id: "cow", name: "젖소" },
  { id: "seal", name: "물범" },
];

export type Pet = (typeof pets)[number];

export const findPet = (id: unknown) => pets.find((p) => p.id === id);

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
