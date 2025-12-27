export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-purple-500/10">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-500 font-light text-sm md:text-base">
          Built with intention. Edited with precision.
        </p>
        <p className="text-gray-600 font-light text-xs mt-4">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </footer>
  );
}
