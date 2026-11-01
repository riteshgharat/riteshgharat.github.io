import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // catch Ctrl/Cmd + P and open PDF consistently
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        window.open("/resume.pdf", "_blank");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <footer className="fixed bottom-0 w-full h-14 px-2 sm:px-10 flex items-center justify-end-safe">
      <div className="text-sm font-mono">
        {!location.pathname.includes("/blog") && (
          <>
            <span className="absolute py-2 left-0 text-[12px] font-mono ml-4 text-gray-500">
              <a
                href="https://hi.riteshgharat.me"
                target="_blank"
                rel="noopener noreferrer"
              >
                {">"} hi.riteshgharat.me
              </a>
            </span>
            {/* CSS breakpoints keep the server and client markup identical */}
            <span className="absolute right-0 text-base font-mono mr-4 mb-4 text-muted hidden sm:inline">
              Ctrl + P
            </span>
            <button
              className="inline-block px-2 py-1 bg-neutral-300 text-black border-t-2 border-l-2 border-t-neutral-100 border-l-neutral-100 border-r-4 border-b-4 border-r-neutral-600 border-b-neutral-600 dark:bg-neutral-700 dark:text-neutral-50 dark:border-t-neutral-500 dark:border-l-neutral-500 dark:border-r-neutral-900 dark:border-b-neutral-900 rounded font-bold hover:border-r-2 hover:border-b-2 hover:translate-y-0.5 hover:translate-x-0.5 transition-all select-none cursor-pointer sm:hidden"
              onClick={() => window.open("/resume.pdf", "_blank")}
            >
              Ctrl + P
            </button>
          </>
        )}
      </div>
    </footer>
  );
}

export default Footer;
