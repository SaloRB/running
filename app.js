const runs = [
  { date: '2026-05-11', route: 'River Loop Tempo', location: 'Downtown Greenway', type: 'tempo', distance: 10.2, durationMin: 49, paceSec: 288, heartRate: 162, elevation: 88 },
  { date: '2026-05-10', route: 'Saturday Long Run', location: 'North Ridge Trail', type: 'long', distance: 18.4, durationMin: 102, paceSec: 333, heartRate: 151, elevation: 238 },
  { date: '2026-05-08', route: 'Canal Recovery', location: 'Canal Path', type: 'easy', distance: 6.8, durationMin: 39, paceSec: 344, heartRate: 138, elevation: 24 },
  { date: '2026-05-06', route: 'Track Session 6x800', location: 'Municipal Track', type: 'interval', distance: 9.1, durationMin: 43, paceSec: 283, heartRate: 168, elevation: 12 },
  { date: '2026-05-04', route: 'Evening Aerobic', location: 'South Park', type: 'easy', distance: 8.3, durationMin: 47, paceSec: 340, heartRate: 141, elevation: 46 },
  { date: '2026-05-03', route: 'Hill Circuit Long', location: 'West Summit', type: 'long', distance: 16.9, durationMin: 97, paceSec: 344, heartRate: 154, elevation: 310 },
  { date: '2026-05-01', route: 'Threshold Blend', location: 'Harbor Front', type: 'tempo', distance: 11.5, durationMin: 56, paceSec: 292, heartRate: 160, elevation: 72 },
  { date: '2026-04-29', route: 'Bridge Repeats', location: 'East Bridge', type: 'interval', distance: 8.1, durationMin: 38, paceSec: 281, heartRate: 170, elevation: 64 },
  { date: '2026-04-27', route: 'Sunday Endurance', location: 'Lakeside Belt', type: 'long', distance: 15.6, durationMin: 88, paceSec: 338, heartRate: 149, elevation: 126 },
  { date: '2026-04-24', route: 'Rainy Shakeout', location: 'Old Town', type: 'easy', distance: 5.4, durationMin: 31, paceSec: 344, heartRate: 136, elevation: 18 },
  { date: '2026-04-22', route: 'Progression Tempo', location: 'University Loop', type: 'tempo', distance: 9.8, durationMin: 47, paceSec: 288, heartRate: 164, elevation: 58 },
  { date: '2026-04-20', route: 'Recovery Miles', location: 'Elm District', type: 'easy', distance: 7.2, durationMin: 41, paceSec: 342, heartRate: 139, elevation: 32 }
];

const weeklyGoalKm = 50;
const monthlyGoalKm = 180;
const longRunGoalKm = 20;
const monthlyTempoGoal = 4;
const weeklyRunGoal = 4;

const state = {
  range: 'week',
  type: 'all'
};

const activityTypeConfig = {
  easy: {
    label: 'Easy',
    color: '#4dd6ff',
    description: 'Aerobic support with relaxed turnover and smooth recovery.'
  },
  tempo: {
    label: 'Tempo',
    color: '#ff7597',
    description: 'Threshold-focused work that sharpens sustained race rhythm.'
  },
  long: {
    label: 'Long',
    color: '#3dd598',
    description: 'Durable endurance sessions that reinforce efficiency over time.'
  },
  interval: {
    label: 'Interval',
    color: '#a386ff',
    description: 'High-output repetition work designed to lift top-end speed.'
  }
};

const elements = {
  rangeFilters: document.getElementById('rangeFilters'),
  typeFilters: document.getElementById('typeFilters'),
  dateRangeLabel: document.getElementById('dateRangeLabel'),
  activityMeta: document.getElementById('activityMeta'),
  totalDistance: document.getElementById('totalDistance'),
  distanceDelta: document.getElementById('distanceDelta'),
  averagePace: document.getElementById('averagePace'),
  totalTime: document.getElementById('totalTime'),
  averageHeartRate: document.getElementById('averageHeartRate'),
  weeklyProgress: document.getElementById('weeklyProgress'),
  progressBar: document.getElementById('progressBar'),
  progressLabel: document.getElementById('progressLabel'),
  longestRun: document.getElementById('longestRun'),
  bestPace: document.getElementById('bestPace'),
  trendNote: document.getElementById('trendNote'),
  distanceChart: document.getElementById('distanceChart'),
  zoneChart: document.getElementById('zoneChart'),
  runsTableBody: document.getElementById('runsTableBody'),
  emptyState: document.getElementById('emptyState'),
  runCountLabel: document.getElementById('runCountLabel'),
  activitiesHeadline: document.getElementById('activitiesHeadline'),
  activitiesSubhead: document.getElementById('activitiesSubhead'),
  activitiesHeroTitle: document.getElementById('activitiesHeroTitle'),
  activitiesHeroText: document.getElementById('activitiesHeroText'),
  activitiesTotalDistance: document.getElementById('activitiesTotalDistance'),
  activitiesTotalTime: document.getElementById('activitiesTotalTime'),
  featuredRoute: document.getElementById('featuredRoute'),
  featuredNarrative: document.getElementById('featuredNarrative'),
  featuredDistance: document.getElementById('featuredDistance'),
  featuredPace: document.getElementById('featuredPace'),
  featuredHeartRate: document.getElementById('featuredHeartRate'),
  typeSplit: document.getElementById('typeSplit'),
  activityHighlights: document.getElementById('activityHighlights'),
  activityFeed: document.getElementById('activityFeed'),
  activitiesFeedLabel: document.getElementById('activitiesFeedLabel'),
  goalsHeadline: document.getElementById('goalsHeadline'),
  goalsSubhead: document.getElementById('goalsSubhead'),
  goalsHeroTitle: document.getElementById('goalsHeroTitle'),
  goalsHeroText: document.getElementById('goalsHeroText'),
  goalsHeroChips: document.getElementById('goalsHeroChips'),
  goalOrbitRing: document.getElementById('goalOrbitRing'),
  goalsReadinessScore: document.getElementById('goalsReadinessScore'),
  goalsReadinessLabel: document.getElementById('goalsReadinessLabel'),
  goalsSpotlightTitle: document.getElementById('goalsSpotlightTitle'),
  goalsSpotlightWindow: document.getElementById('goalsSpotlightWindow'),
  goalsSpotlightValue: document.getElementById('goalsSpotlightValue'),
  goalsSpotlightCopy: document.getElementById('goalsSpotlightCopy'),
  goalCardGrid: document.getElementById('goalCardGrid'),
  goalRecommendations: document.getElementById('goalRecommendations'),
  goalBalanceStack: document.getElementById('goalBalanceStack'),
  goalTimeline: document.getElementById('goalTimeline')
};

const currentPage = document.body.dataset.page || 'dashboard';

const latestDate = new Date(Math.max(...runs.map((run) => new Date(run.date).getTime())));

function startOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function formatDistance(value) {
  return `${value.toFixed(1)} km`;
}

function formatDuration(minutes) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hrs ? `${hrs}h ${String(mins).padStart(2, '0')}m` : `${mins}m`;
}

function formatPace(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')} /km`;
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function formatShortDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}

function toTitleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getRangeDays() {
  return state.range === 'week' ? 7 : 30;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getPeriodBounds(days) {
  const end = startOfDay(latestDate);
  const start = addDays(end, -(days - 1));
  const previousStart = addDays(start, -days);
  const previousEnd = addDays(start, -1);
  return { start, end, previousStart, previousEnd };
}

function filterRuns(list, start, end, type) {
  return list.filter((run) => {
    const date = startOfDay(new Date(run.date));
    const inRange = date >= start && date <= end;
    const typeMatch = type === 'all' ? true : run.type === type;
    return inRange && typeMatch;
  });
}

function summarize(list) {
  const totalDistance = list.reduce((sum, run) => sum + run.distance, 0);
  const totalTime = list.reduce((sum, run) => sum + run.durationMin, 0);
  const avgHeartRate = list.length
    ? Math.round(list.reduce((sum, run) => sum + run.heartRate, 0) / list.length)
    : 0;
  const weightedPace = totalDistance
    ? Math.round((totalTime * 60) / totalDistance)
    : 0;

  return { totalDistance, totalTime, avgHeartRate, weightedPace };
}

function getWeeklyBuckets(type) {
  const weekStarts = [21, 14, 7, 0].map((offset) => addDays(startOfDay(latestDate), -offset));

  return weekStarts
    .map((endDate, index) => {
      const startDate = addDays(endDate, -6);
      const label = index === weekStarts.length - 1 ? 'This week' : `W-${weekStarts.length - index - 1}`;
      const runsInWeek = filterRuns(runs, startDate, endDate, type);
      return {
        label,
        total: runsInWeek.reduce((sum, run) => sum + run.distance, 0)
      };
    })
    .reverse();
}

function getHeartRateZones(list) {
  const zones = [
    { label: 'Z1', min: 0, max: 139, color: '#4dd6ff' },
    { label: 'Z2', min: 140, max: 149, color: '#3dd598' },
    { label: 'Z3', min: 150, max: 159, color: '#ffb85c' },
    { label: 'Z4', min: 160, max: 169, color: '#ff7597' },
    { label: 'Z5', min: 170, max: 220, color: '#a386ff' }
  ];

  return zones.map((zone) => {
    const minutes = list
      .filter((run) => run.heartRate >= zone.min && run.heartRate <= zone.max)
      .reduce((sum, run) => sum + run.durationMin, 0);

    return { ...zone, minutes };
  });
}

function getActivityTypeCounts(list) {
  return Object.entries(activityTypeConfig)
    .map(([type, config]) => ({
      type,
      label: config.label,
      color: config.color,
      count: list.filter((run) => run.type === type).length
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);
}

function getWindowRuns(days, type = 'all') {
  const end = startOfDay(latestDate);
  const start = addDays(end, -(days - 1));
  return filterRuns(runs, start, end, type);
}

function getRunTypeCounts(list) {
  return list.reduce((acc, run) => {
    acc[run.type] = (acc[run.type] || 0) + 1;
    return acc;
  }, {});
}

function getLongestRunDistance(list) {
  return list.length ? Math.max(...list.map((run) => run.distance)) : 0;
}

function formatRunCount(value) {
  return `${value} run${value === 1 ? '' : 's'}`;
}

function getGoalStatus(progress) {
  if (progress >= 100) return 'Complete';
  if (progress >= 80) return 'On pace';
  if (progress >= 55) return 'Watch';
  return 'Lagging';
}

function describeRun(run) {
  const typeConfig = activityTypeConfig[run.type];
  const elevationText = run.elevation >= 120
    ? `The route stacks ${run.elevation} m of climbing for extra muscular load.`
    : `The profile stays relatively smooth with ${run.elevation} m of elevation gain.`;
  return `${typeConfig.description} ${elevationText}`;
}

function renderSummary(currentRuns, previousRuns) {
  const current = summarize(currentRuns);
  const previous = summarize(previousRuns);
  const weeklyDistance = state.range === 'week' ? current.totalDistance : summarize(filterRuns(runs, addDays(startOfDay(latestDate), -6), startOfDay(latestDate), state.type)).totalDistance;
  const progress = Math.min((weeklyDistance / weeklyGoalKm) * 100, 100);
  const longestRun = currentRuns.length ? Math.max(...currentRuns.map((run) => run.distance)) : 0;
  const bestPace = currentRuns.length ? Math.min(...currentRuns.map((run) => run.paceSec)) : 0;
  const delta = current.totalDistance - previous.totalDistance;
  const rangeLabel = state.range === 'week' ? 'Last 7 days' : 'Last 30 days';

  elements.dateRangeLabel.textContent = rangeLabel;
  elements.activityMeta.textContent = `${currentRuns.length} activities tracked`;
  elements.totalDistance.textContent = formatDistance(current.totalDistance);
  elements.distanceDelta.textContent = `${delta >= 0 ? '+' : ''}${delta.toFixed(1)} km vs prior period`;
  elements.averagePace.textContent = current.weightedPace ? formatPace(current.weightedPace) : '--';
  elements.totalTime.textContent = formatDuration(current.totalTime);
  elements.averageHeartRate.textContent = current.avgHeartRate ? `${current.avgHeartRate} bpm` : '--';
  elements.weeklyProgress.textContent = `${Math.round(progress)}%`;
  elements.progressBar.style.width = `${progress}%`;
  elements.progressLabel.textContent = `${weeklyDistance.toFixed(1)} km of ${weeklyGoalKm} km goal`;
  elements.longestRun.textContent = longestRun ? formatDistance(longestRun) : '--';
  elements.bestPace.textContent = bestPace ? formatPace(bestPace) : '--';
  elements.trendNote.textContent = delta >= 0 ? 'Volume is ahead of the prior block' : 'Volume is trailing the prior block';
}

function renderDistanceChart(type) {
  const buckets = getWeeklyBuckets(type);
  const svg = elements.distanceChart;
  const width = 640;
  const height = 260;
  const padding = { top: 24, right: 24, bottom: 38, left: 36 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxValue = Math.max(...buckets.map((bucket) => bucket.total), 10);
  const stepX = chartWidth / Math.max(buckets.length - 1, 1);

  const points = buckets.map((bucket, index) => {
    const x = padding.left + stepX * index;
    const y = padding.top + chartHeight - (bucket.total / maxValue) * chartHeight;
    return { ...bucket, x, y };
  });

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="rgba(77,214,255,0.42)" />
        <stop offset="100%" stop-color="rgba(77,214,255,0.02)" />
      </linearGradient>
      <linearGradient id="lineStroke" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stop-color="#4dd6ff" />
        <stop offset="100%" stop-color="#a386ff" />
      </linearGradient>
    </defs>
    ${[0, 0.5, 1].map((marker) => {
      const y = padding.top + chartHeight - marker * chartHeight;
      const value = (maxValue * marker).toFixed(0);
      return `
        <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 6" />
        <text x="8" y="${y + 4}" fill="#93a4bd" font-size="12">${value}</text>
      `;
    }).join('')}
    <path d="${areaPath}" fill="url(#areaFill)" />
    <path d="${linePath}" fill="none" stroke="url(#lineStroke)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    ${points.map((point) => `
      <circle cx="${point.x}" cy="${point.y}" r="5" fill="#08111d" stroke="#4dd6ff" stroke-width="3" />
      <text x="${point.x}" y="${height - 14}" text-anchor="middle" fill="#93a4bd" font-size="12">${point.label}</text>
      <text x="${point.x}" y="${point.y - 14}" text-anchor="middle" fill="#ecf3ff" font-size="12">${point.total.toFixed(1)} km</text>
    `).join('')}
  `;
}

function renderZoneChart(list) {
  const zones = getHeartRateZones(list);
  const maxMinutes = Math.max(...zones.map((zone) => zone.minutes), 1);

  elements.zoneChart.innerHTML = zones
    .map((zone) => `
      <div class="zone-row">
        <span class="zone-label">${zone.label}</span>
        <div class="zone-bar-track">
          <div class="zone-bar" style="width: ${(zone.minutes / maxMinutes) * 100}%; background: ${zone.color};"></div>
        </div>
        <div class="zone-meta">
          <span>${zone.minutes}m</span>
          <span>${zone.min}-${zone.max === 220 ? 'max' : zone.max}</span>
        </div>
      </div>
    `)
    .join('');
}

function renderTable(list) {
  const sortedRuns = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
  elements.runCountLabel.textContent = `${sortedRuns.length} activities`;
  elements.emptyState.classList.toggle('hidden', sortedRuns.length > 0);

  if (!sortedRuns.length) {
    elements.runsTableBody.innerHTML = '';
    return;
  }

  elements.runsTableBody.innerHTML = sortedRuns
    .map((run) => `
      <tr>
        <td data-label="Date">${formatDate(run.date)}</td>
        <td data-label="Route">
          <div class="route-cell">
            <strong>${run.route}</strong>
            <small>${run.location}</small>
          </div>
        </td>
        <td data-label="Type"><span class="run-type-pill">${run.type}</span></td>
        <td data-label="Distance">${formatDistance(run.distance)}</td>
        <td data-label="Duration">${formatDuration(run.durationMin)}</td>
        <td data-label="Pace">${formatPace(run.paceSec)}</td>
        <td data-label="Avg HR">${run.heartRate} bpm</td>
        <td data-label="Elev Gain">${run.elevation} m</td>
      </tr>
    `)
    .join('');
}

function renderActivitiesPage() {
  const sortedRuns = [...runs].sort((a, b) => new Date(b.date) - new Date(a.date));
  const summary = summarize(sortedRuns);
  const featuredRun = [...sortedRuns].sort((a, b) => {
    const scoreA = a.distance * 0.45 + a.heartRate * 0.15 - a.paceSec * 0.05 + a.elevation * 0.12;
    const scoreB = b.distance * 0.45 + b.heartRate * 0.15 - b.paceSec * 0.05 + b.elevation * 0.12;
    return scoreB - scoreA;
  })[0];
  const fastestRun = [...sortedRuns].sort((a, b) => a.paceSec - b.paceSec)[0];
  const longestRun = [...sortedRuns].sort((a, b) => b.distance - a.distance)[0];
  const highestClimb = [...sortedRuns].sort((a, b) => b.elevation - a.elevation)[0];
  const typeCounts = getActivityTypeCounts(sortedRuns);
  const maxCount = Math.max(...typeCounts.map((item) => item.count), 1);

  elements.activitiesHeadline.textContent = 'Performance library';
  elements.activitiesSubhead.textContent = `${sortedRuns.length} sessions curated`;
  elements.activitiesHeroTitle.textContent = 'Your recent block mixes sharp speed with long aerobic support.';
  elements.activitiesHeroText.textContent = 'The archive balances threshold work, long-run durability, and lighter reset days so the whole month reads like a deliberate progression instead of isolated workouts.';
  elements.activitiesTotalDistance.textContent = formatDistance(summary.totalDistance);
  elements.activitiesTotalTime.textContent = `${formatDuration(summary.totalTime)} logged`;
  elements.featuredRoute.textContent = featuredRun.route;
  elements.featuredNarrative.textContent = `${describeRun(featuredRun)} Completed on ${formatDate(featuredRun.date)} at ${featuredRun.location}.`;
  elements.featuredDistance.textContent = formatDistance(featuredRun.distance);
  elements.featuredPace.textContent = formatPace(featuredRun.paceSec);
  elements.featuredHeartRate.textContent = `${featuredRun.heartRate} bpm`;
  elements.activitiesFeedLabel.textContent = `${sortedRuns.length} sessions`;

  elements.typeSplit.innerHTML = typeCounts
    .map((item) => `
      <div class="split-row">
        <span>${item.label}</span>
        <div class="split-bar">
          <div class="split-fill" style="width: ${(item.count / maxCount) * 100}%; background: ${item.color};"></div>
        </div>
        <span class="split-value">${item.count}</span>
      </div>
    `)
    .join('');

  elements.activityHighlights.innerHTML = `
    <div class="highlight-item">
      <strong>Fastest split</strong>
      <span>${fastestRun.route}</span>
      <span>${formatPace(fastestRun.paceSec)}</span>
    </div>
    <div class="highlight-item">
      <strong>Longest outing</strong>
      <span>${longestRun.route}</span>
      <span>${formatDistance(longestRun.distance)}</span>
    </div>
    <div class="highlight-item">
      <strong>Most climbing</strong>
      <span>${highestClimb.route}</span>
      <span>${highestClimb.elevation} m</span>
    </div>
  `;

  elements.activityFeed.innerHTML = sortedRuns
    .map((run) => {
      const typeConfig = activityTypeConfig[run.type];
      return `
        <article class="feed-row">
          <div class="feed-date">${formatShortDate(run.date)}</div>
          <div class="feed-accent" style="background: linear-gradient(180deg, ${typeConfig.color}, rgba(163, 134, 255, 0.24));"></div>
          <div class="feed-content">
            <div class="feed-meta">
              <h4>${run.route}</h4>
              <span class="feed-location">${run.location}</span>
            </div>
            <p>${describeRun(run)}</p>
            <div class="feed-badges">
              <span class="feed-badge">${toTitleCase(run.type)}</span>
              <span class="feed-badge">${formatDistance(run.distance)}</span>
              <span class="feed-badge">${formatDuration(run.durationMin)}</span>
              <span class="feed-badge">${formatPace(run.paceSec)}</span>
              <span class="feed-badge">${run.heartRate} bpm</span>
              <span class="feed-badge">${run.elevation} m gain</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderGoalsPage() {
  const weekRuns = getWindowRuns(7);
  const monthRuns = getWindowRuns(30);
  const previousWeekRuns = filterRuns(runs, addDays(startOfDay(latestDate), -13), addDays(startOfDay(latestDate), -7), 'all');
  const weekSummary = summarize(weekRuns);
  const monthSummary = summarize(monthRuns);
  const previousWeekSummary = summarize(previousWeekRuns);
  const runTypeCounts = getRunTypeCounts(weekRuns);
  const weeklyDistanceProgress = clamp((weekSummary.totalDistance / weeklyGoalKm) * 100, 0, 100);
  const monthlyDistanceProgress = clamp((monthSummary.totalDistance / monthlyGoalKm) * 100, 0, 100);
  const longRunDistance = getLongestRunDistance(monthRuns);
  const longRunProgress = clamp((longRunDistance / longRunGoalKm) * 100, 0, 100);
  const tempoCount = monthRuns.filter((run) => run.type === 'tempo').length;
  const tempoProgress = clamp((tempoCount / monthlyTempoGoal) * 100, 0, 100);
  const consistencyProgress = clamp((weekRuns.length / weeklyRunGoal) * 100, 0, 100);
  const qualityCount = monthRuns.filter((run) => run.type === 'tempo' || run.type === 'interval').length;
  const qualityRatio = monthRuns.length ? Math.round((qualityCount / monthRuns.length) * 100) : 0;
  const projectedMonthlyDistance = Math.round((weekSummary.totalDistance / 7) * 30);
  const weeklyDelta = weekSummary.totalDistance - previousWeekSummary.totalDistance;
  const readinessScore = Math.round((weeklyDistanceProgress + monthlyDistanceProgress + longRunProgress + tempoProgress + consistencyProgress) / 5);
  const onPaceGoals = [weeklyDistanceProgress, monthlyDistanceProgress, longRunProgress, tempoProgress, consistencyProgress].filter((value) => value >= 80).length;
  const strongestGoal = [
    { label: 'Weekly volume', progress: weeklyDistanceProgress },
    { label: 'Monthly volume', progress: monthlyDistanceProgress },
    { label: 'Long run durability', progress: longRunProgress },
    { label: 'Tempo frequency', progress: tempoProgress },
    { label: 'Consistency', progress: consistencyProgress }
  ].sort((a, b) => b.progress - a.progress)[0];
  const weeklyRemaining = Math.max(weeklyGoalKm - weekSummary.totalDistance, 0);
  const monthlyRemaining = Math.max(monthlyGoalKm - monthSummary.totalDistance, 0);
  const longRunRemaining = Math.max(longRunGoalKm - longRunDistance, 0);

  const goalCards = [
    {
      kicker: 'Volume',
      title: 'Weekly distance',
      value: formatDistance(weekSummary.totalDistance),
      note: `Target: ${weeklyGoalKm} km over the last 7 days.`,
      progress: weeklyDistanceProgress,
      status: getGoalStatus(weeklyDistanceProgress),
      context: weeklyDelta >= 0 ? `${weeklyDelta.toFixed(1)} km ahead of the prior week.` : `${Math.abs(weeklyDelta).toFixed(1)} km behind the prior week.`,
      accent: '#4dd6ff'
    },
    {
      kicker: 'Block',
      title: 'Monthly volume',
      value: formatDistance(monthSummary.totalDistance),
      note: `Projection is ${projectedMonthlyDistance} km if this rhythm holds.`,
      progress: monthlyDistanceProgress,
      status: getGoalStatus(monthlyDistanceProgress),
      context: `${monthlyRemaining.toFixed(1)} km still needed to close the month goal.`,
      accent: '#a386ff'
    },
    {
      kicker: 'Durability',
      title: 'Long run anchor',
      value: formatDistance(longRunDistance),
      note: `Best long run this month against a ${longRunGoalKm} km target.`,
      progress: longRunProgress,
      status: getGoalStatus(longRunProgress),
      context: longRunRemaining > 0 ? `${longRunRemaining.toFixed(1)} km left to reach the long-run marker.` : 'Long-run target already secured.',
      accent: '#3dd598'
    },
    {
      kicker: 'Quality',
      title: 'Tempo habit',
      value: `${tempoCount}/${monthlyTempoGoal}`,
      note: 'Threshold sessions keep race rhythm present without overcrowding the week.',
      progress: tempoProgress,
      status: getGoalStatus(tempoProgress),
      context: `${qualityCount} total quality sessions this month including intervals.`,
      accent: '#ff7597'
    },
    {
      kicker: 'Consistency',
      title: 'Weekly run count',
      value: formatRunCount(weekRuns.length),
      note: `Goal: ${formatRunCount(weeklyRunGoal)} in the last 7 days.`,
      progress: consistencyProgress,
      status: getGoalStatus(consistencyProgress),
      context: `${runTypeCounts.easy || 0} easy, ${runTypeCounts.tempo || 0} tempo, ${runTypeCounts.long || 0} long, ${runTypeCounts.interval || 0} interval.`,
      accent: '#ffb85c'
    }
  ];

  const recommendations = [
    {
      title: weeklyRemaining > 0 ? 'Close the mileage gap with calm volume' : 'Use the extra room to protect recovery',
      copy: weeklyRemaining > 0
        ? `You are ${weeklyRemaining.toFixed(1)} km short of the weekly target. One controlled aerobic run is the cleanest way to close that without compromising the next quality day.`
        : 'Weekly volume is already in. Make the next run easy so fatigue stays productive instead of noisy.'
    },
    {
      title: tempoProgress >= 100 ? 'Maintain quality, do not force more' : 'Schedule the next threshold touch',
      copy: tempoProgress >= 100
        ? 'Tempo frequency is already where it should be. Keep quality purposeful, but avoid adding hard sessions only to inflate the count.'
        : `You have ${tempoCount} tempo runs this month. One more threshold-focused workout keeps the quality habit moving toward ${monthlyTempoGoal}.`
    },
    {
      title: longRunRemaining > 0 ? 'Extend the long run gradually' : 'Convert long-run strength into steadier weeks',
      copy: longRunRemaining > 0
        ? `Your longest run is ${formatDistance(longRunDistance)}. Add the remaining distance progressively over the next weekend rather than making a sudden jump.`
        : 'The long-run benchmark is already secured. The next gain comes from making weekly mileage more repeatable, not from chasing an even bigger hero session.'
    }
  ];

  const balanceItems = [
    {
      title: 'Volume',
      detail: `${formatDistance(weekSummary.totalDistance)} this week`,
      progress: weeklyDistanceProgress
    },
    {
      title: 'Quality',
      detail: `${qualityRatio}% of monthly runs are quality sessions`,
      progress: qualityRatio
    },
    {
      title: 'Consistency',
      detail: `${formatRunCount(weekRuns.length)} logged in 7 days`,
      progress: consistencyProgress
    }
  ];

  const timelineItems = [
    {
      label: 'This week',
      body: weeklyRemaining > 0 ? 'Distance still needed to land the weekly target.' : 'Weekly mileage target completed.',
      value: weeklyRemaining > 0 ? `${weeklyRemaining.toFixed(1)} km` : 'Done'
    },
    {
      label: 'This month',
      body: monthlyRemaining > 0 ? 'Distance remaining to secure the monthly volume goal.' : 'Monthly volume goal completed.',
      value: monthlyRemaining > 0 ? `${monthlyRemaining.toFixed(1)} km` : 'Done'
    },
    {
      label: 'Long run',
      body: longRunRemaining > 0 ? 'Extra distance needed on your best long run to hit the durability marker.' : 'Long-run durability marker completed.',
      value: longRunRemaining > 0 ? `${longRunRemaining.toFixed(1)} km` : 'Done'
    }
  ];

  elements.goalsHeadline.textContent = strongestGoal.progress >= 100 ? `${strongestGoal.label} secured` : `${strongestGoal.label} is leading`;
  elements.goalsSubhead.textContent = `${onPaceGoals} of ${goalCards.length} goals are on pace`;
  elements.goalsHeroTitle.textContent = readinessScore >= 80
    ? 'The block is working. Now make the next gains sustainable.'
    : 'The goals are reachable, but the week needs cleaner execution.';
  elements.goalsHeroText.textContent = readinessScore >= 80
    ? 'Volume and quality are aligned well enough to keep progressing. The best move now is to protect recovery while preserving your current rhythm.'
    : 'There is enough momentum to build from, but consistency and long-run progression still need deliberate attention. Small disciplined sessions will help more than one huge effort.';
  elements.goalsHeroChips.innerHTML = `
    <span class="goal-chip"><strong>${weekSummary.totalDistance.toFixed(1)}/${weeklyGoalKm} km</strong><small>Week</small></span>
    <span class="goal-chip"><strong>${monthSummary.totalDistance.toFixed(1)}/${monthlyGoalKm} km</strong><small>Month</small></span>
    <span class="goal-chip"><strong>${qualityRatio}%</strong><small>Quality mix</small></span>
  `;
  elements.goalsReadinessScore.textContent = readinessScore;
  elements.goalsReadinessLabel.textContent = readinessScore >= 80 ? 'Strong momentum' : 'Needs tightening';
  elements.goalOrbitRing.style.strokeDashoffset = `${301.59 * (1 - readinessScore / 100)}`;
  elements.goalsSpotlightTitle.textContent = weeklyRemaining > 0 ? 'Weekly mileage checkpoint' : 'Weekly target complete';
  elements.goalsSpotlightWindow.textContent = weeklyRemaining > 0 ? 'Next 7 days' : 'Current block';
  elements.goalsSpotlightValue.textContent = weeklyRemaining > 0 ? `${weeklyRemaining.toFixed(1)} km left` : `${weekSummary.totalDistance.toFixed(1)} km done`;
  elements.goalsSpotlightCopy.textContent = weeklyRemaining > 0
    ? 'Finish the week with mostly aerobic work so the mileage lands cleanly and keeps the monthly projection healthy.'
    : 'Weekly distance is in a good place. Shift attention to freshness and the next quality choice.';

  elements.goalCardGrid.innerHTML = goalCards.map((goal) => `
    <article class="card goal-card" style="--goal-accent: ${goal.accent};">
      <div class="goal-card-head">
        <span class="goal-card-kicker">${goal.kicker}</span>
        <span class="goal-card-status">${goal.status}</span>
      </div>
      <h3>${goal.title}</h3>
      <strong>${goal.value}</strong>
      <p class="goal-card-note">${goal.note}</p>
      <div class="goal-card-progress">
        <div class="progress-track">
          <div class="progress-bar" style="width: ${goal.progress}%; background: linear-gradient(90deg, ${goal.accent}, rgba(255, 255, 255, 0.96));"></div>
        </div>
        <span>${Math.round(goal.progress)}%</span>
      </div>
      <p class="goal-card-context">${goal.context}</p>
    </article>
  `).join('');

  elements.goalRecommendations.innerHTML = recommendations.map((item, index) => `
    <article class="recommendation-row">
      <span class="recommendation-index">${index + 1}</span>
      <div>
        <strong>${item.title}</strong>
        <p>${item.copy}</p>
      </div>
    </article>
  `).join('');

  elements.goalBalanceStack.innerHTML = balanceItems.map((item) => `
    <div class="goal-balance-item">
      <div class="goal-balance-copy">
        <strong>${item.title}</strong>
        <small>${item.detail}</small>
        <div class="progress-track">
          <div class="progress-bar" style="width: ${item.progress}%;"></div>
        </div>
      </div>
      <span>${Math.round(item.progress)}%</span>
    </div>
  `).join('');

  elements.goalTimeline.innerHTML = timelineItems.map((item, index) => `
    <article class="timeline-step">
      <span class="timeline-index">${index + 1}</span>
      <div class="timeline-copy">
        <strong>${item.label}</strong>
        <p>${item.body}</p>
      </div>
      <div class="timeline-value">
        <strong>${item.value}</strong>
        <span>Remaining</span>
      </div>
    </article>
  `).join('');
}

function setButtonState(container, valueKey, value) {
  Array.from(container.querySelectorAll('button')).forEach((button) => {
    button.classList.toggle('active', button.dataset[valueKey] === value);
  });
}

function render() {
  const days = getRangeDays();
  const { start, end, previousStart, previousEnd } = getPeriodBounds(days);
  const currentRuns = filterRuns(runs, start, end, state.type);
  const previousRuns = filterRuns(runs, previousStart, previousEnd, state.type);

  renderSummary(currentRuns, previousRuns);
  renderDistanceChart(state.type);
  renderZoneChart(currentRuns);
  renderTable(currentRuns);
}

if (currentPage === 'activities') {
  renderActivitiesPage();
} else if (currentPage === 'goals') {
  renderGoalsPage();
} else {
  elements.rangeFilters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-range]');
    if (!button) return;

    state.range = button.dataset.range;
    setButtonState(elements.rangeFilters, 'range', state.range);
    render();
  });

  elements.typeFilters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-type]');
    if (!button) return;

    state.type = button.dataset.type;
    setButtonState(elements.typeFilters, 'type', state.type);
    render();
  });

  render();
}
