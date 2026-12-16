import Link from "next/link";
import { Desk, DeskWindow, Dock, textLink } from "@/components/Desk";
import { PET_PRICE, won } from "@/lib/pets";
import { site } from "@/lib/site";

const downloadButton =
  "rounded-lg px-5 py-3 font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground";

// 랜딩: 바탕화면 위 "앱 받기" 창 하나, 펫이 창 위와 독에 앉아 있다.
export function Desktop() {
  return (
    <Desk className="lg:pb-32">
      <DeskWindow
        aria-labelledby="home-title"
        title="앱 받기"
        sitter="rabbit"
        className="max-w-[40rem]"
        status={
          <>
            <p className="text-sm sm:text-base">한 마리 {won(PET_PRICE)}</p>
            <Link href="/shop" className={textLink}>
              상점 구경하기
            </Link>
          </>
        }
      >
        <div className="px-5 pt-8 pb-9 sm:px-10 sm:pt-10">
          <h1
            id="home-title"
            className="text-4xl font-black tracking-[-0.03em] text-balance sm:text-[3.375rem] sm:leading-[1.1]"
          >
            내 바탕화면에 사는 말랑 친구
          </h1>
          <p className="mt-3 text-lg text-foreground/70">
            앱은 무료예요. 마음에 드는 아이를 데려와 창 위에 올려 두세요.
          </p>

          <div id="download" className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.downloads.mac || undefined}
              className={`${downloadButton} bg-accent text-foreground`}
            >
              macOS용 다운로드
            </a>
            <a
              href={site.downloads.windows || undefined}
              className={`${downloadButton} bg-foreground text-window`}
            >
              Windows용 다운로드
            </a>
          </div>
        </div>
      </DeskWindow>

      <Dock pets={["cat", "frog", "panda", "otter", "penguin"]} />
    </Desk>
  );
}
