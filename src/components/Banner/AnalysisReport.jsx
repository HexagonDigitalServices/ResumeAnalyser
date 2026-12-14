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

 <div className={s.altList}>
            {report.roleInsight.alternatives.length ? (
              report.roleInsight.alternatives.map((candidate, index) => {
                const width = Math.max(
                  12,
                  Math.round(
                    (candidate.rawScore /
                      (report.roleInsight.candidates[0]?.rawScore || 1)) *
                      100,
                  ) -
                    index * 6,
                );
                return (
                  <div key={candidate.role}>
                    <div className={s.altHeader}>
                      <span className={s.altName}>{candidate.role}</span>
                      <span className={s.altHint}>secondary signal</span>
                    </div>
                    <div className={s.altTrack}>
                      <div
                        className={s.altFill}
                        style={s.metricWidthStyle(width)}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className={s.altEmpty}>
                No other role was strongly supported by this resume.
              </p>
            )}
          </div>

                 <article className={s.recCard}>
          <div className={s.recHeader}>
            <Lightbulb className={s.recIcon} size={20} />
            <div>
              <h3 className={s.cardTitle}>Your improvement plan</h3>
              <p className={s.cardSub}>Concrete edits, ordered by value.</p>
            </div>
          </div>
          <div className={s.recList}>
            {report.recommendations.map((recommendation) => {
              const Icon = analysisIcons[recommendation.icon];
              return (
                <div key={recommendation.title} className={s.recItem}>
                  <span className={s.recIconWrap}>
                    <Icon size={17} />
                  </span>
                  <div>
                    <span
                      className={`${s.recPriorityBase} ${s.priority[recommendation.priority]}`}
                    >
                      {recommendation.priority}
                    </span>
                    <p className={s.recTitle}>{recommendation.title}</p>
                    <p className={s.recDesc}>{recommendation.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>