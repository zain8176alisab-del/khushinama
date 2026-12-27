
"use client";

import { useEffect, useRef, useState } from "react";

type Greeting = {
  occasion?: string;
  recipient?: string;
  recipientGender?: string;
  sender?: string;
  message?: string;
  photo?: string;
  envelope?: string;
  animations?: string[];
  decorations?: string[];
};

const animationItems: Record<string, string[]> = {
  flowers: ["🌸", "🌺", "🌷", "🌹", "💮"],
  confetti: ["🎉", "🎊", "🟣", "🟡", "🔵"],
  hearts: ["❤️", "💕", "💖", "💗", "💝"],
  sparkles: ["✨", "⭐", "🌟", "💫"],
  balloons: ["🎈", "🎈", "🎈", "🎀"],
  fireworks: ["🎆", "🎇", "✨", "💥"],
  butterflies: ["🦋", "🦋", "🌼"],
  snow: ["❄️", "❅", "❆", "⛄"],
};

export default function OpenGreetingPage() {
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [password, setPassword] = useState("");
  const [shareToken, setShareToken] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [greetingRevealed, setGreetingRevealed] = useState(false);
  const [error, setError] = useState("");
  const [isLoadingLink, setIsLoadingLink] = useState(true);
  const [isCheckingPassword, setIsCheckingPassword] = useState(false);
  const [showVideoChoice, setShowVideoChoice] = useState(false);
  const [videoStatus, setVideoStatus] = useState("");
  const [videoLoading, setVideoLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const selectedAnimations = (greeting?.animations || [
    "flowers",
    "confetti",
    "hearts",
    "sparkles",
  ]).filter((item) => animationItems[item]);

  const isGirl = greeting?.recipientGender === "Girl";
  const signature = isGirl ? "Best Wishes," : "With Love,";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      setShareToken(token);
    }

    setIsLoadingLink(false);
  }, []);

  async function handleUnlock() {
    if (!shareToken) {
      setError("Invalid greeting link.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    setIsCheckingPassword(true);
    setError("");

    try {
      const response = await fetch(`/api/greetings/${encodeURIComponent(shareToken)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Incorrect password. Please try again.");
        return;
      }

      setGreeting(result.greeting);
      setUnlocked(true);
      setGreetingRevealed(false);
      setShowVideoChoice(true);
      setPassword("");
    } catch {
      setError("Unable to open greeting. Please try again.");
    } finally {
      setIsCheckingPassword(false);
    }
  }

  function revealGreeting() {
    setShowVideoChoice(false);
    setGreetingRevealed(true);
  }

  function handleVideoDecline() {
    revealGreeting();
  }

  async function createGreetingVideo() {
    const canvas = canvasRef.current;

    if (!canvas || !greeting) return;

    if (!canvas.captureStream || typeof MediaRecorder === "undefined") {
      setVideoStatus(
        "Video creation is not supported by this browser. Please try Chrome."
      );
      return;
    }

    setVideoLoading(true);
    setVideoStatus("Creating your greeting video...");

    const context = canvas.getContext("2d");

    if (!context) {
      setVideoLoading(false);
      setVideoStatus("Could not create the video. Please try again.");
      return;
    }

    const width = canvas.width;
    const height = canvas.height;
    const duration = 10000;

    let photoImage: HTMLImageElement | null = null;

    if (greeting.photo) {
      photoImage = new Image();
      photoImage.src = greeting.photo;

      try {
        await photoImage.decode();
      } catch {
        photoImage = null;
      }
    }

    const animationList = selectedAnimations.length
      ? selectedAnimations
      : ["sparkles"];

    const particles = Array.from({ length: 48 }, (_, index) => {
      const type = animationList[index % animationList.length];
      const emojis = animationItems[type];

      return {
        emoji: emojis[index % emojis.length],
        x: (index * 173 + 43) % width,
        y: (index * 293 + 90) % height,
        size: 24 + (index % 4) * 10,
        speed: 0.7 + (index % 5) * 0.35,
        phase: index * 1.7,
      };
    });

    const drawRoundedRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      radius: number
    ) => {
      context.beginPath();
      context.moveTo(x + radius, y);
      context.lineTo(x + w - radius, y);
      context.quadraticCurveTo(x + w, y, x + w, y + radius);
      context.lineTo(x + w, y + h - radius);
      context.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      context.lineTo(x + radius, y + h);
      context.quadraticCurveTo(x, y + h, x, y + h - radius);
      context.lineTo(x, y + radius);
      context.quadraticCurveTo(x, y, x + radius, y);
      context.closePath();
    };

    const drawWrappedText = (
      text: string,
      centerX: number,
      startY: number,
      maxWidth: number,
      lineHeight: number,
      maxLines: number
    ) => {
      const words = text.split(/\s+/);
      const lines: string[] = [];
      let currentLine = "";

      words.forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;

        if (context.measureText(testLine).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      });

      if (currentLine) lines.push(currentLine);

      lines.slice(0, maxLines).forEach((line, index) => {
        context.fillText(line, centerX, startY + index * lineHeight);
      });
    };

    const drawVideoFrame = (time: number, startTime: number) => {
      const elapsed = time - startTime;

      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#ffe0ec");
      gradient.addColorStop(0.5, "#eadcff");
      gradient.addColorStop(1, "#ffd9e8");

      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle) => {
        const y =
          (particle.y + elapsed * 0.045 * particle.speed) % height;

        const x =
          particle.x +
          Math.sin(elapsed / 650 + particle.phase) * 35;

        const opacity =
          0.75 + Math.sin(elapsed / 500 + particle.phase) * 0.2;

        context.globalAlpha = opacity;
        context.font = `${particle.size}px "Segoe UI Emoji", "Apple Color Emoji", Arial`;
        context.textAlign = "center";
        context.fillText(particle.emoji, x, y);
      });

      context.globalAlpha = 1;
      context.shadowColor = "rgba(80,40,100,0.18)";
      context.shadowBlur = 30;
      context.fillStyle = "rgba(255,255,255,0.94)";

      drawRoundedRect(45, 100, width - 90, 1080, 45);
      context.fill();

      context.shadowBlur = 0;
      context.textAlign = "center";

      context.fillStyle = "#bd639b";
      context.font = '54px "Segoe UI Emoji", "Apple Color Emoji", Arial';
      context.fillText("🌹 ✨ 💐", width / 2, 190);

      context.font = "bold 66px Arial";
      context.fillStyle = "#71418f";
      context.fillText("💌", width / 2, 285);

      context.font = "bold 43px Arial";
      context.fillText(
        greeting.occasion || "Special Day",
        width / 2,
        375,
        width - 150
      );

      context.font = "bold 54px Arial";
      context.fillStyle = "#9b4eaf";
      context.fillText(
        greeting.recipient || "Someone Special",
        width / 2,
        465,
        width - 150
      );

      context.fillStyle = "#bd639b";
      context.font = '42px "Segoe UI Emoji", "Apple Color Emoji", Arial';
      context.fillText("🌸 ✨ 🌷", width / 2, 530);

      let messageStartY = 620;

      if (photoImage && photoImage.naturalWidth > 0) {
        const maxWidth = 340;
        const maxHeight = 300;

        const ratio = Math.min(
          maxWidth / photoImage.width,
          maxHeight / photoImage.height
        );

        const imageWidth = photoImage.width * ratio;
        const imageHeight = photoImage.height * ratio;

        context.save();
        context.beginPath();

        drawRoundedRect(
          (width - imageWidth) / 2,
          555,
          imageWidth,
          imageHeight,
          20
        );

        context.clip();

        context.drawImage(
          photoImage,
          (width - imageWidth) / 2,
          555,
          imageWidth,
          imageHeight
        );

        context.restore();

        messageStartY = 555 + imageHeight + 65;
      }

      context.fillStyle = "#57415f";
      context.font = "32px Arial";

      drawWrappedText(
        greeting.message || "A special message for you!",
        width / 2,
        messageStartY,
        width - 150,
        45,
        5
      );

      context.fillStyle = "#a044a8";
      context.font = "bold 40px Arial";

      const senderY = Math.min(messageStartY + 270, 1030);

      context.fillText(
        `${signature} ${greeting.sender || "Your Sender"}`,
        width / 2,
        senderY,
        width - 100
      );

      context.fillStyle = "#bd639b";
      context.font = '50px "Segoe UI Emoji", "Apple Color Emoji", Arial';
      context.fillText("🌹 ✨ 💐", width / 2, 1100);

      context.font = '42px "Segoe UI Emoji", "Apple Color Emoji", Arial';
      context.fillText(
        isGirl ? "🌸 🦋 🌷" : "❤️ ✨ 💝",
        width / 2,
        1150
      );

      context.globalAlpha = 1;
    };

    try {
      const stream = canvas.captureStream(30);

      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";

      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());

        const videoBlob = new Blob(chunks, { type: "video/webm" });
        const videoUrl = URL.createObjectURL(videoBlob);
        const link = document.createElement("a");

        link.href = videoUrl;
        link.download = "KhushiNama-Greeting.webm";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setVideoLoading(false);
        setVideoStatus(
          "Your greeting video is ready! Check your Downloads folder."
        );

        setShowVideoChoice(false);
        setGreetingRevealed(true);

        setTimeout(() => URL.revokeObjectURL(videoUrl), 60000);
      };

      recorder.onerror = () => {
        stream.getTracks().forEach((track) => track.stop());
        setVideoLoading(false);
        setVideoStatus("Something went wrong while creating the video.");
      };

      recorder.start(100);

      const startTime = performance.now();

      const animate = (time: number) => {
        drawVideoFrame(time, startTime);

        if (time - startTime < duration && recorder.state === "recording") {
          requestAnimationFrame(animate);
        } else if (recorder.state === "recording") {
          recorder.stop();
        }
      };

      requestAnimationFrame(animate);
    } catch {
      setVideoLoading(false);
      setVideoStatus("Video creation failed. Please try another browser.");
    }
  }

  const particles = Array.from({ length: 40 }, (_, index) => {
    const type =
      selectedAnimations.length > 0
        ? selectedAnimations[index % selectedAnimations.length]
        : "sparkles";

    const items = animationItems[type];

    return {
      id: index,
      type,
      emoji: items[index % items.length],
      left: `${(index * 37 + 7) % 100}%`,
      delay: `${(index % 12) * 0.45}s`,
      duration: `${5 + (index % 6)}s`,
      size: `${18 + (index % 5) * 7}px`,
    };
  });

  if (isLoadingLink) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-rose-200 p-6">
        <p className="text-purple-700 text-lg font-semibold">
          Loading your surprise...
        </p>
      </main>
    );
  }

  if (!shareToken) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-rose-200 p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="text-7xl mb-5">💌</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Invalid Greeting Link
          </h1>
          <p className="text-gray-500">
            This greeting link is invalid or incomplete.
          </p>
        </div>
      </main>
    );
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-rose-200 p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md w-full">
          <div className="text-7xl mb-6">💌</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            A Special Surprise!
          </h1>
          <p className="text-gray-500 mb-8">
            Someone has sent you a beautiful surprise. Enter your secret password to open it.
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleUnlock();
            }}
            placeholder="Enter your secret password"
            autoComplete="current-password"
            className="w-full border border-gray-300 rounded-xl px-5 py-4 text-gray-800 outline-none focus:ring-2 focus:ring-pink-400 mb-4"
          />

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <button
            onClick={handleUnlock}
            disabled={isCheckingPassword}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-4 rounded-xl hover:opacity-90 transition disabled:opacity-60"
          >
            {isCheckingPassword ? "Checking Password..." : "Unlock My Surprise"}
          </button>

          <p className="text-xs text-gray-400 mt-6">
            Made with love by Khushi Nama ❤️
          </p>
        </div>
      </main>
    );
  }

  if (!greeting) return null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-rose-200 py-12 px-5">
      <canvas
        ref={canvasRef}
        width={720}
        height={1280}
        className="hidden"
      />

      {greetingRevealed && (
        <>
          <style jsx>{`
            .particle {
              position: fixed;
              top: -60px;
              pointer-events: none;
              z-index: 20;
              animation-timing-function: linear;
              animation-iteration-count: infinite;
            }

            .flowers { animation-name: flowerFall; }
            .confetti { animation-name: confettiFall; }
            .hearts { animation-name: heartFloat; }
            .sparkles { animation-name: sparkleFall; }
            .balloons { animation-name: balloonFloat; }
            .fireworks { animation-name: fireworkBurst; }
            .butterflies { animation-name: butterflyFly; }
            .snow { animation-name: snowFall; }

            @keyframes flowerFall {
              0% { transform: translateY(-10vh) rotate(0deg); }
              100% { transform: translateY(115vh) rotate(540deg); }
            }

            @keyframes confettiFall {
              0% { transform: translateY(-10vh) rotate(0deg) scale(0.7); }
              100% { transform: translateY(115vh) rotate(900deg) scale(1.2); }
            }

            @keyframes heartFloat {
              0% { transform: translateY(110vh) scale(0.5); opacity: 0; }
              20% { opacity: 1; }
              100% { transform: translateY(-15vh) scale(1.3); opacity: 0; }
            }

            @keyframes sparkleFall {
              0% { transform: translateY(-10vh) scale(0.4) rotate(0deg); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: translateY(110vh) scale(1.4) rotate(360deg); opacity: 0; }
            }

            @keyframes balloonFloat {
              0% { transform: translateY(110vh) translateX(0); }
              50% { transform: translateY(40vh) translateX(25px); }
              100% { transform: translateY(-20vh) translateX(-20px); }
            }

            @keyframes fireworkBurst {
              0% { transform: translateY(70vh) scale(0.2); opacity: 0; }
              30% { transform: translateY(20vh) scale(1.5); opacity: 1; }
              60% { transform: translateY(10vh) scale(1); opacity: 1; }
              100% { transform: translateY(-10vh) scale(0.3); opacity: 0; }
            }

            @keyframes butterflyFly {
              0% { transform: translate(-20px, 110vh) rotate(-15deg); }
              50% { transform: translate(35px, 50vh) rotate(15deg); }
              100% { transform: translate(-25px, -15vh) rotate(-15deg); }
            }

            @keyframes snowFall {
              0% { transform: translateY(-10vh) translateX(0) rotate(0deg); }
              50% { transform: translateY(50vh) translateX(30px) rotate(180deg); }
              100% { transform: translateY(115vh) translateX(-20px) rotate(360deg); }
            }
          `}</style>

          {particles.map((particle) => (
            <span
              key={particle.id}
              className={`particle ${particle.type}`}
              style={{
                left: particle.left,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
                fontSize: particle.size,
              }}
            >
              {particle.emoji}
            </span>
          ))}

          <div className="relative z-10 max-w-2xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center p-10">
              <div className="text-5xl mb-4">🌹 ✨ 💐</div>
              <div className="text-6xl mb-4 animate-bounce">🎉🎁</div>

              <h1 className="text-4xl font-bold mb-3">
                Happy {greeting.occasion || "Special Day"}!
              </h1>

              <p className="text-lg">
                A special message for {greeting.recipient}
              </p>
            </div>

            <div className="p-8 md:p-12 text-center">
              <div className="text-5xl mb-6">💝</div>

              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Dear {greeting.recipient},
              </h2>

              {greeting.photo && (
                <img
                  src={greeting.photo}
                  alt="Greeting"
                  className="w-full max-h-80 object-cover rounded-2xl mb-8"
                />
              )}

              <p className="text-gray-700 text-lg leading-8 whitespace-pre-wrap">
                {greeting.message}
              </p>

              <div className="my-10 text-4xl">
                {greeting.decorations?.join(" ") || "🌹✨💐"}
              </div>

              <h3 className="text-2xl font-bold text-pink-600 mt-2">
                {signature} {greeting.sender}
              </h3>

              <div className="mt-10 text-3xl">
                {isGirl ? "🌸 🦋 🌷" : "❤️ ✨ 💝"}
              </div>
            </div>
          </div>
        </>
      )}

      {showVideoChoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-rose-200 p-5">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
            <div className="mb-4 text-6xl">🎬</div>

            <h2 className="text-2xl font-bold text-gray-800">
              Keep Your Surprise Forever!
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Would you like Khushi Nama to create a video of your greeting so you can keep it on your phone?
            </p>

            <button
              onClick={createGreetingVideo}
              disabled={videoLoading}
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-4 font-bold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {videoLoading ? "Creating Your Video..." : "Allow & Create Video"}
            </button>

            <button
              onClick={handleVideoDecline}
              disabled={videoLoading}
              className="mt-3 w-full rounded-xl border border-gray-200 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
            >
              Not Now
            </button>

            {videoStatus && (
              <p className="mt-5 text-sm font-medium text-purple-700">
                {videoStatus}
              </p>
            )}

            <p className="mt-5 text-xs text-gray-400">
              Your choice does not affect your greeting.
            </p>
          </div>
        </div>
      )}

      {videoStatus && !showVideoChoice && (
        <div className="fixed bottom-5 left-5 right-5 z-40 mx-auto max-w-md rounded-2xl bg-white p-4 text-center text-sm font-semibold text-purple-700 shadow-xl">
          {videoStatus}
        </div>
      )}
    </main>
  );
}
