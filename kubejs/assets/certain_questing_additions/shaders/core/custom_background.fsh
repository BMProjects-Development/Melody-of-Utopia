#version 330

#define PARALLAX_INTENSITY 5.0

const vec3 BASE_COLOR = vec3(0.050, 0.065, 0.140);

const vec3 VOID_TEAL   = vec3(0.060, 0.200, 0.220);
const vec3 VOID_PURPLE = vec3(0.160, 0.080, 0.260);
const float VOID_VARIATION_SCALE = 0.35;
const float VOID_STRENGTH = 0.60;

const float LARGE_SCALE  = 1.0;
const float MEDIUM_SCALE = 2.3;
const float SMALL_SCALE  = 5.8;
const float NEBULA_INTENSITY = 0.50;

const float FLOW_SPEED_X = 0.0018;
const float FLOW_SPEED_Y = -0.0009;

const float STAR_DENSITY = 0.60;
const float STAR_GLOW = 0.35;
const float STAR_INTENSITY = 0.65;
const float STAR_TWINKLE_SPEED = 0.00035;

const float SHOOTING_STAR_PERIOD = 340.0;
const float SHOOTING_STAR_SPAWN_CHANCE = 0.50;
const float SHOOTING_STAR_DURATION = 20.0;
const float SHOOTING_STAR_LENGTH = 0.35;
const float SHOOTING_STAR_WIDTH = 0.0035;
const float SHOOTING_STAR_HEAD_GLOW = 0.80;

const float COMET_PERIOD = 1600.0;
const float COMET_SPAWN_CHANCE = 0.45;
const float COMET_DURATION = 130.0;
const float COMET_LENGTH = 0.55;
const float COMET_WIDTH = 0.010;
const float COMET_HEAD_GLOW = 1.20;

const float MAGIC_FLASH_PERIOD = 700.0;
const float MAGIC_FLASH_SPAWN_CHANCE = 0.55;
const float MAGIC_FLASH_DURATION = 55.0;
const float MAGIC_FLASH_MAX_RADIUS = 0.12;
const float MAGIC_FLASH_CORE_FALLOFF = 260.0;
const float MAGIC_FLASH_RING_WIDTH = 0.01;

const float VIGNETTE_STRENGTH = 0.20;
const float VIGNETTE_BREATH_SPEED = 0.0011;
const float VIGNETTE_BREATH_AMOUNT = 0.015;

const float BREATH_SPEED = 0.0007;
const float BREATH_AMOUNT = 0.015;

const float BASE_BRIGHTNESS = 0.92;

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

vec3 streakEvent(vec2 uv, float t, float aspect, float seed, float period, float spawnChance, float duration, float lenAmount, float width, float headGlow, vec3 tint)
{
    float cycleId = floor(t / period);
    float cyclePhase = fract(t / period);
    float roll = random(vec2(cycleId, seed));

    if (roll > spawnChance)
        return vec3(0.0);

    float durationFrac = duration / period;

    if (cyclePhase > durationFrac)
        return vec3(0.0);

    float progress = cyclePhase / durationFrac;

    vec2 seedVec = vec2(cycleId, seed + 4.0);

    float startX = random(seedVec) * (aspect + 0.4) - 0.2;
    float startY = random(seedVec + vec2(1.0, 0.0)) * 0.5 + 0.05;
    float angle = -0.35 - random(seedVec + vec2(2.0, 0.0)) * 0.5;

    vec2 startPos = vec2(startX, startY);
    vec2 dir = vec2(cos(angle), sin(angle));
    vec2 endPos = startPos + dir * lenAmount;

    vec2 headPos = mix(startPos, endPos, progress);

    vec2 dp = segmentDistParam(uv, startPos, headPos);

    float tailFade = pow(dp.y, 1.6);
    float core = smoothstep(width, 0.0, dp.x) * tailFade;

    float headDist = length(uv - headPos);
    float head = exp(-headDist * headDist / (width * width * 40.0)) * headGlow;

    float appearFade = smoothstep(0.0, 0.08, progress) * (1.0 - smoothstep(0.85, 1.0, progress));

    return tint * (core + head) * appearFade;
}

vec3 magicFlashEvent(vec2 uv, float t, float aspect, float seed, float period, float spawnChance, float duration, float maxRadius, float coreFalloff, float ringWidth, vec3 tintA, vec3 tintB)
{
    float cycleId = floor(t / period);
    float cyclePhase = fract(t / period);
    float roll = random(vec2(cycleId, seed));

    if (roll > spawnChance)
        return vec3(0.0);

    float durationFrac = duration / period;

    if (cyclePhase > durationFrac)
        return vec3(0.0);

    float progress = cyclePhase / durationFrac;

    vec2 seedVec = vec2(cycleId, seed + 7.0);

    vec2 flashPos = vec2(
        random(seedVec) * (aspect + 0.4) - 0.2,
        random(seedVec + vec2(1.0, 0.0)) * 0.8 + 0.1
    );

    float envelope = progress < 0.12
        ? progress / 0.12
        : exp(-(progress - 0.12) * 6.0);

    float dist = length(uv - flashPos);

    float core = exp(-dist * dist * coreFalloff) * envelope;

    float ringRadius = progress * maxRadius;
    float ring = smoothstep(ringWidth, 0.0, abs(dist - ringRadius)) * (1.0 - progress);

    vec3 color = mix(tintA, tintB, 0.5 + 0.5 * sin(t * 0.01 + seed));

    return color * (core * 1.2 + ring * 0.6);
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

    vec3 stars = vec3(0.0);

    for (float starSize = 3.0; starSize > 0.0; starSize -= 0.5)
    {
        float cellSize = starSize * 120.0;
        float ratio = starSize / cellSize;

        float c = random(vec2(starSize)) * 500.0;

        vec2 coord =
            zoomedFrag +
            vec2(c) +
            (scrollPos * starSize * 55.0 * PARALLAX_INTENSITY) / scale;

        vec2 luv = mod(coord, cellSize) / cellSize;
        vec2 cell = floor(coord / cellSize);

        float r1 = random(cell);
        float r2 = random(cell + vec2(1.0));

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

        vec3 starColor = vec3(1.0);

        if (r2 > 0.985)
            starColor = vec3(0.70, 0.90, 1.00);

        if (r2 > 0.997)
            starColor = vec3(0.80, 0.60, 1.00);

        stars += starColor * intensity * STAR_INTENSITY;
    }

    color += stars;

    color += streakEvent(uv, time, aspect, 1.0, SHOOTING_STAR_PERIOD, SHOOTING_STAR_SPAWN_CHANCE, SHOOTING_STAR_DURATION, SHOOTING_STAR_LENGTH, SHOOTING_STAR_WIDTH, SHOOTING_STAR_HEAD_GLOW, vec3(0.95, 0.97, 1.0));

    color += streakEvent(uv, time, aspect, 2.0, COMET_PERIOD, COMET_SPAWN_CHANCE, COMET_DURATION, COMET_LENGTH, COMET_WIDTH, COMET_HEAD_GLOW, vec3(0.75, 0.90, 1.0));

    color += magicFlashEvent(uv, time, aspect, 3.0, MAGIC_FLASH_PERIOD, MAGIC_FLASH_SPAWN_CHANCE, MAGIC_FLASH_DURATION, MAGIC_FLASH_MAX_RADIUS, MAGIC_FLASH_CORE_FALLOFF, MAGIC_FLASH_RING_WIDTH, vec3(0.55, 0.25, 0.85), vec3(0.25, 0.80, 0.90));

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

    fragColor = vec4(color, 1.0);
}
