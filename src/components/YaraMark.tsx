import React from 'react';

export type MarkMode = 'full' | 'curve' | 'heart' | 'grid';

interface YaraMarkProps {
  mode?: MarkMode;
  className?: string;
  interactiveSplit?: boolean;
}

export const YARA_PATHS = {
  heartTorso:
    'M 82.000 54.459 C 82.000 56.753, 81.096 58.953, 79.488 60.575 C 77.880 62.197, 75.698 63.108, 73.424 63.108 L 70.208 63.108 L 70.208 66.351 C 70.208 68.645, 69.304 70.845, 67.696 72.467 C 66.087 74.089, 63.906 75.000, 61.631 75.000 C 59.357 75.000, 57.175 74.089, 55.567 72.467 C 53.958 70.845, 53.055 68.645, 53.055 66.351 L 53.055 50.135 C 53.055 48.988, 53.507 47.888, 54.311 47.077 C 55.115 46.266, 56.206 45.811, 57.343 45.811 L 73.424 45.811 C 75.698 45.811, 77.880 46.722, 79.488 48.344 C 81.096 49.966, 82.000 52.166, 82.000 54.459 L 82.000 54.459 Z',
  rightHead:
    'M 61.685 42.297 C 66.421 42.297, 70.261 38.425, 70.261 33.649 C 70.261 28.872, 66.421 25.000, 61.685 25.000 C 56.948 25.000, 53.108 28.872, 53.108 33.649 C 53.108 38.425, 56.948 42.297, 61.685 42.297 Z',
  leftHead:
    'M 41.120 42.351 C 45.857 42.351, 49.696 38.479, 49.696 33.703 C 49.696 28.926, 45.857 25.054, 41.120 25.054 C 36.383 25.054, 32.544 28.926, 32.544 33.703 C 32.544 38.479, 36.383 42.351, 41.120 42.351 Z',
  abstractTorso:
    'M 49.696 50.135 L 49.696 66.243 C 49.699 68.009, 49.173 69.734, 48.188 71.194 C 47.203 72.653, 45.805 73.780, 44.175 74.426 C 43.222 74.799, 42.208 74.994, 41.185 75.000 L 34.143 75.000 C 28.524 75.000, 23.876 70.453, 23.860 64.787 C 23.850 63.711, 24.014 62.640, 24.346 61.617 C 24.866 60.026, 26.090 57.683, 27.183 57.811 C 27.836 57.887, 28.030 58.795, 29.364 59.162 C 29.596 59.233, 29.836 59.269, 30.078 59.270 C 30.718 59.270, 31.331 59.014, 31.784 58.558 C 32.236 58.102, 32.490 57.483, 32.490 56.838 C 32.492 56.594, 32.456 56.351, 32.383 56.119 C 31.935 54.812, 30.361 54.450, 30.163 54.408 C 27.579 53.940, 25.136 52.881, 23.022 51.313 C 20.908 49.744, 19.178 47.708, 17.966 45.360 C 17.814 45.067, 17.671 44.769, 17.536 44.467 C 17.189 43.707, 17.006 42.881, 17.000 42.044 C 17.000 41.989, 17.001 41.935, 17.002 41.879 C 17.027 41.034, 17.265 38.762, 19.143 37.270 C 20.711 36.025, 22.487 36.067, 23.055 36.080 C 23.618 36.090, 24.176 36.181, 24.714 36.350 C 26.160 36.820, 27.025 37.770, 27.410 38.203 C 27.916 38.772, 28.173 39.286, 28.292 39.438 C 30.114 41.766, 32.498 43.582, 35.216 44.715 C 37.933 45.847, 40.894 46.257, 43.813 45.905 C 44.293 45.845, 44.776 45.813, 45.259 45.811 L 45.408 45.811 C 45.894 45.811, 46.377 45.894, 46.836 46.057 C 47.157 46.176, 47.464 46.330, 47.753 46.515 C 48.557 47.047, 49.355 48.372, 49.696 50.135 Z',
};

export const YaraMark: React.FC<YaraMarkProps> = ({
  mode = 'full',
  className = 'w-48 h-auto',
  interactiveSplit = false,
}) => {
  const isCurve = mode === 'curve';
  const isHeart = mode === 'heart';
  const isGrid = mode === 'grid';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="8 16 84 68"
      fill="none"
      className={`${className} ${interactiveSplit ? 'group' : ''}`}
      aria-label="Yara Rehab Brand Mark"
    >
      {/* Construction Grid Overlay */}
      <g
        className="transition-opacity duration-500"
        style={{ opacity: isGrid ? 1 : 0 }}
        pointerEvents="none"
      >
        {/* Outer clearspace frame */}
        <rect
          x="11"
          y="19"
          width="78"
          height="62"
          stroke="#CBD5E1"
          strokeWidth="0.35"
          strokeDasharray="1.4 1.4"
        />
        {/* Tight bounding box */}
        <rect
          x="17"
          y="25"
          width="65"
          height="50"
          stroke="#94A3B8"
          strokeWidth="0.3"
        />
        {/* Vertical center spine */}
        <line
          x1="51.375"
          y1="19"
          x2="51.375"
          y2="81"
          stroke="#0192D3"
          strokeWidth="0.3"
          strokeDasharray="1.2 1.2"
        />
        {/* Horizontal axis between heads and torsos */}
        <line
          x1="11"
          y1="44.08"
          x2="89"
          y2="44.08"
          stroke="#94A3B8"
          strokeWidth="0.28"
          strokeDasharray="1.2 1.2"
        />
        {/* Head geometry circles */}
        <circle
          cx="41.12"
          cy="33.70"
          r="8.58"
          stroke="#0192D3"
          strokeWidth="0.3"
          strokeDasharray="1 1"
        />
        <circle
          cx="61.68"
          cy="33.65"
          r="8.58"
          stroke="#CC3E2F"
          strokeWidth="0.3"
          strokeDasharray="1 1"
        />
        {/* Dimension ticks */}
        <text x="17" y="23.2" fill="#94A3B8" fontSize="2.2" fontFamily="JetBrains Mono, monospace">
          65u × 50u
        </text>
        <text x="73" y="79.5" fill="#94A3B8" fontSize="2.0" fontFamily="JetBrains Mono, monospace">
          1.3 : 1
        </text>
      </g>

      {/* Left Figure (Blue — Abstract Difference Without Stigma) */}
      <g
        className={`transition-all duration-500 ease-out ${
          interactiveSplit ? 'group-hover:-translate-x-[1.2px]' : ''
        }`}
        style={{
          opacity: isHeart ? 0.14 : isGrid ? 0.22 : 1,
        }}
      >
        <path
          d={YARA_PATHS.leftHead}
          fill="#0192D3"
          stroke={isGrid ? '#0192D3' : 'none'}
          strokeWidth={isGrid ? 0.35 : 0}
        />
        <path
          d={YARA_PATHS.abstractTorso}
          fill="#0192D3"
          stroke={isGrid ? '#0192D3' : 'none'}
          strokeWidth={isGrid ? 0.35 : 0}
        />
      </g>

      {/* Right Figure (Blue Head + Red Heart Torso — Empathy & Care) */}
      <g
        className={`transition-all duration-500 ease-out ${
          interactiveSplit ? 'group-hover:translate-x-[1.2px]' : ''
        }`}
        style={{
          opacity: isCurve ? 0.14 : isGrid ? 0.22 : 1,
        }}
      >
        <path
          d={YARA_PATHS.rightHead}
          fill="#0192D3"
          stroke={isGrid ? '#0192D3' : 'none'}
          strokeWidth={isGrid ? 0.35 : 0}
        />
        <path
          d={YARA_PATHS.heartTorso}
          fill="#CC3E2F"
          stroke={isGrid ? '#CC3E2F' : 'none'}
          strokeWidth={isGrid ? 0.35 : 0}
        />
      </g>

      {/* Callout marker for Curve mode */}
      {isCurve && (
        <g>
          <circle cx="30.2" cy="56.8" r="3.4" stroke="#0192D3" strokeWidth="0.45" fill="none" />
          <line x1="26.8" y1="56.8" x2="15" y2="56.8" stroke="#0192D3" strokeWidth="0.35" />
          <circle cx="15" cy="56.8" r="0.8" fill="#0192D3" />
        </g>
      )}

      {/* Callout marker for Heart mode */}
      {isHeart && (
        <g>
          <circle cx="71.5" cy="54.5" r="3.4" stroke="#CC3E2F" strokeWidth="0.45" fill="none" />
          <line x1="74.9" y1="54.5" x2="87" y2="54.5" stroke="#CC3E2F" strokeWidth="0.35" />
          <circle cx="87" cy="54.5" r="0.8" fill="#CC3E2F" />
        </g>
      )}
    </svg>
  );
};
