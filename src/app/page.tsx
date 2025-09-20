 "use client";
import { useState } from "react";

export default function Home() {
  const [theme, setTheme] = useState("light");

  // Backgrounds for themes
  const themes: Record<string, string> = {
    light: "bg-white text-gray-900",
    dark: "bg-gray-900 text-white",
    gradient: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white",
  };

  return (
    <main className={`${themes[theme]} min-h-screen transition-all`}>
      {/* Navbar */}
      <header className="p-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Library of Shoaib Hassan</h1>
        <div className="space-x-2">
          <button
            onClick={() => setTheme("light")}
            className="px-3 py-1 rounded bg-gray-200 text-gray-900 hover:scale-105"
          >
            Light
          </button>
          <button
            onClick={() => setTheme("dark")}
            className="px-3 py-1 rounded bg-gray-700 text-white hover:scale-105"
          >
            Dark
          </button>
          <button
            onClick={() => setTheme("gradient")}
            className="px-3 py-1 rounded bg-pink-600 text-white hover:scale-105"
          >
            Gradient
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
          Shoaib Hassan
        </h2>
        <p className="text-xl md:text-2xl font-medium mb-6">
          Specialist in Artificial Intelligence
        </p>
        <p className="max-w-2xl text-lg md:text-xl leading-relaxed">
          Artificial Intelligence (AI) is transforming the world by enabling
          machines to learn, adapt, and make decisions. From chatbots to
          self-driving cars, AI is the backbone of modern innovation. Shoaib
          Hassan explores deep learning, neural networks, and intelligent
          automation to create smarter digital solutions.
        </p>
      </section>

      {/* About AI */}
      <section className="grid md:grid-cols-3 gap-6 px-6 pb-20">
        <div className="p-6 rounded-xl shadow-lg bg-opacity-80 backdrop-blur-md bg-white text-gray-900">
          <h3 className="text-xl font-bold mb-2">🤖 AI & Automation</h3>
          <p>
            AI helps automate tasks, improves productivity, and allows
            businesses to achieve more with less human effort.
          </p>
        </div>
        <div className="p-6 rounded-xl shadow-lg bg-opacity-80 backdrop-blur-md bg-white text-gray-900">
          <h3 className="text-xl font-bold mb-2">📊 Machine Learning</h3>
          <p>
            Machine learning algorithms analyze massive data sets, uncovering
            patterns and predictions that humans might miss.
          </p>
        </div>
        <div className="p-6 rounded-xl shadow-lg bg-opacity-80 backdrop-blur-md bg-white text-gray-900">
          <h3 className="text-xl font-bold mb-2">🌐 Future of AI</h3>
          <p>
            The future belongs to AI, driving industries like healthcare,
            finance, robotics, and personalized digital assistants.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center border-t">
        <p className="text-sm">
          © {new Date().getFullYear()} Shoaib Hassan | Artificial Intelligence
          Research & Development
        </p>
      </footer>
    </main>
  );
}
