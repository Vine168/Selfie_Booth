// ============================================================
// CameraFeed — live video + overlay canvas + countdown + flash
// ============================================================

// Maps strip style id → camera border/glow style
const STRIP_STYLE_RING = {
  classic: {
    border: "3px solid rgba(200,200,200,0.6)",
    shadow: "none",
    label: "🤍",
    color: "#aaa",
  },
  dark: {
    border: "3px solid rgba(200,160,80,0.8)",
    shadow: "0 0 18px rgba(200,160,80,0.4)",
    label: "🖤",
    color: "#c8a050",
  },
  pastel: {
    border: "3px solid rgba(244,167,185,0.9)",
    shadow: "0 0 18px rgba(244,167,185,0.4)",
    label: "🌸",
    color: "#f4a7b9",
  },
  vintage: {
    border: "3px solid rgba(200,160,80,0.7)",
    shadow: "0 0 14px rgba(200,160,80,0.3)",
    label: "📜",
    color: "#c8a050",
  },
  neon: {
    border: "3px solid rgba(255,110,180,1)",
    shadow: "0 0 24px rgba(255,110,180,0.7)",
    label: "💜",
    color: "#ff6eb4",
  },
  grid: {
    border: "3px solid rgba(160,160,160,0.5)",
    shadow: "none",
    label: "⊞",
    color: "#999",
  },
  minimal: {
    border: "3px solid rgba(230,230,230,0.4)",
    shadow: "none",
    label: "⬜",
    color: "#ccc",
  },
  polaroid: {
    border: "3px solid rgba(180,170,155,0.7)",
    shadow: "0 0 10px rgba(180,170,155,0.3)",
    label: "📷",
    color: "#a09080",
  },
};

export default function CameraFeed({
  videoRef,
  canvasRef,
  filter,
  frame,
  mirrored,
  countdown,
  flash,
  mode,
  stripStyleId,
  stripLayout,
  stripShots,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onTouchStart,
  onTouchMove,
  setStickers,
}) {
  const ring =
    mode === "strip" && stripStyleId
      ? STRIP_STYLE_RING[stripStyleId] || STRIP_STYLE_RING.classic
      : null;

  return (
    <div
      id="cam-wrap"
      style={{
        position: "relative",
        borderRadius: 20,
        overflow: "hidden",
        background: "#1a0a10",
        aspectRatio: "4/3",
        boxShadow: ring
          ? `0 16px 48px rgba(139,79,111,0.25), inset 0 0 0 3px rgba(244,167,185,0.15), ${ring.shadow}`
          : "0 16px 48px rgba(139,79,111,0.25), inset 0 0 0 3px rgba(244,167,185,0.15)",
        outline: ring ? ring.border : "none",
        transition: "outline 0.3s, box-shadow 0.3s",
      }}
    >
      {/* Live video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transform: mirrored ? "scaleX(-1)" : "none",
          filter: filter.css || "none",
        }}
      />

      {/* Frame overlay (CSS only — baked into canvas on capture) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 20,
          pointerEvents: "none",
          transition: "all 0.4s",
          ...frame.overlayStyle,
        }}
      />

      {/* Mirror badge */}
      {mirrored && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            zIndex: 10,
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            fontSize: "0.6rem",
            padding: "3px 8px",
            borderRadius: 20,
            pointerEvents: "none",
          }}
        >
          MIRROR ON
        </div>
      )}

      {/* Strip style badge */}
      {ring && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 10,
            background: "rgba(0,0,0,0.5)",
            color: ring.color,
            fontSize: "0.6rem",
            fontWeight: 600,
            padding: "3px 9px",
            borderRadius: 20,
            pointerEvents: "none",
            border: `1px solid ${ring.color}`,
            letterSpacing: "0.04em",
          }}
        >
          {ring.label} STRIP
        </div>
      )}

      {/* Sticker / text canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 5,
        }}
        onMouseDown={(e) => onMouseDown(e, setStickers)}
        onMouseMove={(e) => onMouseMove(e, setStickers)}
        onMouseUp={onMouseUp}
        onTouchStart={(e) => onTouchStart(e, setStickers)}
        onTouchMove={(e) => onTouchMove(e, setStickers)}
        onTouchEnd={onMouseUp}
      />

      {/* Countdown overlay */}
      {countdown !== null && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(4rem, 15vw, 8rem)",
            color: "#fff",
            textShadow: "0 0 40px rgba(244,167,185,0.8)",
          }}
        >
          {countdown}
        </div>
      )}

      {/* Layout guide overlay — strip mode: cinematic bottom bar */}
      {mode === "strip" &&
        stripLayout &&
        (() => {
          const total = stripLayout.cols * stripLayout.rows;
          const shotsDone = stripShots?.length ?? 0;
          if (shotsDone >= total) return null;

          // Fit all columns inside ~188 px, max 52 px per cell
          const cellW = Math.max(
            20,
            Math.min(
              52,
              Math.floor((188 - (stripLayout.cols - 1) * 4) / stripLayout.cols),
            ),
          );
          const cellH = Math.round(cellW * 0.72);

          return (
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 15,
                pointerEvents: "none",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)",
                padding: "2rem 1rem 0.85rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {/* Shot counter badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(244,167,185,0.6)",
                  borderRadius: 20,
                  padding: "0.18rem 0.85rem",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.1em",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                }}
              >
                <span style={{ color: "#f4a7b9", fontSize: "0.5rem" }}>✦</span>
                SHOT {shotsDone + 1} / {total}
                <span style={{ color: "#f4a7b9", fontSize: "0.5rem" }}>✦</span>
              </div>

              {/* Thumbnail grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${stripLayout.cols}, ${cellW}px)`,
                  gap: 4,
                }}
              >
                {Array(total)
                  .fill(0)
                  .map((_, i) => {
                    const isCurrent = i === shotsDone;
                    const isDone = i < shotsDone;
                    return (
                      <div
                        key={i}
                        style={{
                          width: cellW,
                          height: cellH,
                          borderRadius: 4,
                          overflow: "hidden",
                          border: isCurrent
                            ? "2px solid #f4a7b9"
                            : isDone
                              ? "1.5px solid rgba(140,230,150,0.85)"
                              : "1.5px solid rgba(255,255,255,0.2)",
                          background: isDone
                            ? "rgba(0,0,0,0.2)"
                            : isCurrent
                              ? "rgba(244,167,185,0.14)"
                              : "rgba(255,255,255,0.04)",
                          animation: isCurrent
                            ? "pulseBorder 1.4s ease-in-out infinite"
                            : "none",
                          transition:
                            "border-color 0.3s ease, background 0.3s ease",
                        }}
                      >
                        {isDone && stripShots?.[i] ? (
                          <img
                            src={stripShots[i]}
                            alt=""
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        ) : isCurrent ? (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <div
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "#f4a7b9",
                                animation: "pulse 1.4s ease-in-out infinite",
                              }}
                            />
                          </div>
                        ) : (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <div
                              style={{
                                width: 3,
                                height: 3,
                                borderRadius: "50%",
                                background: "rgba(255,255,255,0.25)",
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          );
        })()}

      {/* Flash effect */}
      {flash && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#fff",
            zIndex: 30,
            animation: "flash 0.5s ease forwards",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
