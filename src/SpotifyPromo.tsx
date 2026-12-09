import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface PromoInput {
  headline?: string;
  subheadline?: string;
  notificationTitle?: string;
  notificationBody?: string;
  genres?: string[];
  accentColor?: string;
  bgColor?: string;
}

const DEFAULT_GENRES = [
  "Afrobeats & R&B",
  "Late Night Drives",
  "Chill Mixes",
  "Indie & Alt",
  "Hip-Hop",
  "Deep Focus",
];

const SpotifyMark: React.FC<{ size?: number; color?: string }> = ({
  size = 84,
  color = "#1DB954",
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="46" fill={color} />
    <path
      d="M24 38C40 33 61 34 77 43"
      stroke="#0B0E0C"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    <path
      d="M28 52C41 48 58 49 71 56"
      stroke="#0B0E0C"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M32 65C43 62 55 63 66 68"
      stroke="#0B0E0C"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
  </svg>
);

const Ambient: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.04) * 0.12 + 1;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${pulse})`,
          background: `radial-gradient(circle, ${accent}2E 0%, ${accent}0D 45%, transparent 72%)`,
          filter: "blur(24px)",
        }}
      />
    </AbsoluteFill>
  );
};

// 0:00 - 0:04 (120 frames): Brand Hook
const SceneHook: React.FC<{
  headline: string;
  subheadline: string;
  accent: string;
}> = ({ headline, subheadline, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const titleY = interpolate(frame, [12, 36], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [12, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(frame, [28, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 64,
        textAlign: "center",
      }}
    >
      <div style={{ transform: `scale(${logoScale})`, marginBottom: 28 }}>
        <SpotifyMark size={96} color={accent} />
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.08,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          marginTop: 14,
          fontSize: 28,
          fontWeight: 500,
          color: "#A7B0AA",
          opacity: subOpacity,
        }}
      >
        {subheadline}
      </div>
    </AbsoluteFill>
  );
};

// 0:04 - 0:15 (330 frames): iPhone 16 Notification Pop-Up -> App Entry -> Genre Cards
const ScenePhone: React.FC<{
  notificationTitle: string;
  notificationBody: string;
  genres: string[];
  accent: string;
}> = ({ notificationTitle, notificationBody, genres, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const notifDrop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  // Tap happens around frame 78 (~2.6s into scene), opening full app view by frame 105
  const appOpen = interpolate(frame, [78, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const selectedGenreIndex =
    frame > 185 ? 0 : frame > 155 ? 2 : frame > 130 ? 1 : -1;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 410,
          height: 820,
          borderRadius: 56,
          backgroundColor: "#141816",
          border: "3px solid rgba(255,255,255,0.16)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.75)",
          position: "relative",
          overflow: "hidden",
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${interpolate(phoneEnter, [0, 1], [0.88, 1])})`,
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            width: 118,
            height: 30,
            borderRadius: 999,
            backgroundColor: "#000000",
            alignSelf: "center",
            marginBottom: 18,
          }}
        />

        {/* iPhone Lock/Home Notification Banner */}
        <div
          style={{
            opacity: 1 - appOpen,
            transform: `translateY(${interpolate(notifDrop, [0, 1], [-90, 0])}px) scale(${
              frame >= 75 && frame <= 86 ? 0.96 : 1
            })`,
            backgroundColor: "rgba(32, 38, 35, 0.96)",
            border: `1px solid ${accent}55`,
            borderRadius: 24,
            padding: 16,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <SpotifyMark size={44} color={accent} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
              {notificationTitle}
            </div>
            <div style={{ fontSize: 14, color: "#B5C0B9", marginTop: 2 }}>
              {notificationBody}
            </div>
          </div>
        </div>

        {/* Music App View (Reveals on Tap) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "68px 22px 28px",
            opacity: appOpen,
            transform: `scale(${interpolate(appOpen, [0, 1], [1.06, 1])})`,
            background: `linear-gradient(180deg, ${accent}24 0%, #121513 38%)`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SpotifyMark size={34} color={accent} />
            <div style={{ fontSize: 22, fontWeight: 800 }}>Browse Genres</div>
          </div>

          <div style={{ fontSize: 14, color: "#B7C2BB" }}>
            Tap a vibe to explore curated mixes
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginTop: 6,
            }}
          >
            {genres.slice(0, 6).map((genre, idx) => {
              const cardPop = spring({
                frame: Math.max(0, frame - 92 - idx * 5),
                fps,
                config: { damping: 14, stiffness: 140 },
              });
              const isSelected = selectedGenreIndex === idx;

              return (
                <div
                  key={genre}
                  style={{
                    height: 112,
                    borderRadius: 18,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: isSelected ? accent : "#1E2420",
                    color: isSelected ? "#0B0E0C" : "#FFFFFF",
                    border: isSelected
                      ? `2px solid #FFFFFF`
                      : "1px solid rgba(255,255,255,0.08)",
                    transform: `scale(${
                      cardPop * (isSelected ? 1.03 : 1)
                    })`,
                    boxShadow: isSelected ? `0 12px 28px ${accent}55` : "none",
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.75 }}>
                    GENRE
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.2 }}>
                    {genre}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 0:15 - 0:19 (120 frames): Kinetic Typography
const SceneKinetic: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const line1 = interpolate(frame, [0, 22], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Opacity = interpolate(frame, [26, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 96px",
      }}
    >
      <div
        style={{
          width: 84,
          height: 6,
          borderRadius: 999,
          backgroundColor: accent,
          marginBottom: 28,
        }}
      />
      <div
        style={{
          fontSize: 74,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          opacity: line1Opacity,
          transform: `translateY(${line1}px)`,
        }}
      >
        EVERY MOOD.
      </div>
      <div
        style={{
          fontSize: 74,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: accent,
          opacity: line2Opacity,
          marginTop: 8,
        }}
      >
        EVERY GENRE.
      </div>
    </AbsoluteFill>
  );
};

// 0:19 - 0:22 (90 frames): Outro & Loop
const SceneOutro: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        transform: `scale(${scale})`,
      }}
    >
      <SpotifyMark size={104} color={accent} />
      <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.02em" }}>
        Spotify
      </div>
    </AbsoluteFill>
  );
};

export const SpotifyPromo: React.FC<PromoInput> = ({
  headline = "Every song you love",
  subheadline = "Already in your pocket",
  notificationTitle = "Spotify · New genres ready",
  notificationBody = "Tap to explore mixes & moods",
  genres = DEFAULT_GENRES,
  accentColor = "#1DB954",
  bgColor = "#0B0E0C",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        color: "#FFFFFF",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
      }}
    >
      <Ambient accent={accentColor} />
      <Sequence from={0} durationInFrames={120}>
        <SceneHook
          headline={headline}
          subheadline={subheadline}
          accent={accentColor}
        />
      </Sequence>
      <Sequence from={120} durationInFrames={330}>
        <ScenePhone
          notificationTitle={notificationTitle}
          notificationBody={notificationBody}
          genres={genres}
          accent={accentColor}
        />
      </Sequence>
      <Sequence from={450} durationInFrames={120}>
        <SceneKinetic accent={accentColor} />
      </Sequence>
      <Sequence from={570} durationInFrames={90}>
        <SceneOutro accent={accentColor} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default SpotifyPromo;
