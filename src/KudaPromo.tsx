import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const KUDA_PURPLE = '#40196D';
const KUDA_DARK = '#1C0933';
const KUDA_MINT = '#48D38A';
const KUDA_LIGHT_PURPLE = '#EFE8F8';

export const KudaPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene timings (22s total = 660 frames @ 30fps)
  // Scene 1: 0 - 95 (Brand Hook)
  // Scene 2: 90 - 205 (Phone + Credit Alert Notification)
  // Scene 3: 200 - 435 (Kuda Dashboard + 25 Free Transfers)
  // Scene 4: 430 - 545 (Kinetic Statement)
  // Scene 5: 540 - 660 (End Card)

  // --- Scene 1 Animations ---
  const s1Opacity = interpolate(frame, [0, 15, 80, 95], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s1Y = interpolate(frame, [0, 20], [35, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Scene 2 Animations ---
  const s2Opacity = interpolate(frame, [88, 102, 192, 206], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phoneSlide = spring({
    frame: frame - 90,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const notifDrop = spring({
    frame: frame - 112,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  // --- Scene 3 Animations ---
  const s3Opacity = interpolate(frame, [198, 212, 422, 436], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = spring({
    frame: frame - 202,
    fps,
    config: { damping: 15, stiffness: 110 },
  });
  const badgePop = spring({
    frame: frame - 265,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  // --- Scene 4 Animations ---
  const s4Opacity = interpolate(frame, [428, 440, 532, 545], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const barWidth = interpolate(frame, [438, 462], [0, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Scene 5 Animations ---
  const s5Opacity = interpolate(frame, [538, 555], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoScale = spring({
    frame: frame - 542,
    fps,
    config: { damping: 13, stiffness: 110 },
  });
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
  return (
    <AbsoluteFill
      style={{
        backgroundColor: KUDA_DARK,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        overflow: 'hidden',
      }}
    >      <Audio src={staticFile('voiceover.mp3')} />
      {/* Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 1100,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${KUDA_PURPLE} 0%, transparent 70%)`,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.85,
        }}
      />

      {/* SCENE 1: BRAND HOOK */}
      {frame < 98 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: s1Opacity,
            transform: `translateY(${s1Y}px)`,
            padding: '0 120px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '10px 26px',
              borderRadius: 999,
              backgroundColor: 'rgba(72, 211, 138, 0.16)',
              border: `1px solid ${KUDA_MINT}`,
              color: KUDA_MINT,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 2,
              marginBottom: 28,
            }}
          >
            KUDA BANKING
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.5,
            }}
          >
            Banking without the wahala.
            <br />
            <span style={{ color: KUDA_MINT }}>Money made simple.</span>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 2: PHONE MOCKUP + CREDIT ALERT */}
      {frame >= 86 && frame < 208 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: s2Opacity,
          }}
        >
          <div
            style={{
              width: 470,
              height: 860,
              borderRadius: 58,
              backgroundColor: '#0F061C',
              border: '8px solid #5B2C91',
              boxShadow: '0 30px 90px rgba(0,0,0,0.65)',
              padding: '26px 24px',
              transform: `translateY(${interpolate(phoneSlide, [0, 1], [180, 0])}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                width: 140,
                height: 34,
                borderRadius: 20,
                backgroundColor: '#000000',
                marginBottom: 28,
              }}
            />

            {/* Push Notification Banner */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '22px 22px',
                boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
                transform: `translateY(${interpolate(notifDrop, [0, 1], [-60, 0])}px) scale(${interpolate(
                  notifDrop,
                  [0, 1],
                  [0.9, 1]
                )})`,
                opacity: notifDrop,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: KUDA_PURPLE,
                      color: '#FFF',
                      fontWeight: 900,
                      fontSize: 16,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    k
                  </div>
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: 18,
                      color: KUDA_PURPLE,
                    }}
                  >
                    Kuda · Credit Alert
                  </span>
                </div>
                <span style={{ fontSize: 15, color: '#777' }}>now</span>
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#111',
                  marginBottom: 4,
                }}
              >
                + ₦250,000.00 Received
              </div>
              <div style={{ fontSize: 17, color: '#444' }}>
                Instant transfer from Tunde A. · Zero fees
              </div>
            </div>

            {/* Subtle Lock Screen Time */}
            <div
              style={{
                marginTop: 95,
                textAlign: 'center',
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>
                09:41
              </div>
              <div style={{ fontSize: 22, marginTop: 10, opacity: 0.7 }}>
                Instant alerts. Zero delays.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 3: KUDA DASHBOARD + ZERO FEES */}
      {frame >= 196 && frame < 438 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: s3Opacity,
          }}
        >
          <div
            style={{
              width: 1120,
              backgroundColor: '#FFFFFF',
              borderRadius: 36,
              padding: '54px 64px',
              boxShadow: '0 35px 90px rgba(0,0,0,0.55)',
              transform: `scale(${interpolate(cardScale, [0, 1], [0.92, 1])})`,
            }}
          >
            {/* Top Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 34,
              }}
            >
              <div>
                <div style={{ fontSize: 22, color: '#666', fontWeight: 600 }}>
                  Nigerian Naira Account
                </div>
                <div
                  style={{
                    fontSize: 64,
                    fontWeight: 900,
                    color: KUDA_PURPLE,
                    letterSpacing: -1.5,
                    marginTop: 4,
                  }}
                >
                  ₦485,200.00
                </div>
              </div>

              {/* Animated Free Transfer Pill */}
              <div
                style={{
                  backgroundColor: KUDA_MINT,
                  color: KUDA_DARK,
                  padding: '18px 28px',
                  borderRadius: 20,
                  fontWeight: 800,
                  fontSize: 24,
                  transform: `scale(${interpolate(badgePop, [0, 1], [0.8, 1])})`,
                  opacity: badgePop,
                }}
              >
                ✓ 25 Free Transfers / Mo
              </div>
            </div>

            {/* Action Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 24,
              }}
            >
              {[
                { title: 'Send Money', sub: '₦0.00 Transfer Fee', active: true },
                { title: 'Save Automatically', sub: 'Up to 15% p.a.', active: false },
                { title: 'Pay Bills & Airtime', sub: 'Instant settlement', active: false },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: item.active ? KUDA_PURPLE : KUDA_LIGHT_PURPLE,
                    color: item.active ? '#FFFFFF' : KUDA_PURPLE,
                    borderRadius: 24,
                    padding: '32px 28px',
                  }}
                >
                  <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      opacity: item.active ? 0.9 : 0.75,
                      fontWeight: 600,
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 4: BOLD KINETIC STATEMENT */}
      {frame >= 426 && frame < 548 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            justifyContent: 'center',
            padding: '0 160px',
            opacity: s4Opacity,
          }}
        >
          <div
            style={{
              width: barWidth,
              height: 14,
              backgroundColor: KUDA_MINT,
              borderRadius: 8,
              marginBottom: 32,
            }}
          />
          <div
            style={{
              fontSize: 104,
              fontWeight: 900,
              color: KUDA_PURPLE,
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            ZERO FEES.
            <br />
            INSTANT ALERTS.
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 5: END CARD */}
      {frame >= 536 && (
        <AbsoluteFill
          style={{
            backgroundColor: KUDA_PURPLE,
            justifyContent: 'center',
            alignItems: 'center',
            opacity: s5Opacity,
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(logoScale, [0, 1], [0.85, 1])})`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: 132,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: -4,
                lineHeight: 1,
              }}
            >
              kuda<span style={{ color: KUDA_MINT }}>.</span>
            </div>
            <div
              style={{
                fontSize: 32,
                color: KUDA_LIGHT_PURPLE,
                marginTop: 22,
                fontWeight: 600,
              }}
            >
              The money app for Africans.
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
