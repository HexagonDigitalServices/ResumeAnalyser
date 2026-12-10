const analysisIcons = {
  keywords: Target,
  impact: BarChart3,
  format: ClipboardCheck,
};

const ScoreRing = ({ score }) => {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={sr.wrap}>
      <svg className={sr.svg} viewBox="0 0 112 112" aria-hidden="true">
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="9"
        />
        <circle
          className={sr.circle}
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="url(#score-gradient)"
          strokeLinecap="round"
          strokeWidth="9"
          strokeDasharray={circumference}
          style={sr.ringOffsetStyle(offset)}
        />
        <defs>
          <linearGradient id="score-gradient" x1="0" x2="1">
            <stop stopColor="#9b8cff" />
            <stop offset="1" stopColor="#78e2a7" />
          </linearGradient>
        </defs>
      </svg>
      <div
        className={sr.textWrap}
        aria-label={`ATS score: ${score} out of 100`}
      >
        <span className={sr.scoreText}>{score}</span>
        <span className={sr.scoreSub}>out of 100</span>
      </div>
    </div>
  );
};