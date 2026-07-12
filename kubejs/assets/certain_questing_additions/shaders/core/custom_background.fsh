#version 330

#define PARALLAX_INTENSITY 5.0

const vec3 BASE_COLOR = vec3(0.045, 0.055, 0.120);

const vec3 VOID_TEAL   = vec3(0.035, 0.110, 0.190);
const vec3 VOID_PURPLE = vec3(0.130, 0.055, 0.220);
const float VOID_VARIATION_SCALE = 0.35;
const float VOID_STRENGTH = 0.60;

const float LARGE_SCALE  = 1.0;
const float MEDIUM_SCALE = 2.3;
const float SMALL_SCALE  = 5.8;
const float NEBULA_INTENSITY = 0.42;

const float NEBULA_CLOUD_INTENSITY = 0.45;
const float NEBULA_CLOUD_SIZE_MIN = 1.8;
const float NEBULA_CLOUD_SIZE_RANGE = 1.6;
const float NEBULA_CLOUD_DETAIL_FREQ = 1.3;
const float NEBULA_CLOUD_BREATH_SPEED = 0.0009;
const float NEBULA_CLOUD_WANDER_SPEED = 0.0022;
const float NEBULA_CLOUD_WANDER_FACTOR = 0.18;
const float NEBULA_CLOUD_DUTY_MIN = 0.65;
const float NEBULA_CLOUD_DUTY_MAX = 0.85;
const float NEBULA_CLOUD_GRID_PERIOD_1 = 11000.0;
const float NEBULA_CLOUD_GRID_PERIOD_2 = 13000.0;
const float NEBULA_CLOUD_GRID_PERIOD_3 = 15400.0;
const float NEBULA_CLOUD_GRID_PERIOD_4 = 17800.0;
const float NEBULA_CLOUD_GRID_PERIOD_5 = 20200.0;

const float FLOW_SPEED_X = 0.0018;
const float FLOW_SPEED_Y = -0.0009;

const float STAR_DENSITY = 0.60;
const float STAR_GLOW = 0.35;
const float STAR_INTENSITY = 0.68;
const float STAR_TWINKLE_SPEED = 0.00035;
const vec2 STAR_DRIFT = vec2(0.05, -0.02);

const float SHOOTING_STAR_GRID_PERIOD = 260.0;
const float SHOOTING_STAR_SPAWN_CHANCE = 0.65;
const float SHOOTING_STAR_DURATION = 20.0;
const float SHOOTING_STAR_LENGTH = 0.35;
const float SHOOTING_STAR_WIDTH = 0.0035;
const float SHOOTING_STAR_HEAD_GLOW = 0.80;

const float COMET_GRID_PERIOD = 1600.0;
const float COMET_SPAWN_CHANCE = 0.45;
const float COMET_DURATION = 130.0;
const float COMET_LENGTH = 0.55;
const float COMET_WIDTH = 0.010;
const float COMET_HEAD_GLOW = 1.20;

const float MAGIC_FLASH_GRID_PERIOD = 700.0;
const float MAGIC_FLASH_SPAWN_CHANCE = 0.55;
const float MAGIC_FLASH_DURATION = 55.0;
const float MAGIC_FLASH_MAX_RADIUS = 0.12;
const float MAGIC_FLASH_CORE_FALLOFF = 260.0;
const float MAGIC_FLASH_RING_WIDTH = 0.01;

const float STAR_DEATH_GRID_PERIOD = 2000.0;
const float STAR_DEATH_SPAWN_CHANCE = 0.55;
const float STAR_DEATH_MAX_DURATION = 320.0;

const float EXOTIC_GRID_PERIOD = 2600.0;
const float EXOTIC_SPAWN_CHANCE = 0.35;
const float EXOTIC_DURATION = 110.0;

const float BINARY_MERGER_GRID_PERIOD = 9000.0;
const float BINARY_MERGER_SPAWN_CHANCE = 0.12;
const float BINARY_MERGER_DURATION = 260.0;

const float VIGNETTE_STRENGTH = 0.20;
const float VIGNETTE_BREATH_SPEED = 0.0011;
const float VIGNETTE_BREATH_AMOUNT = 0.015;

const float BREATH_SPEED = 0.0007;
const float BREATH_AMOUNT = 0.015;

const float BASE_BRIGHTNESS = 0.88;

const float DUST_DENSITY = 0.80;
const float DUST_GLOW = 0.55;
const float DUST_INTENSITY = 0.12;
const vec2 DUST_DRIFT = vec2(0.35, -0.12);

const float GRADE_CONTRAST = 0.18;
const vec3 GRADE_WARM_TINT = vec3(1.03, 1.00, 0.97);
const vec3 GRADE_COOL_TINT = vec3(0.95, 0.98, 1.04);

in vec2 texCoord0;
out vec4 fragColor;

#moj_import <certain_questing_additions:background_compat.glsl>

uint hash(uint x)
{
    x += (x << 10u);
    x ^= (x >> 6u);
    x += (x << 3u);
    x ^= (x >> 11u);
    x += (x << 15u);
    return x;
}

uint hash(uvec2 v)
{
    return hash(v.x ^ hash(v.y));
}

float floatConstruct(uint m)
{
    const uint ieeeMantissa = 0x007FFFFFu;
    const uint ieeeOne = 0x3F800000u;

    m &= ieeeMantissa;
    m |= ieeeOne;

    return uintBitsToFloat(m) - 1.0;
}

float random(vec2 v)
{
    return floatConstruct(hash(floatBitsToUint(v)));
}

vec2 random2(vec2 v)
{
    return vec2(
        floatConstruct(hash(floatBitsToUint(v))),
        floatConstruct(hash(floatBitsToUint(v * 2.0)))
    ) * 2.0 - 1.0;
}

float noise(vec2 st)
{
    vec2 i = floor(st);
    vec2 f = fract(st);

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
        mix(
            dot(random2(i), f),
            dot(random2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)),
            u.x
        ),
        mix(
            dot(random2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
            dot(random2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)),
            u.x
        ),
        u.y
    ) * 0.40 + 0.02;
}

float fbmLight(vec2 p)
{
    float value = 0.0;
    float amp = 0.55;

    for (int i = 0; i < 3; i++)
    {
        value += amp * noise(p);
        p *= 2.05;
        amp *= 0.55;
    }

    return value;
}

float fbmDetail(vec2 p)
{
    float value = 0.0;
    float amp = 0.55;

    for (int i = 0; i < 5; i++)
    {
        value += amp * noise(p);
        p *= 2.03;
        amp *= 0.55;
    }

    return value;
}

float nebula(vec2 uv)
{
    float large  = noise(uv * LARGE_SCALE);
    float medium = noise(uv * MEDIUM_SCALE) * 0.55;
    float small_ = noise(uv * SMALL_SCALE) * 0.25;

    return (large + medium + small_) / 1.80;
}

vec2 segmentDistParam(vec2 p, vec2 a, vec2 b)
{
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
    float d = length(pa - ba * h);
    return vec2(d, h);
}

vec3 nebulaCloud(vec2 uv, float t, float aspect, float seed, float gridPeriod)
{
    float gridId = floor(t / gridPeriod);
    float gridPhase = mod(t, gridPeriod);

    vec2 seedVec = vec2(gridId, seed);

    float dutyCycle = NEBULA_CLOUD_DUTY_MIN + random(seedVec + vec2(20.0, 0.0)) * (NEBULA_CLOUD_DUTY_MAX - NEBULA_CLOUD_DUTY_MIN);
    float lifeDuration = gridPeriod * dutyCycle;
    float startDelay = random(seedVec + vec2(21.0, 0.0)) * max(gridPeriod - lifeDuration, 0.0);

    if (gridPhase < startDelay || gridPhase > startDelay + lifeDuration)
        return vec3(0.0);

    float cyclePhase = (gridPhase - startDelay) / lifeDuration;

    vec2 startPos = vec2(
        random(seedVec) * (aspect + 1.0) - 0.5,
        random(seedVec + vec2(1.0, 0.0)) * 1.4 - 0.2
    );

    float driftAngle = random(seedVec + vec2(2.0, 0.0)) * 6.28318;
    vec2 driftDir = vec2(cos(driftAngle), sin(driftAngle) * 0.6);

    float baseSize = NEBULA_CLOUD_SIZE_MIN + random(seedVec + vec2(5.0, 0.0)) * NEBULA_CLOUD_SIZE_RANGE;

    float driftDistance = baseSize * (3.0 + random(seedVec + vec2(3.0, 0.0)) * 3.0);

    vec2 wander = vec2(
        sin(t * NEBULA_CLOUD_WANDER_SPEED + seed * 7.0),
        cos(t * NEBULA_CLOUD_WANDER_SPEED * 0.8 + seed * 4.0)
    ) * baseSize * NEBULA_CLOUD_WANDER_FACTOR;

    vec2 pos = startPos + driftDir * driftDistance * cyclePhase + wander;

    float colorPick = random(seedVec + vec2(4.0, 0.0));

    vec3 darkColor = vec3(0.18, 0.04, 0.12);
    vec3 midColor = vec3(0.55, 0.15, 0.35);
    vec3 brightColor = vec3(0.85, 0.35, 0.55);

    if (colorPick > 0.16 && colorPick <= 0.33)
    {
        darkColor = vec3(0.03, 0.10, 0.16);
        midColor = vec3(0.10, 0.32, 0.48);
        brightColor = vec3(0.35, 0.65, 0.80);
    }
    else if (colorPick > 0.33 && colorPick <= 0.50)
    {
        darkColor = vec3(0.16, 0.08, 0.02);
        midColor = vec3(0.50, 0.28, 0.10);
        brightColor = vec3(0.85, 0.55, 0.25);
    }
    else if (colorPick > 0.50 && colorPick <= 0.66)
    {
        darkColor = vec3(0.10, 0.02, 0.18);
        midColor = vec3(0.35, 0.12, 0.55);
        brightColor = vec3(0.60, 0.35, 0.85);
    }
    else if (colorPick > 0.66 && colorPick <= 0.83)
    {
        darkColor = vec3(0.03, 0.06, 0.18);
        midColor = vec3(0.15, 0.22, 0.55);
        brightColor = vec3(0.35, 0.45, 0.85);
    }
    else if (colorPick > 0.83)
    {
        darkColor = vec3(0.04, 0.14, 0.06);
        midColor = vec3(0.16, 0.38, 0.20);
        brightColor = vec3(0.40, 0.70, 0.40);
    }

    float breathe = 0.85 + 0.15 * sin(t * NEBULA_CLOUD_BREATH_SPEED + seed * 12.3);
    float size = baseSize * breathe;

    float rot = random(seedVec + vec2(6.0, 0.0)) * 6.28318;

    vec2 delta = uv - pos;
    vec2 rotated = vec2(
        delta.x * cos(rot) - delta.y * sin(rot),
        delta.x * sin(rot) + delta.y * cos(rot)
    );
    rotated.y *= 1.7;

    vec2 localUV = rotated / size;

    float radial = length(localUV);
    float radialMask = smoothstep(1.35, 0.1, radial);

    vec2 detailBase = rotated * NEBULA_CLOUD_DETAIL_FREQ + vec2(seed * 3.1, gridId * 6.0) + t * 0.00002;

    vec2 warp = vec2(
        fbmDetail(detailBase + vec2(4.2, 1.8)),
        fbmDetail(detailBase + vec2(9.1, 3.4))
    );

    float rawDensity = fbmDetail(detailBase + warp * 1.6);

    float densityBias = random(seedVec + vec2(10.0, 0.0)) * 0.35 - 0.10;

    float density = clamp((rawDensity + 0.22 + densityBias) / 0.44, 0.0, 1.0);

    density *= radialMask;

    vec3 shaded = mix(darkColor, midColor, smoothstep(0.15, 0.55, density));
    shaded = mix(shaded, brightColor, smoothstep(0.55, 0.85, density));

    float highlight = smoothstep(0.72, 0.95, density);

    float fadeIn = smoothstep(0.0, 0.10, cyclePhase);
    float fadeOut = 1.0 - smoothstep(0.85, 1.0, cyclePhase);
    float envelope = fadeIn * fadeOut;

    float intensityScale = 0.35 + random(seedVec + vec2(9.0, 0.0)) * 1.4;

    return (shaded * density * envelope + brightColor * highlight * envelope * 0.5) * intensityScale;
}

vec3 streakEvent(vec2 uv, float t, float aspect, float seed, float gridPeriod, float spawnChance, float duration, float lenAmount, float width, float headGlow, vec3 tint)
{
    float gridId = floor(t / gridPeriod);
    vec2 seedVec = vec2(gridId, seed);

    float roll = random(seedVec);

    if (roll > spawnChance)
        return vec3(0.0);

    float maxStart = max(gridPeriod - duration, 0.0);
    float eventStart = random(seedVec + vec2(1.0, 0.0)) * maxStart;

    float localT = t - gridId * gridPeriod;

    if (localT < eventStart || localT > eventStart + duration)
        return vec3(0.0);

    float progress = (localT - eventStart) / duration;

    vec2 seedVec2 = seedVec + vec2(2.0, 0.0);

    float startX = random(seedVec2) * (aspect + 0.4) - 0.2;
    float startY = random(seedVec2 + vec2(1.0, 0.0)) * 0.5 + 0.05;
    float angle = -0.35 - random(seedVec2 + vec2(2.0, 0.0)) * 0.5;

    vec2 startPos = vec2(startX, startY);
    vec2 dir = vec2(cos(angle), sin(angle));
    vec2 endPos = startPos + dir * lenAmount;

    vec2 headPos = mix(startPos, endPos, progress);

    vec2 dp = segmentDistParam(uv, startPos, headPos);

    float tailFade = pow(dp.y, 1.6);

    float widthNoise = fbmLight(vec2(dp.y * 16.0 + seed * 9.0, t * 0.01));
    float dynWidth = width * (0.55 + widthNoise * 0.9);

    float sparkle = 0.7 + 0.3 * fbmLight(uv * 34.0 + headPos * 12.0 + t * 0.02);
    float core = smoothstep(dynWidth, 0.0, dp.x) * tailFade * sparkle;

    vec2 headWarp = vec2(
        fbmLight(headPos * 22.0 + t * 0.02 + seed),
        fbmLight(headPos * 22.0 + t * 0.02 - seed)
    ) * width * 4.0;

    float headDist = length(uv - headPos - headWarp);
    float head = exp(-headDist * headDist / (width * width * 40.0)) * headGlow;

    float appearFade = smoothstep(0.0, 0.08, progress) * (1.0 - smoothstep(0.85, 1.0, progress));

    return tint * (core + head) * appearFade;
}

vec3 magicFlashEvent(vec2 uv, float t, float aspect, float seed, float gridPeriod, float spawnChance, float duration, float maxRadius, float coreFalloff, float ringWidth, vec3 tintA, vec3 tintB)
{
    float gridId = floor(t / gridPeriod);
    vec2 seedVec = vec2(gridId, seed);

    float roll = random(seedVec);

    if (roll > spawnChance)
        return vec3(0.0);

    float maxStart = max(gridPeriod - duration, 0.0);
    float eventStart = random(seedVec + vec2(1.0, 0.0)) * maxStart;

    float localT = t - gridId * gridPeriod;

    if (localT < eventStart || localT > eventStart + duration)
        return vec3(0.0);

    float progress = (localT - eventStart) / duration;

    vec2 seedVec2 = seedVec + vec2(2.0, 0.0);

    vec2 flashPos = vec2(
        random(seedVec2) * (aspect + 0.4) - 0.2,
        random(seedVec2 + vec2(1.0, 0.0)) * 0.8 + 0.1
    );

    float envelope = progress < 0.12
        ? progress / 0.12
        : exp(-(progress - 0.12) * 6.0);

    vec2 delta = uv - flashPos;

    vec2 warp = vec2(
        fbmLight(delta * 9.0 + seed * 3.0 + t * 0.010),
        fbmLight(delta * 9.0 + seed * 7.0 - t * 0.008)
    ) * 0.40;

    vec2 warpedDelta = delta + warp;

    float dist = length(warpedDelta);

    float core = exp(-dist * dist * coreFalloff) * envelope;

    float ringDist = length(delta + warp * 0.5);
    float ringRadius = progress * maxRadius;
    float ring = smoothstep(ringWidth, 0.0, abs(ringDist - ringRadius)) * (1.0 - progress);

    vec3 color = mix(tintA, tintB, 0.5 + 0.5 * sin(t * 0.01 + seed));

    return color * (core * 1.2 + ring * 0.6);
}

vec3 starDeathEvent(vec2 uv, float t, float aspect, float seed, float gridPeriod, float spawnChance, float maxDuration)
{
    float gridId = floor(t / gridPeriod);
    vec2 seedVec = vec2(gridId, seed);

    float roll = random(seedVec);

    if (roll > spawnChance)
        return vec3(0.0);

    float typeRoll = random(seedVec + vec2(1.0, 0.0));

    float duration;
    int starType;

    if (typeRoll < 0.30)
    {
        starType = 0;
        duration = 90.0;
    }
    else if (typeRoll < 0.65)
    {
        starType = 1;
        duration = 160.0;
    }
    else if (typeRoll < 0.85)
    {
        starType = 2;
        duration = 230.0;
    }
    else
    {
        starType = 3;
        duration = 300.0;
    }

    float maxStart = max(gridPeriod - maxDuration, 0.0);
    float eventStart = random(seedVec + vec2(2.0, 0.0)) * maxStart;

    float localT = t - gridId * gridPeriod;

    if (localT < eventStart || localT > eventStart + duration)
        return vec3(0.0);

    float progress = (localT - eventStart) / duration;

    vec2 pos = vec2(
        random(seedVec + vec2(3.0, 0.0)) * (aspect + 0.4) - 0.2,
        random(seedVec + vec2(4.0, 0.0)) * 0.8 + 0.1
    );

    float colorRoll = random(seedVec + vec2(5.0, 0.0));

    vec3 starColor = vec3(1.0, 0.97, 0.90);
    vec3 remnantColor = vec3(0.85, 0.55, 0.35);

    if (colorRoll > 0.25 && colorRoll <= 0.50)
    {
        starColor = vec3(0.60, 0.75, 1.0);
        remnantColor = vec3(0.35, 0.55, 0.85);
    }
    else if (colorRoll > 0.50 && colorRoll <= 0.75)
    {
        starColor = vec3(1.0, 0.55, 0.35);
        remnantColor = vec3(0.85, 0.35, 0.25);
    }
    else if (colorRoll > 0.75)
    {
        starColor = vec3(0.75, 0.55, 1.0);
        remnantColor = vec3(0.55, 0.30, 0.75);
    }

    float force = 0.6 + random(seedVec + vec2(6.0, 0.0)) * 1.0;
    float size = 0.03 + random(seedVec + vec2(7.0, 0.0)) * 0.05;

    vec2 delta = uv - pos;
    float cleanDist = length(delta);

    vec2 turbWarp = vec2(
        fbmLight(delta * 7.0 + seed * 4.0 + t * 0.008),
        fbmLight(delta * 7.0 + seed * 9.0 - t * 0.006)
    ) * size * 3.2;

    float dist = length(delta + turbWarp);

    float turbulence = 0.65 + 0.35 * fbmLight(delta * 12.0 + seed * 2.0 + t * 0.012);

    vec3 result = vec3(0.0);

    if (starType == 0)
    {
        float envelope = 1.0 - smoothstep(0.0, 1.0, progress);
        float flicker = 0.85 + 0.15 * sin(t * 0.4 + seed * 5.0);
        float core = exp(-dist * dist / (size * size * 6.0)) * envelope * flicker;

        result = starColor * core * force * 0.8;
    }
    else if (starType == 1)
    {
        float buildFrac = 0.25;
        float burstEnvelope;

        if (progress < buildFrac)
            burstEnvelope = progress / buildFrac;
        else
            burstEnvelope = exp(-(progress - buildFrac) * 5.0);

        float core = exp(-cleanDist * cleanDist / (size * size * 5.0)) * burstEnvelope;

        float angle = atan(delta.y, delta.x);
        float spikes = pow(abs(cos(angle * 4.0 + seed)), 10.0);
        float spikeGlow = spikes * exp(-cleanDist * 7.0) * burstEnvelope;

        float puffStart = buildFrac + 0.15;
        float puffFrac = clamp((progress - puffStart) / (1.0 - puffStart), 0.0, 1.0);
        float puffRadius = size * (3.0 + force * 4.0) * puffFrac;
        float puffDensity = smoothstep(puffRadius, puffRadius * 0.3, dist) * (1.0 - puffFrac) * 0.5;
        puffDensity *= turbulence;

        result = starColor * (core * force * 1.5 + spikeGlow * force) + remnantColor * puffDensity;
    }
    else if (starType == 2)
    {
        float buildFrac = 0.55;

        if (progress < buildFrac)
        {
            float pulseSpeed = 1.2 + progress * 6.0;
            float pulse = 0.5 + 0.5 * sin(t * pulseSpeed);
            float core = exp(-cleanDist * cleanDist / (size * size * 5.0)) * (0.4 + pulse * 0.6);

            result = starColor * core * force;
        }
        else
        {
            float burstProgress = (progress - buildFrac) / (1.0 - buildFrac);
            float burstEnvelope = burstProgress < 0.15 ? burstProgress / 0.15 : exp(-(burstProgress - 0.15) * 4.5);

            float core = exp(-cleanDist * cleanDist / (size * size * 6.0)) * burstEnvelope;

            float angle = atan(delta.y, delta.x);
            float spikes = pow(abs(cos(angle * 5.0 + seed)), 10.0);
            float spikeGlow = spikes * exp(-cleanDist * 6.0) * burstEnvelope;

            float puffRadius = size * (3.5 + force * 4.0) * burstProgress;
            float puffDensity = smoothstep(puffRadius, puffRadius * 0.3, dist) * (1.0 - burstProgress) * 0.55;
            puffDensity *= turbulence;

            result = starColor * (core * force * 1.8 + spikeGlow * force) + remnantColor * puffDensity;
        }
    }
    else
    {
        float burstEnvelope = progress < 0.10 ? progress / 0.10 : exp(-(progress - 0.10) * 2.8);

        float core = exp(-cleanDist * cleanDist / (size * size * 7.0)) * burstEnvelope;

        float angle = atan(delta.y, delta.x);
        float spikes = pow(abs(cos(angle * 6.0 + seed)), 12.0);
        float spikeGlow = spikes * exp(-cleanDist * 5.0) * burstEnvelope;

        float ring1 = progress * size * (8.0 + force * 6.0);
        float ring2 = max(progress - 0.15, 0.0) * size * (7.0 + force * 5.0);

        float ringDist = length(delta + turbWarp * 0.5);

        float shock1 = smoothstep(0.02, 0.0, abs(ringDist - ring1)) * (1.0 - progress);
        float shock2 = smoothstep(0.025, 0.0, abs(ringDist - ring2)) * (1.0 - progress) * 0.7;

        float puffRadius = size * (5.0 + force * 6.0) * progress;
        float puffDensity = smoothstep(puffRadius, puffRadius * 0.25, dist) * (1.0 - progress) * 0.65;
        puffDensity *= turbulence;

        result = starColor * (core * force * 2.2 + spikeGlow * force) + remnantColor * (shock1 + shock2) * 1.2 + remnantColor * puffDensity;
    }

    return result;
}

void exoticEvent(vec2 uv, float t, float aspect, float seed, float gridPeriod, float spawnChance, float duration, out float darkAmount, out vec3 addColor)
{
    darkAmount = 0.0;
    addColor = vec3(0.0);

    float gridId = floor(t / gridPeriod);
    vec2 seedVec = vec2(gridId, seed);

    float roll = random(seedVec);

    if (roll > spawnChance)
        return;

    float maxStart = max(gridPeriod - duration, 0.0);
    float eventStart = random(seedVec + vec2(1.0, 0.0)) * maxStart;

    float localT = t - gridId * gridPeriod;

    if (localT < eventStart || localT > eventStart + duration)
        return;

    float progress = (localT - eventStart) / duration;

    vec2 seedVec2 = seedVec + vec2(2.0, 0.0);

    vec2 pos = vec2(
        random(seedVec2) * (aspect + 0.4) - 0.2,
        random(seedVec2 + vec2(1.0, 0.0)) * 0.8 + 0.1
    );

    float typeRoll = random(seedVec2 + vec2(2.0, 0.0));

    float envelope = smoothstep(0.0, 0.15, progress) * (1.0 - smoothstep(0.8, 1.0, progress));

    vec2 delta = uv - pos;

    vec2 warp = vec2(
        fbmLight(delta * 14.0 + seed * 5.0 + t * 0.02),
        fbmLight(delta * 14.0 + seed * 8.0 - t * 0.015)
    ) * 0.018;

    float dist = length(delta + warp);

    if (typeRoll < 0.5)
    {
        float coreRadius = 0.035;
        float ringRadius = 0.06 + 0.01 * sin(t * 0.02);

        darkAmount = smoothstep(coreRadius, 0.0, dist) * envelope;

        float ring = smoothstep(0.008, 0.0, abs(dist - ringRadius)) * envelope;
        addColor = vec3(1.0, 0.75, 0.35) * ring * 1.4;
    }
    else
    {
        float pulse = 0.5 + 0.5 * sin(t * 0.9);
        float core = exp(-dist * dist * 420.0) * pulse * envelope;

        float angle = random(seedVec2 + vec2(3.0, 0.0)) * 6.28318;
        vec2 dir = vec2(cos(angle), sin(angle));

        vec2 p1 = segmentDistParam(uv, pos, pos + dir * 0.18);
        vec2 p2 = segmentDistParam(uv, pos, pos - dir * 0.18);

        float beamTurb1 = 0.6 + 0.4 * fbmLight(vec2(p1.y * 14.0 + seed * 3.0, t * 0.02));
        float beamTurb2 = 0.6 + 0.4 * fbmLight(vec2(p2.y * 14.0 + seed * 6.0, t * 0.02));

        float beam1 = smoothstep(0.004, 0.0, p1.x) * (1.0 - p1.y * 0.6) * beamTurb1;
        float beam2 = smoothstep(0.004, 0.0, p2.x) * (1.0 - p2.y * 0.6) * beamTurb2;

        float beamGlow = (beam1 + beam2) * pulse * envelope;

        addColor = vec3(0.65, 0.85, 1.0) * (core * 1.6 + beamGlow * 0.6);
    }
}

vec3 binaryMergerEvent(vec2 uv, float t, float aspect, float seed, float gridPeriod, float spawnChance, float duration)
{
    float gridId = floor(t / gridPeriod);
    vec2 seedVec = vec2(gridId, seed);

    float roll = random(seedVec);

    if (roll > spawnChance)
        return vec3(0.0);

    float maxStart = max(gridPeriod - duration, 0.0);
    float eventStart = random(seedVec + vec2(1.0, 0.0)) * maxStart;

    float localT = t - gridId * gridPeriod;

    if (localT < eventStart || localT > eventStart + duration)
        return vec3(0.0);

    float progress = (localT - eventStart) / duration;

    vec2 center = vec2(
        random(seedVec + vec2(2.0, 0.0)) * (aspect + 0.4) - 0.2,
        random(seedVec + vec2(3.0, 0.0)) * 0.8 + 0.1
    );

    float inspiralFrac = 0.75;

    vec3 colorA = vec3(0.65, 0.80, 1.0);
    vec3 colorB = vec3(1.0, 0.65, 0.45);
    vec3 remnantColor = vec3(0.85, 0.55, 0.90);

    vec3 result = vec3(0.0);

    if (progress < inspiralFrac)
    {
        float spiralProgress = progress / inspiralFrac;

        float orbitRadius = mix(0.10, 0.01, spiralProgress);
        float orbitSpeed = mix(2.0, 14.0, spiralProgress);

        float angle = t * orbitSpeed * 0.02 + seed * 10.0;

        vec2 offsetA = vec2(cos(angle), sin(angle) * 0.6) * orbitRadius;
        vec2 offsetB = -offsetA;

        vec2 posA = center + offsetA;
        vec2 posB = center + offsetB;

        float sizeA = 0.014;
        float sizeB = 0.011;

        float distA = length(uv - posA);
        float distB = length(uv - posB);

        float coreA = exp(-distA * distA / (sizeA * sizeA * 5.0));
        float coreB = exp(-distB * distB / (sizeB * sizeB * 5.0));

        result = colorA * coreA + colorB * coreB;
    }
    else
    {
        float burstProgress = (progress - inspiralFrac) / (1.0 - inspiralFrac);
        float burstEnvelope = burstProgress < 0.12 ? burstProgress / 0.12 : exp(-(burstProgress - 0.12) * 3.0);

        vec2 delta = uv - center;

        vec2 warp = vec2(
            fbmLight(delta * 9.0 + seed * 4.0 + t * 0.01),
            fbmLight(delta * 9.0 + seed * 7.0 - t * 0.008)
        ) * 0.03;

        float dist = length(delta + warp);
        float cleanDist = length(delta);

        float core = exp(-dist * dist / (0.02 * 0.02 * 8.0)) * burstEnvelope;

        float angleUv = atan(delta.y, delta.x);
        float spikes = pow(abs(cos(angleUv * 5.0 + seed)), 10.0);
        float spikeGlow = spikes * exp(-cleanDist * 5.0) * burstEnvelope;

        float ringRadius = burstProgress * 0.22;
        float shock = smoothstep(0.025, 0.0, abs(dist - ringRadius)) * (1.0 - burstProgress);

        float turbulence = 0.6 + 0.4 * fbmLight(delta * 12.0 + seed * 2.0 + t * 0.012);

        float puffRadius = 0.16 * burstProgress;
        float puffDensity = smoothstep(puffRadius, puffRadius * 0.25, dist) * (1.0 - burstProgress) * 0.6;
        puffDensity *= turbulence;

        result = mix(colorA, colorB, 0.5) * (core * 2.5 + spikeGlow) + remnantColor * (shock * 1.3 + puffDensity);
    }

    return result;
}

void main()
{
    vec2 fragCoord = texCoord0 * size;
    vec2 center = size / 2.0;
    float scale = zoom / 16.0;

    vec2 relative = fragCoord - center;
    relative /= scale;

    vec2 zoomedFrag = relative + center;
    vec2 uv = zoomedFrag / size;

    float aspect = size.x / size.y;
    uv.x *= aspect;

    vec2 centerUV = vec2(aspect * 0.5, 0.5);

    vec2 scrollPos = vec2(0.0);

    if (scrollSize.x > 0.0)
        scrollPos.x = scrollOffset.x / scrollSize.x;

    if (scrollSize.y > 0.0)
        scrollPos.y = scrollOffset.y / scrollSize.y;

    vec2 drift = vec2(time * FLOW_SPEED_X, time * FLOW_SPEED_Y);

    vec2 nebulaUV =
        uv +
        drift +
        (scrollPos * 0.01 * PARALLAX_INTENSITY) / scale;

    float voidNoise =
        noise(nebulaUV * VOID_VARIATION_SCALE + vec2(13.7, -6.2));

    voidNoise = smoothstep(0.25, 0.75, voidNoise);

    vec3 voidColor = mix(VOID_TEAL, VOID_PURPLE, voidNoise);

    vec3 color = mix(BASE_COLOR, voidColor, VOID_STRENGTH);

    float n = nebula(nebulaUV);

    float nebulaMask = smoothstep(0.15, 0.85, n);

    color += voidColor * nebulaMask * NEBULA_INTENSITY;

    color += nebulaCloud(uv, time, aspect, 21.0, NEBULA_CLOUD_GRID_PERIOD_1) * NEBULA_CLOUD_INTENSITY;
    color += nebulaCloud(uv, time, aspect, 22.0, NEBULA_CLOUD_GRID_PERIOD_2) * NEBULA_CLOUD_INTENSITY;
    color += nebulaCloud(uv, time, aspect, 23.0, NEBULA_CLOUD_GRID_PERIOD_3) * NEBULA_CLOUD_INTENSITY;
    color += nebulaCloud(uv, time, aspect, 24.0, NEBULA_CLOUD_GRID_PERIOD_4) * NEBULA_CLOUD_INTENSITY;
    color += nebulaCloud(uv, time, aspect, 25.0, NEBULA_CLOUD_GRID_PERIOD_5) * NEBULA_CLOUD_INTENSITY;

    vec3 stars = vec3(0.0);

    for (float starSize = 3.0; starSize > 0.0; starSize -= 0.5)
    {
        float cellSize = starSize * 120.0;
        float ratio = starSize / cellSize;

        float c = random(vec2(starSize)) * 500.0;

        vec2 starDrift = STAR_DRIFT * time * (starSize / 3.0);

        vec2 coord =
            zoomedFrag +
            vec2(c) +
            starDrift +
            (scrollPos * starSize * 55.0 * PARALLAX_INTENSITY) / scale;

        vec2 luv = mod(coord, cellSize) / cellSize;
        vec2 cell = floor(coord / cellSize);

        float r1 = random(cell);
        float r2 = random(cell + vec2(1.0));
        float r3 = random(cell + vec2(2.0));

        if (r1 < STAR_DENSITY)
            continue;

        vec2 p =
            luv -
            clamp(vec2(r1, r2), ratio, 1.0 - ratio);

        p /= ratio * 0.7;

        float l = dot(p, p);

        float twinkle =
            0.7 + 0.3 * sin(time * STAR_TWINKLE_SPEED + r1 * 620.0);

        float intensity =
            (exp(-l) + STAR_GLOW / (1.0 + l)) * twinkle;

        vec3 starColor = vec3(0.92, 0.94, 1.0);

        if (r3 > 0.85 && r3 <= 0.90)
            starColor = vec3(0.55, 0.70, 1.00);
        else if (r3 > 0.90 && r3 <= 0.97)
            starColor = vec3(1.00, 0.45, 0.40);
        else if (r3 > 0.97 && r3 <= 0.985)
            starColor = vec3(1.00, 0.80, 0.45);
        else if (r3 > 0.985)
            starColor = vec3(0.80, 0.55, 1.00);

        stars += starColor * intensity * STAR_INTENSITY;
    }

    color += stars;

    vec3 dust = vec3(0.0);

    for (float dustSize = 6.0; dustSize > 4.0; dustSize -= 1.0)
    {
        float cellSize = dustSize * 220.0;
        float ratio = dustSize / cellSize;

        float c = random(vec2(dustSize + 50.0)) * 500.0;

        vec2 dustDrift = DUST_DRIFT * time * (dustSize / 6.0);

        vec2 coord =
            zoomedFrag +
            vec2(c) +
            dustDrift +
            (scrollPos * dustSize * 80.0 * PARALLAX_INTENSITY) / scale;

        vec2 luv = mod(coord, cellSize) / cellSize;
        vec2 cell = floor(coord / cellSize);

        float r1 = random(cell);
        float r2 = random(cell + vec2(1.0));

        if (r1 < DUST_DENSITY)
            continue;

        vec2 p =
            luv -
            clamp(vec2(r1, r2), ratio, 1.0 - ratio);

        p /= ratio * 0.7;

        float l = dot(p, p);

        float intensity = exp(-l * 0.6) * DUST_GLOW;

        vec3 dustColor = mix(vec3(0.85, 0.88, 0.95), vec3(0.55, 0.60, 0.75), random(cell + vec2(2.0)));

        dust += dustColor * intensity * DUST_INTENSITY;
    }

    color += dust;

    color += streakEvent(uv, time, aspect, 1.0, SHOOTING_STAR_GRID_PERIOD, SHOOTING_STAR_SPAWN_CHANCE, SHOOTING_STAR_DURATION, SHOOTING_STAR_LENGTH, SHOOTING_STAR_WIDTH, SHOOTING_STAR_HEAD_GLOW, vec3(0.95, 0.97, 1.0));

    color += streakEvent(uv, time, aspect, 2.0, COMET_GRID_PERIOD, COMET_SPAWN_CHANCE, COMET_DURATION, COMET_LENGTH, COMET_WIDTH, COMET_HEAD_GLOW, vec3(0.75, 0.90, 1.0));

    color += magicFlashEvent(uv, time, aspect, 3.0, MAGIC_FLASH_GRID_PERIOD, MAGIC_FLASH_SPAWN_CHANCE, MAGIC_FLASH_DURATION, MAGIC_FLASH_MAX_RADIUS, MAGIC_FLASH_CORE_FALLOFF, MAGIC_FLASH_RING_WIDTH, vec3(0.55, 0.25, 0.85), vec3(0.25, 0.80, 0.90));

    color += starDeathEvent(uv, time, aspect, 5.0, STAR_DEATH_GRID_PERIOD, STAR_DEATH_SPAWN_CHANCE, STAR_DEATH_MAX_DURATION);

    float exoticDark;
    vec3 exoticColor;
    exoticEvent(uv, time, aspect, 6.0, EXOTIC_GRID_PERIOD, EXOTIC_SPAWN_CHANCE, EXOTIC_DURATION, exoticDark, exoticColor);

    color *= (1.0 - exoticDark);
    color += exoticColor;

    color += binaryMergerEvent(uv, time, aspect, 7.0, BINARY_MERGER_GRID_PERIOD, BINARY_MERGER_SPAWN_CHANCE, BINARY_MERGER_DURATION);

    vec2 vignetteUV = texCoord0 - 0.5;

    float vignette = 1.0 - dot(vignetteUV, vignetteUV) * 1.4;

    vignette = clamp(vignette, 0.0, 1.0);

    float vignetteBreath =
        VIGNETTE_STRENGTH +
        sin(time * VIGNETTE_BREATH_SPEED) * VIGNETTE_BREATH_AMOUNT;

    color *= mix(1.0 - vignetteBreath, 1.0, vignette);

    float breath =
        1.0 + sin(time * BREATH_SPEED) * BREATH_AMOUNT;

    color *= BASE_BRIGHTNESS * breath;

    vec3 clampedColor = clamp(color, 0.0, 1.0);
    vec3 sCurve = clampedColor * clampedColor * (3.0 - 2.0 * clampedColor);
    color = mix(color, sCurve, GRADE_CONTRAST);

    color *= mix(GRADE_COOL_TINT, GRADE_WARM_TINT, vignette);

    fragColor = vec4(color, 1.0);
}
