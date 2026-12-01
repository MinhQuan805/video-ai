import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { faFolder, faArrowUp, faFileLines, faReceipt, faStickyNote } from '@fortawesome/free-solid-svg-icons';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
  ProjectTile,
} from './common';

const QUERY_TEXT = 'Hợp đồng thuê nhà khi nào hết hạn?';

/**
 * Scene 04 — Project 02: Bộ não thứ hai (472 -> 794 frames | 15.74s -> 26.46s)
 * Layout follows sample.mp4 1:1:
 * - 4A Title Card (local f0..48, SPLIT)
 * - 4B 3D Isometric Folder + Item Ingestion + Scanner Sweep (local f48..179, FULLSCREEN)
 * - 4C AI Chat Query + Blinking Cursor + Thinking Dots + 06/2027 Flash (local f179..322, SPLIT)
 */
export const Scene04Project02: React.FC = () => {
  const f = useCurrentFrame(); // 0..322 (global 472..794)

  // === 4A: Title Card (f0..50, SPLIT) ===
  const titleIn = easeBack(f, 0, 14);
  const titleT1 = easeExpo(f, 8, 22);
  const titleT2 = easeExpo(f, 16, 30);
  const titleOut = 1 - easeIO(f, 40, 50);

  // === 4B: 3D Folder Ingestion + Scanner (f48..180, FULLSCREEN) ===
  const f4BIn = easeExpo(f, 48, 64);
  const f4BOut = 1 - easeIO(f, 170, 180);
  const flapOpen = easeOut(f, 54, 70);
  const flapClose = easeIO(f, 130, 146);
  const frontFlapDeg = interpolate(flapOpen, [0, 1], [0, -34]) + interpolate(flapClose, [0, 1], [0, 34]);

  const noteDrop = easeExpo(f, 64, 84);
  const receiptDrop = easeExpo(f, 82, 102);
  const docsDrop = easeExpo(f, 100, 122);
  const driveIn = easeBack(f, 108, 122);
  const notionIn = easeBack(f, 114, 128);
  const aiStamp = easeBack(f, 145, 158);
  // Glowing orange AI scan beam sweeping down across closed folder (f152..172)
  const scanProg = easeIO(f, 150, 172);
  const scanVisible = f >= 150 && f <= 173;

  // === 4C: AI Chat Query (f178..322, SPLIT) ===
  const chatIn = easeExpo(f, 178, 194);
  const chatOut = 1 - easeIO(f, 312, 322);
  const typedCount = Math.floor(
    interpolate(f, [224, 274], [0, QUERY_TEXT.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const isSubmitted = f >= 278;
  const sendPulse = f >= 274 && f <= 284 ? 1 + 0.14 * Math.sin(((f - 274) / 10) * Math.PI) : 1;
  const cursorBlink = Math.floor(f / 7) % 2 === 0 && !isSubmitted && f >= 216;
  const thinkingVisible = f >= 280 && f < 298;
  const answerIn = easeExpo(f, 296, 310);
  const answerHighlightFlash = f >= 302 && f <= 318 ? easeOut(f, 302, 314) : f > 314 ? 1 : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== 4A: TITLE CARD (SPLIT) ================== */}
      {f < 52 && titleOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 225,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: titleOut,
            transform: `scale(${interpolate(titleOut, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ transform: `scale(${titleIn})` }}>
            <ProjectTile kind="folder" size={184} />
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONTS.frauncesNormal,
              fontSize: 70,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
              lineHeight: 1.08,
              opacity: titleT1,
              transform: `translateY(${(1 - titleT1) * 18}px)`,
            }}
          >
            Bộ não
          </div>
          <div
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 70,
              fontWeight: 700,
              color: PAPER_ACCENT,
              letterSpacing: '-1px',
              lineHeight: 1.12,
              opacity: titleT2,
              transform: `translateY(${(1 - titleT2) * 18}px)`,
            }}
          >
            thứ hai
          </div>
        </div>
      )}

      {/* ================== 4B: 3D FOLDER INGESTION & SCANNER (FULLSCREEN) ================== */}
      {f >= 48 && f < 181 && f4BOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: f4BIn * f4BOut,
            transform: `scale(${interpolate(f4BOut, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Compact Top Title */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 255,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <ProjectTile kind="folder" size={88} />
            <div style={{ marginTop: 14, fontFamily: FONTS.frauncesNormal, fontSize: 44, fontWeight: 800, color: PAPER_INK, lineHeight: 1.08 }}>
              Bộ não
            </div>
            <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 44, fontWeight: 700, color: PAPER_ACCENT, lineHeight: 1.08 }}>
              thứ hai
            </div>
          </div>

          {/* 3D Isometric Folder Stage */}
          <div
            style={{
              position: 'absolute',
              left: 250,
              top: 575,
              width: 580,
              height: 440,
              perspective: 1100,
            }}
          >
            {/* Soft ground cast shadow */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 382,
                width: 490,
                height: 44,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(30,29,27,0.18) 0%, rgba(30,29,27,0) 72%)',
              }}
            />

            {/* Folder Back Plate + Tab (zIndex 2) */}
            <div
              style={{
                position: 'absolute',
                left: 40,
                top: 90,
                width: 500,
                height: 310,
                zIndex: 2,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: -34,
                  width: 175,
                  height: 46,
                  borderRadius: '18px 18px 0 0',
                  backgroundColor: '#5688BA',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '0 24px 24px 24px',
                  backgroundColor: '#4D7DAD',
                  boxShadow: 'inset 0 12px 24px rgba(0,0,0,0.18)',
                }}
              />
            </div>

            {/* Pocket Interior Items (zIndex 5 — clipped safely inside folder pocket) */}
            <div
              style={{
                position: 'absolute',
                left: 40,
                top: -40,
                width: 500,
                height: 430,
                overflow: 'hidden',
                zIndex: 5,
              }}
            >
              {/* 1. Yellow Sticky Note ("Ghi chú") */}
              {f >= 64 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 34,
                    top: interpolate(noteDrop, [0, 1], [10, 158]),
                    width: 138,
                    height: 150,
                    borderRadius: 12,
                    backgroundColor: '#FCD34D',
                    boxShadow: '0 8px 18px rgba(30,29,27,0.14)',
                    padding: 16,
                    transform: `rotate(${interpolate(noteDrop, [0, 1], [-16, -6])}deg)`,
                    opacity: Math.min(1, noteDrop * 1.4),
                  }}
                >
                  <FaIcon icon={faStickyNote} size={22} color="#B45309" />
                  <div style={{ marginTop: 10, height: 6, width: '80%', borderRadius: 3, backgroundColor: 'rgba(180,83,9,0.28)' }} />
                  <div style={{ marginTop: 8, height: 6, width: '62%', borderRadius: 3, backgroundColor: 'rgba(180,83,9,0.22)' }} />
                </div>
              )}

              {/* 2. Paper Receipt ("Hóa đơn") */}
              {f >= 82 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 185,
                    top: interpolate(receiptDrop, [0, 1], [0, 138]),
                    width: 146,
                    height: 180,
                    borderRadius: 12,
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(30,29,27,0.10)',
                    boxShadow: '0 8px 20px rgba(30,29,27,0.12)',
                    padding: 16,
                    transform: `rotate(${interpolate(receiptDrop, [0, 1], [12, 2])}deg)`,
                    opacity: Math.min(1, receiptDrop * 1.4),
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <FaIcon icon={faReceipt} size={20} color={PAPER_ACCENT} />
                    <div style={{ width: 34, height: 8, borderRadius: 4, backgroundColor: PAPER_ACCENT, opacity: 0.7 }} />
                  </div>
                  {[85, 65, 90, 50].map((w, i) => (
                    <div key={i} style={{ marginTop: 9, height: 6, width: `${w}%`, borderRadius: 3, backgroundColor: 'rgba(30,29,27,0.15)' }} />
                  ))}
                </div>
              )}

              {/* 3. Docs + Drive + Notion ("Giấy tờ / Tài liệu") */}
              {f >= 100 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 332,
                    top: interpolate(docsDrop, [0, 1], [8, 152]),
                    width: 142,
                    height: 170,
                    borderRadius: 12,
                    backgroundColor: '#F8FAFC',
                    border: '1.5px solid rgba(30,29,27,0.10)',
                    boxShadow: '0 8px 18px rgba(30,29,27,0.12)',
                    padding: 14,
                    transform: `rotate(${interpolate(docsDrop, [0, 1], [15, 7])}deg)`,
                    opacity: Math.min(1, docsDrop * 1.4),
                  }}
                >
                  <FaIcon icon={faFileLines} size={22} color="#3B82F6" />
                  <div style={{ marginTop: 10, height: 6, width: '85%', borderRadius: 3, backgroundColor: 'rgba(30,29,27,0.16)' }} />
                  <div style={{ marginTop: 8, height: 6, width: '70%', borderRadius: 3, backgroundColor: 'rgba(30,29,27,0.12)' }} />
                </div>
              )}

              {f >= 108 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 112,
                    top: 220,
                    width: 66,
                    height: 66,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 8px 16px rgba(30,29,27,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${driveIn}) rotate(-8deg)`,
                  }}
                >
                  <Img src={staticFile('icon/drive.png')} style={{ width: 42, height: 42, objectFit: 'contain' }} />
                </div>
              )}

              {f >= 114 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 368,
                    top: 226,
                    width: 66,
                    height: 66,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 8px 16px rgba(30,29,27,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${notionIn}) rotate(6deg)`,
                  }}
                >
                  <Img src={staticFile('icon/notion.png')} style={{ width: 42, height: 42, objectFit: 'contain' }} />
                </div>
              )}
            </div>

            {/* Folder Front Flap (zIndex 8 — covers bottom of pocket & hinges open/shut) */}
            <div
              style={{
                position: 'absolute',
                left: 40,
                top: 138,
                width: 500,
                height: 262,
                borderRadius: 24,
                background: 'linear-gradient(165deg, #86B3DE 0%, #6B9AC8 100%)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                boxShadow: '0 18px 34px rgba(30,29,27,0.16)',
                transformOrigin: 'bottom center',
                transform: `rotateX(${frontFlapDeg}deg)`,
                zIndex: 8,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* AI Badge Stamped onto Closed Folder */}
              {f >= 145 && (
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 10px 24px rgba(30,29,27,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${aiStamp})`,
                  }}
                >
                  <AiHubTile size={84} style={{ boxShadow: 'none', border: 'none' }} />
                </div>
              )}

              {/* NHẤP NHÁY: Glowing Terracotta AI Scanner Beam */}
              {scanVisible && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: interpolate(scanProg, [0, 1], [-30, 270]),
                    height: 36,
                    background: `linear-gradient(180deg, rgba(200,82,40,0) 0%, rgba(200,82,40,0.58) 50%, rgba(200,82,40,0) 100%)`,
                    boxShadow: '0 0 24px rgba(200,82,40,0.55)',
                    zIndex: 12,
                  }}
                >
                  <div style={{ height: 4, marginTop: 16, backgroundColor: '#FF6B3D', opacity: 0.95 }} />
                </div>
              )}
            </div>

            {/* Clean Pointer Callouts */}
            {f >= 72 && flapClose < 0.3 && (
              <div style={{ position: 'absolute', left: -35, top: 82, opacity: (1 - flapClose * 3) * noteDrop, zIndex: 15 }}>
                <span style={{ fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: CARD_INK }}>Ghi chú</span>
                <div style={{ width: 80, height: 1.5, backgroundColor: 'rgba(30,29,27,0.35)', marginTop: 4 }} />
              </div>
            )}
            {f >= 90 && flapClose < 0.3 && (
              <div style={{ position: 'absolute', left: 485, top: 58, opacity: (1 - flapClose * 3) * receiptDrop, zIndex: 15 }}>
                <span style={{ fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: CARD_INK }}>Hóa đơn</span>
                <div style={{ width: 85, height: 1.5, backgroundColor: 'rgba(30,29,27,0.35)', marginTop: 4 }} />
              </div>
            )}
            {f >= 108 && flapClose < 0.3 && (
              <div style={{ position: 'absolute', left: 505, top: 158, opacity: (1 - flapClose * 3) * docsDrop, zIndex: 15 }}>
                <span style={{ fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: CARD_INK }}>Giấy tờ</span>
                <div style={{ width: 75, height: 1.5, backgroundColor: 'rgba(30,29,27,0.35)', marginTop: 4 }} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================== 4C: AI CHAT QUERY & INSTANT REPLY (SPLIT) ================== */}
      {f >= 178 && chatOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 235,
            width: 800,
            height: 565,
            borderRadius: 30,
            backgroundColor: '#FFFFFF',
            border: '1.5px solid rgba(30,29,27,0.09)',
            boxShadow: '0 18px 44px rgba(30,29,27,0.10)',
            padding: '24px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: chatIn * chatOut,
            transform: `translateY(${(1 - chatIn) * 20}px) scale(${interpolate(chatOut, [0, 1], [0.96, 1])})`,
          }}
        >
          {/* Top Header */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1.5px solid rgba(30,29,27,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <AiHubTile size={42} style={{ boxShadow: 'none', border: '1px solid rgba(30,29,27,0.08)' }} />
                <span style={{ fontFamily: FONTS.inter, fontSize: 26, fontWeight: 800, color: CARD_INK }}>Trợ lý AI</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 12,
                  backgroundColor: '#F5F2EC',
                  fontFamily: FONTS.inter,
                  fontSize: 20,
                  fontWeight: 700,
                  color: CARD_INK,
                }}
              >
                <FaIcon icon={faFolder} size={18} color="#D97706" />
                <span>Bộ não thứ hai</span>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {isSubmitted && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div
                    style={{
                      backgroundColor: '#F4EFE6',
                      padding: '14px 22px',
                      borderRadius: '20px 20px 6px 20px',
                      fontFamily: FONTS.inter,
                      fontSize: 23,
                      fontWeight: 600,
                      color: CARD_INK,
                      maxWidth: '82%',
                    }}
                  >
                    {QUERY_TEXT}
                  </div>
                </div>
              )}

              {/* 3 Blinking Thinking Dots */}
              {thinkingVisible && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 4 }}>
                  <AiHubTile size={38} style={{ boxShadow: 'none', border: 'none' }} />
                  <div style={{ display: 'flex', gap: 8, padding: '12px 18px', borderRadius: 18, backgroundColor: '#FAF8F5' }}>
                    {[0, 1, 2].map((i) => {
                      const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((f - i * 3) * 0.45));
                      return (
                        <div
                          key={i}
                          style={{
                            width: 11,
                            height: 11,
                            borderRadius: '50%',
                            backgroundColor: PAPER_ACCENT,
                            opacity: wave,
                            transform: `scale(${0.8 + wave * 0.3})`,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Instant Answer Card with 06/2027 Highlight */}
              {f >= 296 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 18,
                    padding: '16px 22px',
                    borderRadius: 20,
                    backgroundColor: '#FAF8F5',
                    border: `1.5px solid rgba(200,82,40,${0.18 + answerHighlightFlash * 0.28})`,
                    opacity: answerIn,
                    transform: `translateY(${(1 - answerIn) * 14}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <AiHubTile size={38} style={{ boxShadow: 'none', border: 'none' }} />
                    <div>
                      <div style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 600, color: 'rgba(30,29,27,0.65)' }}>
                        Hợp đồng thuê nhà hết hạn:
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.frauncesItalic,
                          fontSize: 54,
                          fontWeight: 800,
                          color: PAPER_ACCENT,
                          lineHeight: 1.05,
                          marginTop: 4,
                        }}
                      >
                        06/2027
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      width: 115,
                      height: 86,
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(30,29,27,0.1)',
                      padding: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ fontFamily: FONTS.inter, fontSize: 15, fontWeight: 800, color: CARD_INK }}>
                      Hợp đồng
                    </div>
                    <div style={{ height: 5, width: '90%', borderRadius: 3, backgroundColor: 'rgba(30,29,27,0.14)' }} />
                    <div style={{ height: 5, width: '65%', borderRadius: 3, backgroundColor: PAPER_ACCENT, opacity: 0.7 }} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Attachment Chips & Input Pill */}
          <div>
            {!isSubmitted && (
              <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                {['Hóa đơn', 'Ghi chú', 'Hợp đồng'].map((chip, idx) => {
                  const chipIn = easeBack(f, 196 + idx * 5, 208 + idx * 5);
                  return (
                    <div
                      key={chip}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 10,
                        backgroundColor: '#F5F2EC',
                        fontFamily: FONTS.inter,
                        fontSize: 19,
                        fontWeight: 600,
                        color: 'rgba(30,29,27,0.72)',
                        opacity: Math.min(1, chipIn * 1.4),
                        transform: `scale(${chipIn})`,
                      }}
                    >
                      {chip}
                    </div>
                  );
                })}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px 12px 22px',
                borderRadius: 20,
                backgroundColor: '#FAF8F5',
                border: '1.5px solid rgba(30,29,27,0.12)',
              }}
            >
              <div style={{ fontFamily: FONTS.inter, fontSize: 23, fontWeight: 600, color: typedCount > 0 && !isSubmitted ? CARD_INK : 'rgba(30,29,27,0.4)' }}>
                {isSubmitted || typedCount === 0
                  ? 'Hỏi gì cũng được'
                  : QUERY_TEXT.slice(0, typedCount)}
                {cursorBlink && (
                  <span style={{ color: PAPER_ACCENT, fontWeight: 800, marginLeft: 2 }}>|</span>
                )}
              </div>

              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  backgroundColor: typedCount > 0 && !isSubmitted ? PAPER_ACCENT : 'rgba(30,29,27,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${sendPulse})`,
                }}
              >
                <FaIcon icon={faArrowUp} size={20} color="#FFFFFF" />
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
