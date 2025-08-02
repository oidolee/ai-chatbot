import Link from "next/link";

export default function Header() {
  return (
    <header className="border border-red-500 h-16 flex items-center justify-between px-4">
      <div className="flex items-center space-x-2">
        <span className="text-2xl">🤖</span>
        <h1 className="text-2xl font-bold">
            AI Chatbot
        </h1>
      </div>
      <nav>
        <ul className="flex items-center space-x-4">
            <li>
                <Link href="/">HOME</Link>
            </li>
            <li>
                <Link href="/about">ABOUT</Link>
            </li>
        </ul>
      </nav>
    </header>
  );
} 