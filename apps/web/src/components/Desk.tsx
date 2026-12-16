import Image from "next/image";

// 바탕화면 세계의 공용 조각: 틸 바탕화면, 그 위에 뜬 창, 장식용 독.

export const primaryButton =
  "rounded-lg bg-accent px-5 py-2.5 font-bold whitespace-nowrap text-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export const textLink =
  "font-semibold whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function Desk({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative flex flex-1 flex-col items-center justify-center bg-desk px-4 pt-32 pb-16 sm:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

type DeskWindowProps = React.ComponentProps<"section"> & {
  title: React.ReactNode;
  sitter?: string; // 제목줄 위에 올라앉는 펫 id
  bigSitter?: boolean;
  status?: React.ReactNode;
};

export function DeskWindow({
  title,
  sitter,
  bigSitter,
  status,
  className = "",
  children,
  ...rest
}: DeskWindowProps) {
  return (
    <section
      {...rest}
      className={`relative flex w-full flex-col rounded-2xl bg-window shadow-[0_30px_60px_-12px_rgba(0,0,0,0.45)] ${className}`}
    >
      {sitter && (
        <span
          key={sitter}
          className={`pointer-events-none absolute bottom-[calc(100%-0.5rem)] drop-shadow-[0_6px_6px_rgba(0,0,0,0.25)] motion-safe:animate-hop ${
            bigSitter
              ? "right-8 size-36 sm:right-14 sm:size-48"
              : "right-10 size-24 sm:right-20 sm:size-30"
          }`}
        >
          <Image
            src={`/pets/${sitter}.png`}
            alt=""
            fill
            sizes={bigSitter ? "192px" : "120px"}
            loading="eager"
            className="object-contain object-bottom"
          />
        </span>
      )}

      <div className="flex h-11 shrink-0 items-center gap-2 rounded-t-2xl border-b border-black/10 bg-titlebar px-4">
        <span
          aria-hidden
          className="size-3 shrink-0 rounded-full bg-[#ff5f57]"
        />
        <span
          aria-hidden
          className="size-3 shrink-0 rounded-full bg-[#febc2e]"
        />
        <span
          aria-hidden
          className="size-3 shrink-0 rounded-full bg-[#28c840]"
        />
        <span className="ml-3 truncate text-sm font-bold">{title}</span>
      </div>

      {children}

      {status && (
        <div className="sticky bottom-0 flex h-16 shrink-0 items-center justify-between gap-4 rounded-b-2xl border-t border-black/10 bg-titlebar px-4 sm:px-6 lg:static">
          {status}
        </div>
      )}
    </section>
  );
}

// 창 하나 + 제목 하나로 끝나는 페이지(문서, 계정, 결제 결과 등)
export function DeskPage({
  title,
  windowTitle = title,
  sitter,
  status,
  width = "max-w-3xl",
  children,
}: {
  title: string;
  windowTitle?: string;
  sitter?: string;
  status?: React.ReactNode;
  width?: string;
  children?: React.ReactNode;
}) {
  return (
    <Desk>
      <DeskWindow
        title={windowTitle}
        sitter={sitter}
        status={status}
        aria-labelledby="page-title"
        className={width}
      >
        <div className="px-5 pt-7 pb-8 sm:px-10 sm:pt-9">
          <h1
            id="page-title"
            className="text-3xl font-black tracking-[-0.03em] text-balance sm:text-4xl"
          >
            {title}
          </h1>
          {children}
        </div>
      </DeskWindow>
    </Desk>
  );
}

export function Dock({ pets }: { pets: string[] }) {
  return (
    <div
      aria-hidden
      className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-end gap-3 rounded-3xl bg-white/20 px-4 pt-2 pb-3 lg:flex"
    >
      {pets.map((id) => (
        <span key={id} className="relative size-14">
          <Image
            src={`/pets/${id}.png`}
            alt=""
            fill
            sizes="56px"
            loading="eager"
            className="object-contain object-bottom"
          />
        </span>
      ))}
    </div>
  );
}
