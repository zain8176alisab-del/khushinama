
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const designs = [
  { name: "Pink Birthday", emoji: "🎂", bg: "linear-gradient(135deg,#ffe0ec,#f5c9ff)" },
  { name: "Golden Wishes", emoji: "🎉", bg: "linear-gradient(135deg,#fff0bd,#f8c76b)" },
  { name: "Floral Love", emoji: "🌸", bg: "linear-gradient(135deg,#fce1e9,#e9d5ff)" },
  { name: "Royal Surprise", emoji: "🎁", bg: "linear-gradient(135deg,#d9d5ff,#f8d9e9)" },
  { name: "Cute Celebration", emoji: "🧸", bg: "linear-gradient(135deg,#d9edff,#f8dff0)" },
  { name: "Elegant Wishes", emoji: "✨", bg: "linear-gradient(135deg,#f5e6c8,#e5d8f7)" },
];

const occasions = [
  "Birthday",
  "Wedding",
  "Eid Mubarak",
  "Ramadan",
  "Anniversary",
  "Graduation",
  "Congratulations",
  "New Baby",
  "Friendship",
  "Thank You",
  "Apology",
  "Other",
];

export default function CreateGreeting() {
  const router = useRouter();

  const [occasion, setOccasion] = useState("Birthday");
  const [customOccasion, setCustomOccasion] = useState("");
  const [selected, setSelected] = useState(0);
  const [recipient, setRecipient] = useState("");
  const [recipientGender, setRecipientGender] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState("");
  const [textColor, setTextColor] = useState("#71418f");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const design = designs[selected];

  const displayOccasion =
    occasion === "Other"
      ? customOccasion.trim() || "Your Special Occasion"
      : occasion;

  const signature =
    recipientGender === "Girl" ? "Best Wishes," : "With Love,";

  const handleContinue = async () => {
    if (isSaving) return;

    setError("");

    if (occasion === "Other" && !customOccasion.trim()) {
      setError("Please enter your custom occasion.");
      return;
    }

    if (!recipient.trim()) {
      setError("Please enter recipient's name.");
      return;
    }

    if (!recipientGender) {
      setError("Please select whether this greeting is for a boy or a girl.");
      return;
    }

    if (!password.trim()) {
      setError("Please create a password for your surprise.");
      return;
    }

    if (password.length < 4) {
      setError("Password must contain at least 4 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/greetings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          occasion: displayOccasion,
          recipient: recipient.trim(),
          recipientGender,
          sender: sender.trim() || "Your Wishes",
          message,
          password,
          photo: photo.startsWith("https://") ? photo : null,
          envelope: null,
          animations: [],
          decorations: ["🌹", "✨", "💐", "🌸"],
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.shareToken) {
        throw new Error(result.error || "Could not save your greeting.");
      }

      const greetingData = {
        occasion: displayOccasion,
        customOccasion: occasion === "Other" ? customOccasion.trim() : "",
        design,
        recipient: recipient.trim(),
        recipientGender,
        sender: sender.trim(),
        message,
        photo,
        textColor,
        password,
        decorations: ["🌹", "✨", "💐", "🌸"],
        shareToken: result.shareToken,
      };

      sessionStorage.setItem(
        "khushiNamaGreeting",
        JSON.stringify(greetingData)
      );

      router.push("/envelope");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf6] px-5 py-8 text-[#29213a] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between">
          <a href="/" className="text-2xl font-extrabold text-[#6d3ac7]">
            Khushi<span className="text-[#f08b75]">Nama</span> ✦
          </a>
          <a href="/" className="text-sm font-semibold text-[#796d87]">
            ← Home
          </a>
        </header>

        <div className="py-12 text-center">
          <p className="font-bold uppercase tracking-widest text-[#9565cf]">
            Create Something Special
          </p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Create Your Greeting
          </h1>
          <p className="mt-4 text-[#82798b]">
            Make a beautiful surprise for someone special.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section className="space-y-8 rounded-3xl bg-white p-6 shadow-sm sm:p-9">
            <div>
              <h2 className="text-xl font-bold">01. Choose Occasion</h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {occasions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setOccasion(item);
                      setSelected(0);
                      setError("");
                    }}
                    className={`rounded-xl border p-3 text-sm font-semibold transition ${
                      occasion === item
                        ? "border-[#8a55d5] bg-[#f5edff] text-[#7140bd]"
                        : "border-[#eee8f1] hover:border-[#cbb3e9]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {occasion === "Other" && (
                <div className="mt-5 rounded-2xl border border-[#e8d9fb] bg-[#faf6ff] p-4">
                  <label className="mb-2 block text-sm font-bold text-[#7140bd]">
                    What is this greeting for?
                  </label>
                  <input
                    type="text"
                    value={customOccasion}
                    onChange={(e) => {
                      setCustomOccasion(e.target.value);
                      setError("");
                    }}
                    placeholder="e.g. 12 Rabi ul Awwal, Independence Day..."
                    className="w-full rounded-xl border border-[#e5d9ef] bg-white p-3 outline-none transition focus:border-[#8a55d5]"
                  />
                  <p className="mt-2 text-xs text-[#82798b]">
                    Enter any special occasion you want to celebrate.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t pt-7">
              <h2 className="text-xl font-bold">02. Select Your Template</h2>
              <p className="mt-2 text-sm text-[#82798b]">
                Choose a design for your {displayOccasion} greeting.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {designs.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelected(index)}
                    className={`rounded-2xl border p-2 text-left transition ${
                      selected === index
                        ? "border-[#8a55d5] bg-[#faf6ff] ring-2 ring-[#e8d9fb]"
                        : "border-[#eee8f1]"
                    }`}
                  >
                    <div
                      className="flex h-28 items-center justify-center rounded-xl text-4xl"
                      style={{ background: item.bg }}
                    >
                      {item.emoji}
                    </div>
                    <p className="mt-3 text-sm font-bold">{item.name}</p>
                    <p className="mt-1 text-xs font-semibold text-[#8651cc]">
                      {selected === index ? "✓ Selected" : "Select"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-7">
              <h2 className="text-xl font-bold">03. Write Your Greeting</h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Recipient Name
                  </label>
                  <input
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Enter recipient's name"
                    className="w-full rounded-xl border p-3 outline-none focus:border-[#8a55d5]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold">
                    Who is this greeting for?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Boy", "Girl"].map((gender) => (
                      <button
                        key={gender}
                        type="button"
                        onClick={() => {
                          setRecipientGender(gender);
                          setError("");
                        }}
                        className={`rounded-xl border p-4 font-bold transition ${
                          recipientGender === gender
                            ? "border-[#8a55d5] bg-[#f5edff] text-[#7140bd] ring-2 ring-[#e8d9fb]"
                            : "border-[#eee8f1] hover:border-[#cbb3e9]"
                        }`}
                      >
                        {gender === "Boy" ? "👦 Boy" : "👧 Girl"}
                        {recipientGender === gender && " ✓"}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#82798b]">
                    We will adjust the greeting wording according to your selection.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Your Name
                  </label>
                  <input
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border p-3 outline-none focus:border-[#8a55d5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Your Personal Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write something beautiful..."
                    rows={5}
                    className="w-full resize-none rounded-xl border p-3 outline-none focus:border-[#8a55d5]"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-7">
              <h2 className="text-xl font-bold">04. Customize Your Card</h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Text Color
                  </label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="h-12 w-full cursor-pointer rounded-xl border p-1"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Upload Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () => {
                          setPhoto(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full rounded-xl border p-3 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-7">
              <h2 className="text-xl font-bold">05. Protect Your Surprise 🔒</h2>
              <p className="mt-2 text-sm text-[#82798b]">
                Create a password and share it privately with your recipient.
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Set Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create your surprise password"
                    className="w-full rounded-xl border p-3 outline-none focus:border-[#8a55d5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter password again"
                    className="w-full rounded-xl border p-3 outline-none focus:border-[#8a55d5]"
                  />
                </div>

                <p className="text-xs text-[#82798b]">
                  Remember to send this password separately to your recipient.
                </p>
              </div>
            </div>
          </section>

          <aside className="rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-6">
            <h2 className="text-xl font-bold">Live Preview</h2>
            <p className="mt-2 text-sm text-[#82798b]">
              Your greeting appears here while you edit.
            </p>

            <div
              className="mt-6 rounded-2xl p-7 text-center shadow-inner"
              style={{ background: design.bg, color: textColor }}
            >
              <div className="mb-3 text-3xl">🌹 ✨ 💐</div>
              <div className="text-6xl">{design.emoji}</div>
              <div className="mt-4 text-2xl">🌸 ✨ 🌹</div>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest">
                {displayOccasion}
              </p>
              <h2 className="mt-4 break-words text-3xl font-extrabold">
                {recipient || "Someone Special"}
              </h2>
              <div className="mx-auto my-5 h-px w-20 bg-current opacity-30" />
              <p className="whitespace-pre-wrap break-words text-base leading-7">
                {message || "Your beautiful message will appear here..."}
              </p>

              {photo && (
                <img
                  src={photo}
                  alt="Your greeting photo"
                  className="mx-auto mt-5 max-h-48 rounded-xl object-cover"
                />
              )}

              <p className="mt-8 font-semibold">
                {recipientGender ? signature : "Your Wishes,"} {sender || "Your Name"} ♥
              </p>
              <div className="mt-5 text-2xl">🌹 ✨ 💐</div>
            </div>

            <div className="mt-5 rounded-xl bg-[#f8f4fc] p-4 text-sm">
              <p><strong>Occasion:</strong> {displayOccasion}</p>
              <p className="mt-2"><strong>Recipient:</strong> {recipientGender || "Not selected"}</p>
              <p className="mt-2"><strong>Design:</strong> {design.name}</p>
            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handleContinue}
              disabled={isSaving}
              className="mt-6 w-full rounded-full bg-[#6d3ac7] px-5 py-4 font-bold text-white transition hover:bg-[#572ba7] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving Your Greeting..." : "Continue to Envelope Design →"}
            </button>
          </aside>
        </div>

        <section className="mt-16 rounded-3xl bg-white p-7 shadow-sm sm:p-10">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-extrabold text-[#6d3ac7]">
              Create Beautiful Free Online Greeting Cards with Khushi Nama
            </h2>

            <p className="mt-5 leading-8 text-[#82798b]">
              Khushi Nama makes it easy to create personalized digital greeting cards
              for the people you care about. Choose a beautiful design, write your
              own heartfelt message, add a photo, and create a special surprise
              that you can share online.
            </p>

            <h3 className="mt-8 text-xl font-bold">
              Greeting Cards for Every Special Occasion
            </h3>

            <p className="mt-3 leading-8 text-[#82798b]">
              Celebrate life's special moments with personalized greetings for
              birthdays, weddings, anniversaries, Eid Mubarak, Ramadan, graduations,
              congratulations, friendship, and many other occasions.
            </p>

            <h3 className="mt-8 text-xl font-bold">
              How to Create Your Digital Greeting
            </h3>

            <ol className="mt-3 list-inside list-decimal space-y-3 leading-7 text-[#82798b]">
              <li>Choose your special occasion.</li>
              <li>Select a beautiful greeting card template.</li>
              <li>Add the recipient's name and your personal message.</li>
              <li>Customize your card with colors and photos.</li>
              <li>Create a password and share your greeting privately.</li>
            </ol>

            <h3 className="mt-8 text-xl font-bold">
              Why Choose Khushi Nama?
            </h3>

            <p className="mt-3 leading-8 text-[#82798b]">
              Create personalized online greetings with beautiful designs,
              custom messages, photo options, and password-protected surprises.
              Make every celebration more memorable with Khushi Nama.
            </p>
          </div>
        </section>

        <footer className="py-10 text-center text-sm text-[#a49aaa]">
          Made with ♥ on Khushi Nama
        </footer>
      </div>
    </main>
  );
}
