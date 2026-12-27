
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
  design?: string;
  textColor?: string;
  envelope?: string;
  envelopeIndex?: number;
  decorations?: string[];
  shareToken?: string;
};

const envelopes = [
  {
    name: "Pink Romance",
    color: "from-pink-400 to-rose-500",
    emoji: "💗",
    description: "Beautiful and romantic",
  },
  {
    name: "Golden Royal",
    color: "from-yellow-400 to-amber-600",
    emoji: "👑",
    description: "Elegant golden surprise",
  },
  {
    name: "Floral Garden",
    color: "from-green-300 to-emerald-500",
    emoji: "🌸",
    description: "Fresh floral beauty",
  },
  {
    name: "Royal Purple",
    color: "from-purple-500 to-indigo-600",
    emoji: "💜",
    description: "Luxury purple design",
  },
  {
    name: "Cute Surprise",
    color: "from-orange-300 to-pink-400",
    emoji: "🎀",
    description: "Cute and lovely",
  },
  {
    name: "Elegant Gold",
    color: "from-amber-300 to-yellow-600",
    emoji: "✨",
    description: "Classic and elegant",
  },
];

export default function EnvelopePage() {
  const router = useRouter();

  const [selectedEnvelope, setSelectedEnvelope] = useState(0);
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [saved, setSaved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const savedGreeting = sessionStorage.getItem("khushiNamaGreeting");

    if (savedGreeting) {
      try {
        const parsedGreeting = JSON.parse(savedGreeting);
        setGreeting(parsedGreeting);

        if (
          typeof parsedGreeting.envelopeIndex === "number" &&
          parsedGreeting.envelopeIndex >= 0 &&
          parsedGreeting.envelopeIndex < envelopes.length
        ) {
          setSelectedEnvelope(parsedGreeting.envelopeIndex);
        }
      } catch {
        setGreeting(null);
      }
    }
  }, []);

  function saveEnvelope() {
    if (!greeting) {
      alert("Please create your greeting first.");
      router.push("/create");
      return false;
    }

    if (!greeting.shareToken) {
      alert("Greeting token is missing. Please create your greeting again.");
      router.push("/create");
      return false;
    }

    const updatedGreeting = {
      ...greeting,
      envelope: envelopes[selectedEnvelope].name,
      envelopeIndex: selectedEnvelope,
    };

    sessionStorage.setItem(
      "khushiNamaGreeting",
      JSON.stringify(updatedGreeting)
    );

    setGreeting(updatedGreeting);
    setSaved(true);

    return true;
  }

  function handleConfirm() {
    if (!saveEnvelope()) return;

    setShowPreview(false);
  }

  function handlePreview() {
    if (!saveEnvelope()) return;

    setShowPreview(true);
  }

  function handleContinueToSend() {
    if (!saveEnvelope()) return;

    router.push("/send");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 px-5 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-pink-600 font-semibold tracking-widest uppercase text-sm mb-3">
            Khushi Nama
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Choose Your Envelope
          </h1>

          <p className="text-gray-500 max-w-xl mx-auto">
            Select a beautiful envelope for your special greeting.
          </p>
        </div>

        {greeting && (
          <div className="bg-white rounded-2xl shadow-sm p-5 mb-10 text-center">
            <p className="text-gray-500 text-sm mb-1">
              Your greeting is prepared for
            </p>

            <h2 className="text-xl font-bold text-gray-800">
              {greeting.recipient || "Your Special Person"} 💖
            </h2>

            <p className="text-sm text-pink-600 mt-1">
              {greeting.occasion || "Special Occasion"}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {envelopes.map((envelope, index) => (
            <button
              key={envelope.name}
              type="button"
              onClick={() => {
                setSelectedEnvelope(index);
                setSaved(false);
                setShowPreview(false);
              }}
              className={`text-left bg-white rounded-3xl p-5 shadow-md transition-all duration-300 hover:-translate-y-2 ${
                selectedEnvelope === index
                  ? "ring-4 ring-pink-400 shadow-xl"
                  : "hover:shadow-xl"
              }`}
            >
              <div className={`h-48 rounded-2xl bg-gradient-to-br ${envelope.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-center">
                  <div className="text-7xl mb-3">
                    {envelope.emoji}
                  </div>

                  <div className="text-white font-bold text-lg">
                    A Surprise For You
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-5">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {envelope.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {envelope.description}
                  </p>
                </div>

                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${
                  selectedEnvelope === index
                    ? "border-pink-500 bg-pink-500 text-white"
                    : "border-gray-300"
                }`}>
                  {selectedEnvelope === index && "✓"}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="max-w-xl mx-auto mt-12 text-center">
          <div className="bg-white rounded-3xl shadow-lg p-7">
            <p className="text-gray-500 text-sm mb-2">
              Selected Envelope
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {envelopes[selectedEnvelope].name}
            </h2>

            <div className={`h-40 rounded-2xl bg-gradient-to-br ${envelopes[selectedEnvelope].color} flex items-center justify-center mb-7`}>
              <div className="text-center text-white">
                <div className="text-6xl mb-2">💌</div>
                <p className="font-semibold">Open Your Surprise</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition"
            >
              Confirm Envelope Design
            </button>

            <button
              type="button"
              onClick={handlePreview}
              className="w-full mt-4 border-2 border-pink-500 text-pink-600 font-semibold py-3 rounded-xl hover:bg-pink-50 transition"
            >
              Preview Your Greeting
            </button>

            {saved && (
              <p className="mt-4 text-green-600 font-semibold">
                ✓ Envelope design saved successfully!
              </p>
            )}
          </div>
        </div>

        {showPreview && greeting && (
          <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-5 overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 my-auto">
              <div className={`rounded-2xl bg-gradient-to-br ${envelopes[selectedEnvelope].color} p-8 text-center text-white`}>
                <div className="text-6xl mb-4">💌</div>

                <p className="text-sm uppercase tracking-widest">
                  A Special Message For
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {greeting.recipient || "Someone Special"}
                </h2>

                <div className="text-4xl mt-5">
                  {envelopes[selectedEnvelope].emoji}
                </div>
              </div>

              <div className="text-center py-7">
                <div className="text-3xl mb-3">
                  {greeting.decorations?.join(" ") || "🌹 ✨ 💐"}
                </div>

                <h3 className="text-2xl font-bold text-gray-800">
                  {greeting.occasion || "Special Occasion"}
                </h3>

                {greeting.photo && (
                  <img
                    src={greeting.photo}
                    alt="Greeting"
                    className="w-40 h-40 object-cover rounded-2xl mx-auto mt-5"
                  />
                )}

                <p className="text-gray-700 mt-5 whitespace-pre-wrap">
                  {greeting.message || "Sending you lots of happiness and best wishes!"}
                </p>

                <p className="text-pink-600 font-semibold mt-6">
                  From: {greeting.sender || "Your Wishes"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleContinueToSend}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition"
              >
                Continue to Send →
              </button>

              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="w-full mt-3 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200"
              >
                Close Preview
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-gray-400 text-sm mt-10">
          Made with love by Khushi Nama ❤️
        </p>
      </div>
    </main>
  );
}
