// Shared values
import { APP_NAME } from "../../utils/constants";

// Footer
function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-stone-500 sm:px-6 lg:px-8">
        © 2026 {APP_NAME}. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;