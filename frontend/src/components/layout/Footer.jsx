export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer lang="am" className="border-t border-slate-200/80 bg-[#faf8f5]">
      <div
        className="
          mx-auto
          flex
          max-w-6xl
          flex-col
          items-center
          justify-between
          gap-2
          px-4
          py-1.5
          text-center
          sm:flex-row
          sm:gap-3
          sm:px-8
          sm:py-2
          sm:text-left
        "
      >
        {/* =====================================================
            COPYRIGHT
        ===================================================== */}

        <p
          className="
            text-[10px]
            leading-4
            text-black/40
            sm:text-[11px]
          "
        >
          © {currentYear}{" "}
          <span className="font-bold text-black/65">
            አዶናይ ቲክቶክ አካዳሚ
          </span>
          . መብቱ በሕግ የተጠበቀ ነው።
        </p>

        {/* =====================================================
            ESSENTIAL LINKS
        ===================================================== */}
      </div>
    </footer>
  );
}
