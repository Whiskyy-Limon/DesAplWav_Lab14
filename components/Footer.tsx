export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-16">
      <div className="max-w-4xl mx-auto py-6 px-4 text-sm text-gray-500 flex justify-between">
        <span>© {new Date().getFullYear()} Sergio Reyes Guerra</span>
        <span>Hecho con Next.js & Tailwind CSS</span>
      </div>
    </footer>
  );
}
