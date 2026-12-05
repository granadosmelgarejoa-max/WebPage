import React, { useState } from 'react';
import { SvgVisualVariant } from '../data/products';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  svgVariant: SvgVisualVariant;
  className?: string;
}

const JerseyTemplate: React.FC<{
  primary: string;
  secondary: string;
  accent: string;
  pattern: 'solid' | 'stripes' | 'sash' | 'band' | 'center-stripe' | 'trim';
  label: string;
  includeShort?: boolean;
  shortColor?: string;
}> = ({
  primary,
  secondary,
  accent,
  pattern,
  label,
  includeShort = true,
  shortColor,
}) => {
  const sColor = shortColor || primary;
  const uid = label.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="45%" r="58%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09101E" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`shirtClip-${uid}`}>
          <path d="M114 34 L142 26 Q160 36 178 26 L206 34 L236 66 L216 88 L198 73 V142 H122 V73 L104 88 L84 66 Z" />
        </clipPath>
      </defs>

      <rect width="320" height="240" fill="#09101E" />
      <rect width="320" height="240" fill={`url(#glow-${uid})`} />

      {/* Jersey Body */}
      <g clipPath={`url(#shirtClip-${uid})`}>
        <rect x="80" y="20" width="160" height="130" fill={primary} />

        {pattern === 'stripes' && (
          <g fill={secondary}>
            <rect x="122" y="20" width="14" height="130" />
            <rect x="152" y="20" width="16" height="130" />
            <rect x="184" y="20" width="14" height="130" />
          </g>
        )}

        {pattern === 'band' && (
          <rect x="118" y="66" width="84" height="30" fill={secondary} />
        )}

        {pattern === 'sash' && (
          <polygon points="116,138 188,30 206,36 134,144" fill={secondary} />
        )}

        {pattern === 'center-stripe' && (
          <g>
            <rect x="148" y="20" width="24" height="130" fill="#F8FAFC" />
            <rect x="152" y="20" width="16" height="130" fill={secondary} />
          </g>
        )}

        {pattern === 'trim' && (
          <g>
            <rect x="122" y="70" width="6" height="72" fill={secondary} />
            <rect x="192" y="70" width="6" height="72" fill={secondary} />
          </g>
        )}

        {/* Collar & Sleeve Cuffs */}
        <path d="M140 26 Q160 40 180 26" fill="none" stroke={accent} strokeWidth="5" />
        <path d="M84 64 L106 86" stroke={accent} strokeWidth="5" />
        <path d="M236 64 L214 86" stroke={accent} strokeWidth="5" />
      </g>

      {/* Jersey Outline */}
      <path
        d="M114 34 L142 26 Q160 36 178 26 L206 34 L236 66 L216 88 L198 73 V142 H122 V73 L104 88 L84 66 Z"
        fill="none"
        stroke="rgba(148, 163, 184, 0.35)"
        strokeWidth="1.5"
      />

      {/* Crest & Brand mark */}
      <circle cx="176" cy="58" r="7" fill={accent} stroke="#09101E" strokeWidth="1.5" />
      <rect x="137" y="54" width="12" height="5" rx="1.5" fill={accent} />

      {/* Shorts if kit */}
      {includeShort ? (
        <g>
          <path
            d="M124 150 H196 L205 206 H169 L160 180 L151 206 H115 Z"
            fill={sColor}
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="1.5"
          />
          <rect x="124" y="150" width="72" height="7" fill={accent} opacity="0.85" />
          <line x1="120" y1="158" x2="117" y2="204" stroke={accent} strokeWidth="2.5" />
          <line x1="200" y1="158" x2="203" y2="204" stroke={accent} strokeWidth="2.5" />
        </g>
      ) : (
        <g>
          <rect x="115" y="160" width="90" height="24" rx="4" fill="#0F172A" stroke="rgba(56,189,248,0.28)" />
          <text
            x="160"
            y="176"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.5"
          >
            {label}
          </text>
        </g>
      )}
    </svg>
  );
};

const ProductSvgArtwork: React.FC<{ variant: SvgVisualVariant }> = ({ variant }) => {
  switch (variant) {
    // ===== CLUBES NIÑOS =====
    case 'club-realmadrid-kids':
      return (
        <JerseyTemplate
          primary="#F8FAFC"
          secondary="#1E3A8A"
          accent="#F59E0B"
          pattern="trim"
          label="MADRID KIDS"
          shortColor="#F1F5F9"
        />
      );
    case 'club-barcelona-kids':
      return (
        <JerseyTemplate
          primary="#1D4ED8"
          secondary="#991B1B"
          accent="#FBBF24"
          pattern="stripes"
          label="BARCA KIDS"
          shortColor="#1E3A8A"
        />
      );
    case 'club-alianza-kids':
      return (
        <JerseyTemplate
          primary="#0F2960"
          secondary="#F8FAFC"
          accent="#38BDF8"
          pattern="stripes"
          label="ALIANZA KIDS"
          shortColor="#0F2960"
        />
      );

    // ===== CLUBES JÓVENES =====
    case 'club-mancity-youth':
      return (
        <JerseyTemplate
          primary="#7DD3FC"
          secondary="#0F172A"
          accent="#F8FAFC"
          pattern="trim"
          label="CITY YOUTH"
          shortColor="#F8FAFC"
        />
      );
    case 'club-psg-youth':
      return (
        <JerseyTemplate
          primary="#0B193C"
          secondary="#DC2626"
          accent="#38BDF8"
          pattern="center-stripe"
          label="PSG YOUTH"
          shortColor="#0B193C"
        />
      );
    case 'club-universitario-youth':
      return (
        <JerseyTemplate
          primary="#FEF3C7"
          secondary="#7F1D1D"
          accent="#991B1B"
          pattern="trim"
          label="CREMA YOUTH"
          shortColor="#FEF3C7"
        />
      );

    // ===== CLUBES ADULTOS =====
    case 'club-realmadrid-adult':
      return (
        <JerseyTemplate
          primary="#F8FAFC"
          secondary="#0F172A"
          accent="#D97706"
          pattern="trim"
          label="REAL MADRID"
          includeShort={false}
        />
      );
    case 'club-boca-adult':
      return (
        <JerseyTemplate
          primary="#1E3A8A"
          secondary="#FACC15"
          accent="#FACC15"
          pattern="band"
          label="BOCA JUNIORS"
          shortColor="#1E3A8A"
        />
      );
    case 'club-river-adult':
      return (
        <JerseyTemplate
          primary="#F8FAFC"
          secondary="#DC2626"
          accent="#111827"
          pattern="sash"
          label="RIVER PLATE"
          includeShort={false}
        />
      );
    case 'club-liverpool-adult':
      return (
        <JerseyTemplate
          primary="#B91C1C"
          secondary="#F8FAFC"
          accent="#FDE68A"
          pattern="trim"
          label="LIVERPOOL FC"
          includeShort={false}
        />
      );

    // ===== ENTRENAMIENTO NIÑOS =====
    case 'train-ladder-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="85" fill="#1677FF" opacity="0.14" />
          <path d="M70 185 L125 50" stroke="#94A3B8" strokeWidth="4" />
          <path d="M250 185 L195 50" stroke="#94A3B8" strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = 62 + i * 22;
            const inset = (5 - i) * 7.5;
            return (
              <rect
                key={i}
                x={82 + inset}
                y={y}
                width={156 - inset * 2}
                height="8"
                rx="3"
                fill={i % 2 === 0 ? '#38BDF8' : '#F97316'}
              />
            );
          })}
        </svg>
      );

    case 'train-hurdles-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="85" fill="#38BDF8" opacity="0.13" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${i * 22}, ${i * 18})`}>
              <path
                d="M72 150 V106 Q72 96 82 96 H198 Q208 96 208 106 V150"
                fill="none"
                stroke={i === 2 ? '#38BDF8' : '#1677FF'}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <rect x="64" y="148" width="24" height="7" rx="3" fill="#E2E8F0" />
              <rect x="192" y="148" width="24" height="7" rx="3" fill="#E2E8F0" />
            </g>
          ))}
        </svg>
      );

    case 'train-cones-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="85" fill="#1677FF" opacity="0.15" />
          <rect x="155" y="54" width="10" height="132" rx="4" fill="#94A3B8" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0, ${-i * 15})`}>
              <ellipse cx="160" cy="176" rx="56" ry="15" fill={i % 2 === 0 ? '#1677FF' : '#38BDF8'} stroke="#09101E" strokeWidth="2" />
              <ellipse cx="160" cy="173" rx="18" ry="5" fill="#09101E" />
            </g>
          ))}
        </svg>
      );

    case 'train-parachute-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <path d="M88 92 Q160 28 232 92 Q196 112 160 100 Q124 112 88 92 Z" fill="#1677FF" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M124 58 Q160 44 196 58 L184 100 H136 Z" fill="#0F172A" opacity="0.85" />
          <line x1="92" y1="94" x2="156" y2="176" stroke="#38BDF8" strokeWidth="1.8" />
          <line x1="140" y1="100" x2="158" y2="176" stroke="#38BDF8" strokeWidth="1.8" />
          <line x1="180" y1="100" x2="162" y2="176" stroke="#38BDF8" strokeWidth="1.8" />
          <line x1="228" y1="94" x2="164" y2="176" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="132" y="176" width="56" height="16" rx="6" fill="#111C33" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );

    // ===== ENTRENAMIENTO JÓVENES =====
    case 'train-hurdles-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="88" fill="#1677FF" opacity="0.16" />
          <path d="M82 184 V78 H238 V184" fill="none" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="74" y="108" width="16" height="24" rx="2" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
          <rect x="230" y="108" width="16" height="24" rx="2" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
          <rect x="64" y="180" width="38" height="9" rx="4" fill="#1677FF" />
          <rect x="218" y="180" width="38" height="9" rx="4" fill="#1677FF" />
          <text x="160" y="64" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700" letterSpacing="1.5">
            20 / 30 / 40 CM
          </text>
        </svg>
      );

    case 'train-vest-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="85" fill="#1677FF" opacity="0.16" />
          <path
            d="M118 46 H138 L146 72 Q160 80 174 72 L182 46 H202 L212 186 H108 Z"
            fill="#111C33"
            stroke="#38BDF8"
            strokeWidth="2.4"
          />
          <rect x="116" y="108" width="88" height="14" rx="3" fill="#1677FF" />
          <rect x="116" y="138" width="88" height="14" rx="3" fill="#1677FF" />
          <rect x="150" y="104" width="20" height="22" rx="3" fill="#09101E" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="160" y="174" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="800" letterSpacing="1">
            5 KG PRO
          </text>
        </svg>
      );

    case 'train-bands-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <ellipse cx="160" cy="188" rx="95" ry="12" fill="#04070E" opacity="0.8" />
          <rect x="74" y="78" width="172" height="30" rx="15" fill="none" stroke="#7DD3FC" strokeWidth="9" />
          <rect x="86" y="98" width="148" height="28" rx="14" fill="none" stroke="#38BDF8" strokeWidth="9" />
          <rect x="98" y="118" width="124" height="26" rx="13" fill="none" stroke="#1677FF" strokeWidth="9" />
          <rect x="112" y="138" width="96" height="24" rx="12" fill="none" stroke="#1E40AF" strokeWidth="9" />
        </svg>
      );

    case 'train-rebounder-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <polygon points="88,184 114,56 232,56 206,184" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`v${i}`} x1={128 + i * 21} y1="60" x2={104 + i * 21} y2="180" stroke="#1677FF" strokeWidth="1.5" opacity="0.7" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`h${i}`} x1={110 - i * 5} y1={80 + i * 22} x2={226 - i * 5} y2={80 + i * 22} stroke="#1677FF" strokeWidth="1.5" opacity="0.7" />
          ))}
          <line x1="206" y1="184" x2="254" y2="184" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="232" y1="56" x2="254" y2="184" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    // ===== ENTRENAMIENTO ADULTOS =====
    case 'train-kettlebell-adult':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="126" r="85" fill="#1677FF" opacity="0.16" />
          <ellipse cx="160" cy="196" rx="56" ry="10" fill="#04070E" />
          <path d="M118 100 C118 46, 202 46, 202 100" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
          <circle cx="160" cy="142" r="52" fill="#111C33" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="122" y="182" width="76" height="12" rx="4" fill="#0B1324" />
          <text x="160" y="146" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="800">
            16 KG
          </text>
        </svg>
      );

    case 'train-sled-adult':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <path d="M68 174 Q54 174 58 158 M68 174 H238 Q256 174 252 156" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <rect x="92" y="156" width="136" height="14" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="148" y="84" width="22" height="72" rx="3" fill="#111C33" stroke="#38BDF8" strokeWidth="2" />
          <rect x="120" y="138" width="78" height="16" rx="4" fill="#1677FF" />
          <line x1="102" y1="90" x2="102" y2="156" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          <line x1="218" y1="90" x2="218" y2="156" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'train-abwheel-adult':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="118" r="64" fill="#111C33" stroke="#38BDF8" strokeWidth="6" />
          <circle cx="160" cy="118" r="46" fill="#09101E" stroke="#1677FF" strokeWidth="3" />
          <rect x="66" y="111" width="188" height="14" rx="7" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="160" cy="118" r="14" fill="#38BDF8" />
        </svg>
      );

    // ===== BALONES =====
    case 'ball-n3-kids':
    case 'ball-n4-youth':
    case 'ball-n5-turf-adult':
    case 'ball-mini-kids': {
      const ballRadius = variant === 'ball-mini-kids' ? 46 : variant === 'ball-n3-kids' ? 56 : 66;
      const accentColor =
        variant === 'ball-n3-kids'
          ? '#38BDF8'
          : variant === 'ball-n4-youth'
            ? '#1677FF'
            : variant === 'ball-n5-turf-adult'
              ? '#10B981'
              : '#60A5FA';
      const tag =
        variant === 'ball-n3-kids'
          ? 'N.° 3'
          : variant === 'ball-n4-youth'
            ? 'N.° 4'
            : variant === 'ball-n5-turf-adult'
              ? 'N.° 5 TURF'
              : 'MINI N.° 1';

      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="116" r={ballRadius + 24} fill={accentColor} opacity="0.14" />
          <ellipse cx="160" cy="192" rx="58" ry="9" fill="#04070E" />
          <circle cx="160" cy="116" r={ballRadius} fill="#F8FAFC" stroke={accentColor} strokeWidth="3" />
          <polygon
            points={`160,${116 - ballRadius * 0.36} ${160 + ballRadius * 0.34},${116 - ballRadius * 0.1} ${160 + ballRadius * 0.21},${116 + ballRadius * 0.3} ${160 - ballRadius * 0.21},${116 + ballRadius * 0.3} ${160 - ballRadius * 0.34},${116 - ballRadius * 0.1}`}
            fill="#0F172A"
            stroke={accentColor}
            strokeWidth="2"
          />
          <line x1="160" y1={116 - ballRadius} x2="160" y2={116 - ballRadius * 0.36} stroke="#0F172A" strokeWidth="2.5" />
          <line x1={160 + ballRadius * 0.9} y1={116 - ballRadius * 0.3} x2={160 + ballRadius * 0.34} y2={116 - ballRadius * 0.1} stroke="#0F172A" strokeWidth="2.5" />
          <line x1={160 - ballRadius * 0.9} y1={116 - ballRadius * 0.3} x2={160 - ballRadius * 0.34} y2={116 - ballRadius * 0.1} stroke="#0F172A" strokeWidth="2.5" />
          <text x="160" y="216" textAnchor="middle" fill={accentColor} fontSize="10" fontWeight="800" letterSpacing="2">
            {tag}
          </text>
        </svg>
      );
    }

    case 'ball-futsal-kids':
    case 'ball-futsal-youth':
    case 'ball-futsal-adult': {
      const fColor =
        variant === 'ball-futsal-kids'
          ? '#38BDF8'
          : variant === 'ball-futsal-youth'
            ? '#F59E0B'
            : '#1677FF';
      const fLabel =
        variant === 'ball-futsal-kids'
          ? 'FUTSAL JR'
          : variant === 'ball-futsal-youth'
            ? 'FUTSAL PRO GRIP'
            : 'FUTSAL OFICIAL';
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="116" r="82" fill={fColor} opacity="0.16" />
          <ellipse cx="160" cy="188" rx="58" ry="9" fill="#04070E" />
          <circle cx="160" cy="114" r="62" fill="#0F172A" stroke={fColor} strokeWidth="3" />
          <path d="M110 86 Q160 116 210 86" fill="none" stroke={fColor} strokeWidth="5" />
          <path d="M108 138 Q160 110 212 138" fill="none" stroke="#F8FAFC" strokeWidth="3" />
          <text x="160" y="214" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="800" letterSpacing="1.8">
            {fLabel}
          </text>
        </svg>
      );
    }

    case 'ball-multisport-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="116" r="88" fill="#1677FF" opacity="0.16" />
          <ellipse cx="160" cy="192" rx="64" ry="10" fill="#04070E" />
          <circle cx="160" cy="116" r="66" fill="#111C33" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M94 116 H226" stroke="#1677FF" strokeWidth="2.5" />
          <path d="M160 50 V182" stroke="#1677FF" strokeWidth="2.5" />
          <path d="M114 68 C140 96, 140 136, 114 164" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M206 68 C180 96, 180 136, 206 164" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="160" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" letterSpacing="2">
            KRYRON
          </text>
          <text x="160" y="136" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="700" letterSpacing="1.5">
            STREET N.° 6
          </text>
        </svg>
      );

    // ===== ACCESORIOS =====
    case 'acc-shinguard-kids':
    case 'acc-carbon-shinguard-adult': {
      const isCarbon = variant === 'acc-carbon-shinguard-adult';
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="85" fill="#1677FF" opacity="0.15" />
          <path
            d="M106 54 Q130 46 150 56 L142 174 Q124 184 108 174 Z"
            fill={isCarbon ? '#0F172A' : '#111C33'}
            stroke={isCarbon ? '#38BDF8' : '#1677FF'}
            strokeWidth="2.5"
          />
          <path
            d="M170 54 Q194 46 214 56 L206 174 Q188 184 172 174 Z"
            fill={isCarbon ? '#0F172A' : '#111C33'}
            stroke={isCarbon ? '#38BDF8' : '#1677FF'}
            strokeWidth="2.5"
          />
          {!isCarbon && (
            <>
              <rect x="104" y="168" width="42" height="24" rx="8" fill="#1677FF" />
              <rect x="168" y="168" width="42" height="24" rx="8" fill="#1677FF" />
            </>
          )}
          {isCarbon && (
            <>
              <line x1="114" y1="86" x2="140" y2="106" stroke="#38BDF8" strokeWidth="2" />
              <line x1="178" y1="86" x2="204" y2="106" stroke="#38BDF8" strokeWidth="2" />
              <text x="160" y="212" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="800" letterSpacing="2">
                FIBRA DE CARBONO
              </text>
            </>
          )}
        </svg>
      );
    }

    case 'acc-gloves-kids':
    case 'acc-gloves-youth':
    case 'acc-gloves-adult': {
      const gColor =
        variant === 'acc-gloves-kids'
          ? '#38BDF8'
          : variant === 'acc-gloves-youth'
            ? '#1677FF'
            : '#F8FAFC';
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="86" fill="#1677FF" opacity="0.16" />
          <path
            d="M92 128 V76 C92 68 104 68 104 76 V112 V58 C104 50 116 50 116 58 V108 V54 C116 46 128 46 128 54 V110 V66 C128 58 140 58 140 66 V132 L152 114 C158 106 168 112 162 122 L142 158 V192 H96 V154 Z"
            fill="#111C33"
            stroke={gColor}
            strokeWidth="2.4"
          />
          <rect x="96" y="170" width="46" height="16" rx="3" fill="#1677FF" />
          <path
            d="M228 128 V76 C228 68 216 68 216 76 V112 V58 C216 50 204 50 204 58 V108 V54 C204 46 192 46 192 54 V110 V66 C192 58 180 58 180 66 V132 L168 114 C162 106 152 112 158 122 L178 158 V192 H224 V154 Z"
            fill="#0F172A"
            stroke={gColor}
            strokeWidth="2.4"
          />
          <rect x="178" y="170" width="46" height="16" rx="3" fill="#1677FF" />
        </svg>
      );
    }

    case 'acc-bottle-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="124" r="82" fill="#38BDF8" opacity="0.16" />
          <rect x="148" y="34" width="24" height="14" rx="4" fill="#38BDF8" />
          <rect x="134" y="48" width="52" height="18" rx="4" fill="#1677FF" />
          <rect x="128" y="66" width="64" height="134" rx="16" fill="#111C33" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="128" y="114" width="64" height="28" fill="#1677FF" opacity="0.35" />
          <text x="160" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="800" letterSpacing="1.5">
            500 ML
          </text>
        </svg>
      );

    case 'acc-backpack-kids':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="88" fill="#1677FF" opacity="0.16" />
          <path d="M136 44 C136 30, 184 30, 184 44" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <rect x="96" y="46" width="128" height="154" rx="28" fill="#111C33" stroke="#38BDF8" strokeWidth="2.4" />
          <circle cx="160" cy="144" r="34" fill="#0B1324" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M135 128 L185 160 M135 160 L185 128" stroke="#1677FF" strokeWidth="1.5" opacity="0.7" />
          <text x="160" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" letterSpacing="2">
            JUNIOR 22L
          </text>
        </svg>
      );

    case 'acc-gripsocks-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="84" fill="#1677FF" opacity="0.16" />
          <path
            d="M118 46 H154 V142 L198 168 Q214 178 202 194 L126 178 Q114 174 114 158 Z"
            fill="#111C33"
            stroke="#38BDF8"
            strokeWidth="2.4"
          />
          <rect x="118" y="46" width="36" height="14" fill="#1677FF" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={136 + i * 16} cy={178 + i * 3} r="3.5" fill="#38BDF8" />
          ))}
        </svg>
      );

    case 'acc-duffel-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="88" fill="#1677FF" opacity="0.16" />
          <path d="M120 74 C120 44, 200 44, 200 74" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <rect x="64" y="74" width="192" height="108" rx="22" fill="#111C33" stroke="#38BDF8" strokeWidth="2.4" />
          <line x1="64" y1="112" x2="256" y2="112" stroke="#1677FF" strokeWidth="2.5" />
          <rect x="132" y="128" width="56" height="20" rx="4" fill="#09101E" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="160" y="142" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="800" letterSpacing="1.5">
            32 LITROS
          </text>
        </svg>
      );

    case 'acc-ktape-youth':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="84" fill="#1677FF" opacity="0.15" />
          <circle cx="128" cy="120" r="44" fill="#0F172A" stroke="#38BDF8" strokeWidth="12" />
          <circle cx="128" cy="120" r="22" fill="#09101E" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="196" cy="128" r="44" fill="#0F172A" stroke="#1677FF" strokeWidth="12" />
          <circle cx="196" cy="128" r="22" fill="#09101E" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );

    case 'acc-pump-timer-adult':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="86" fill="#1677FF" opacity="0.16" />
          <rect x="86" y="54" width="28" height="134" rx="8" fill="#111C33" stroke="#38BDF8" strokeWidth="2.2" />
          <rect x="74" y="46" width="52" height="12" rx="4" fill="#1677FF" />
          <circle cx="204" cy="128" r="44" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
          <rect x="196" y="72" width="16" height="12" rx="3" fill="#1677FF" />
          <rect x="176" y="114" width="56" height="26" rx="4" fill="#060911" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="204" y="131" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="monospace">
            00:45.2
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#09101E" />
          <circle cx="160" cy="120" r="82" fill="#1677FF" opacity="0.15" />
          <text x="160" y="124" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="800" letterSpacing="2">
            KRYRON SPORT
          </text>
        </svg>
      );
  }
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  imageUrl,
  svgVariant,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#09101E] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#09101E] ${className}`}>
      <ProductSvgArtwork variant={svgVariant} />
    </div>
  );
};
