import { site } from "@/lib/site";

// 랜딩 히어로. 캐릭터 이미지는 그림이 준비되면 교체합니다.
export function Desktop() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-16">
      <div
        className="size-32 rounded-full bg-yellow-300"
        aria-label="캐릭터 자리"
      />
      <h1 className="text-4xl font-black">LOGO</h1>

      <div id="download" className="flex gap-3">
        <a
          href={site.downloads.mac || undefined}
          className="rounded-full bg-foreground px-6 py-3 font-semibold text-background"
        >
          macOS용 다운로드
        </a>
        <a
          href={site.downloads.windows || undefined}
          className="rounded-full border-2 border-foreground px-6 py-3 font-semibold"
        >
          Windows용 다운로드
        </a>
      </div>
    </section>
  );
}
