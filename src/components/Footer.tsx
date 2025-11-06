
export default function Footer() {
  return (
    <footer className="bg-[#0EA800] text-white text-center py-6 md:py-8 lg:py-5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 px-4 md:px-6 lg:px-4">
        <div className="text-sm md:text-base">
          © YourSiteName 2025 All Rights Reserved
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:gap-8 text-sm md:text-base">
          <a href="/terms" className="hover:underline transition-all">
            Terms & Condition
          </a>
          <a href="/privacy" className="hover:underline transition-all">
            Privacy Policy
          </a>
          <a href="/contact" className="hover:underline transition-all">
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}