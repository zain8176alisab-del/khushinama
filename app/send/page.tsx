
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Greeting = {
  occasion?: string;
  recipient?: string;
  sender?: string;
  message?: string;
  photo?: string;
  password?: string;
  envelope?: string;
  animations?: string[];
  shareToken?: string;
};

const animationOptions = [
  { id: "flowers", name: "Flower Petals", emoji: "🌸", description: "Beautiful falling flower petals" },
  { id: "confetti", name: "Confetti Explosion", emoji: "🎉", description: "Colorful celebration confetti" },
  { id: "hearts", name: "Floating Hearts", emoji: "❤️", description: "Romantic floating hearts" },
  { id: "sparkles", name: "Magical Sparkles", emoji: "✨", description: "Glowing magical sparkles" },
  { id: "balloons", name: "Balloons", emoji: "🎈", description: "Colorful flying balloons" },
  { id: "fireworks", name: "Fireworks", emoji: "🎆", description: "Beautiful fireworks effects" },
  { id: "butterflies", name: "Butterflies", emoji: "🦋", description: "Flying butterflies" },
  { id: "snow", name: "Snowfall", emoji: "❄️", description: "Soft falling snowflakes" },
];

export default function SendPage() {
  const router = useRouter();

  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [selectedAnimations, setSelectedAnimations] = useState<string[]>([
    "flowers",
    "confetti",
    "hearts",
    "sparkles",
  ]);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedGreeting = sessionStorage.getItem("khushiNamaGreeting");

    if (!savedGreeting) return;

    try {
      const parsedGreeting = JSON.parse(savedGreeting);
      setGreeting(parsedGreeting);

      if (Array.isArray(parsedGreeting.animations)) {
        setSelectedAnimations(parsedGreeting.animations);
      }
    } catch {
      setGreeting(null);
    }
  }, []);

  function toggleAnimation(id: string) {
    setSelectedAnimations((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleAllAnimations() {
    if (selectedAnimations.length === animationOptions.length) {
      setSelectedAnimations([]);
    } else {
      setSelectedAnimations(animationOptions.map((item) => item.id));
    }
  }

  function getGreetingLink() {
    if (!greeting?.shareToken) return null;

    return `${window.location.origin}/open?token=${encodeURIComponent(greeting.shareToken)}`;
  }

  async function saveGreeting() {
    if (!greeting?.shareToken) {
      throw new Error("Greeting token not found. Please create a new greeting.");
    }

    const response = await fetch(
      `/api/greetings/${encodeURIComponent(greeting.shareToken)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          envelope: greeting.envelope || "",
          animations: selectedAnimations,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || "Could not save greeting.");
    }

    const updatedGreeting = {
      ...greeting,
      animations: selectedAnimations,
    };

    sessionStorage.setItem(
      "khushiNamaGreeting",
      JSON.stringify(updatedGreeting)
    );

    setGreeting(updatedGreeting);

    return true;
  }

  async function handleSaveAnimations() {
    setIsSaving(true);
    setError("");

    try {
      await saveGreeting();
      alert("Your greeting and animations have been saved successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function copyPassword() {
    if (!greeting?.password) {
      alert("Password not found.");
      return;
    }

    try {
      await navigator.clipboard.writeText(greeting.password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy password. Please copy it manually.");
    }
  }

  async function copyLink() {
    const link = getGreetingLink();

    if (!link) {
      alert("Greeting token not found. Please create a new greeting.");
      return;
    }

    try {
      await navigator.clipboard.writeText(link);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      alert("Could not copy link.");
    }
  }

  async function shareOnWhatsApp() {
    if (!greeting) return;

    const link = getGreetingLink();

    if (!link) {
      alert("Greeting token not found. Please create a new greeting.");
      return;
    }

    const whatsappWindow = window.open("about:blank", "_blank");

    if (!whatsappWindow) {
      alert("Please allow pop-ups in your browser to share on WhatsApp.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await saveGreeting();

      const message = `💌 A special surprise for you!

Hello ${greeting.recipient || "Dear Friend"}!

Someone has created a special greeting for you on Khushi Nama. ❤️

Open your surprise here:
${link}

From,
${greeting.sender || "Someone Special"}

Your password will be shared with you separately.`;

      const whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;

      whatsappWindow.location.href = whatsappURL;
    } catch (err) {
      whatsappWindow.close();

      setError(
        err instanceof Error ? err.message : "Could not share greeting."
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (!greeting) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-pink-50 p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md">
          <div className="text-6xl mb-5">💌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">
            Greeting Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            Please create your greeting first.
          </p>
          <button
            onClick={() => router.push("/create")}
            className="bg-pink-500 text-white px-7 py-3 rounded-xl font-semibold"
          >
            Create Greeting
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 px-5 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-pink-600 font-semibold tracking-widest uppercase text-sm mb-3">
            Khushi Nama
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Your Surprise is Ready!
          </h1>

          <p className="text-gray-500">
            Your beautiful greeting is ready to be shared.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center p-10">
            <div className="text-6xl mb-4">💌</div>

            <h2 className="text-3xl font-bold mb-2">
              Greeting Preview
            </h2>

            <p className="text-white/90">
              A special surprise for {greeting.recipient}
            </p>
          </div>

          <div className="p-7 md:p-10">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🎁</div>

              <h2 className="text-2xl font-bold text-gray-800">
                {greeting.occasion || "Special Occasion"}
              </h2>

              <p className="text-gray-500 mt-2">
                To: {greeting.recipient}
              </p>

              <p className="text-gray-500">
                From: {greeting.sender}
              </p>
            </div>

            {greeting.photo && (
              <img
                src={greeting.photo}
                alt="Greeting"
                className="w-full max-h-72 object-cover rounded-2xl mb-7"
              />
            )}

            <div className="bg-pink-50 rounded-2xl p-6 mb-8">
              <p className="text-gray-700 leading-8 whitespace-pre-wrap text-center">
                {greeting.message}
              </p>
            </div>

            <div className="border border-pink-200 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                  🎊 Celebration Animations
                </h3>

                <span className="text-sm text-pink-600 font-semibold">
                  {selectedAnimations.length} Selected
                </span>
              </div>

              <p className="text-gray-500 text-sm mb-5">
                Choose the animations you want your recipient to see when opening the greeting.
              </p>

              <button
                onClick={toggleAllAnimations}
                className="w-full border border-purple-300 text-purple-600 font-semibold py-3 rounded-xl mb-5 hover:bg-purple-50 transition"
              >
                {selectedAnimations.length === animationOptions.length
                  ? "Deselect All"
                  : "Select All Animations"}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {animationOptions.map((animation) => {
                  const isSelected = selectedAnimations.includes(animation.id);

                  return (
                    <button
                      key={animation.id}
                      type="button"
                      onClick={() => toggleAnimation(animation.id)}
                      className={`flex items-center gap-3 text-left p-4 rounded-xl border-2 transition ${
                        isSelected
                          ? "border-pink-400 bg-pink-50"
                          : "border-gray-200 bg-white hover:border-purple-300"
                      }`}
                    >
                      <span className="text-3xl">
                        {animation.emoji}
                      </span>

                      <span className="flex-1">
                        <span className="block font-semibold text-gray-800">
                          {animation.name}
                        </span>

                        <span className="block text-xs text-gray-500 mt-1">
                          {animation.description}
                        </span>
                      </span>

                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                          isSelected
                            ? "bg-pink-500 text-white"
                            : "border border-gray-300"
                        }`}
                      >
                        {isSelected ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleSaveAnimations}
                disabled={isSaving}
                className="w-full mt-5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
              >
                {isSaving ? "Saving..." : "Save Animation Selection"}
              </button>
            </div>

            <div className="border border-purple-200 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                🔐 Your Secret Password
              </h3>

              <div className="flex items-center justify-between gap-3 bg-gray-50 rounded-xl p-4">
                <span className="font-bold text-purple-700 tracking-widest">
                  {greeting.password || "Password unavailable"}
                </span>

                <button
                  onClick={copyPassword}
                  className="text-sm font-semibold text-pink-600"
                >
                  {copied ? "Copied!" : "Copy Password"}
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-3">
                Share this password separately with your recipient.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-6">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <button
                onClick={shareOnWhatsApp}
                disabled={isSaving}
                className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-3"
              >
                <span className="text-xl">📱</span>
                {isSaving ? "Saving Greeting..." : "Share on WhatsApp"}
              </button>

              <button
                onClick={copyLink}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 text-white font-bold py-4 rounded-xl transition"
              >
                {linkCopied ? "Link Copied!" : "Copy Greeting Link"}
              </button>

              <button
                onClick={() => router.push("/create")}
                className="w-full border-2 border-gray-200 text-gray-600 font-semibold py-4 rounded-xl hover:bg-gray-50 transition"
              >
                Edit Greeting
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          Made with love by Khushi Nama ❤️
        </p>
      </div>
    </main>
  );
}
