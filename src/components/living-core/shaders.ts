// Shared deformation keeps the trail, dust and branch tips registered.
export const vertex = `
  uniform float clockTime;
  uniform float pixelScale;
  uniform float signal;
  uniform float chapter;
  uniform float motion;
  uniform float glow;
  uniform float intro;
  uniform vec2 hover;
  uniform vec2 focus;
  uniform vec2 arch;
  uniform float archStrength;
  uniform vec3 source[16];
  uniform vec3 terraces[16];
  uniform vec3 shoots[16];
  uniform vec3 crown[16];
  attribute vec4 route;
  attribute vec3 light;
  varying vec3 tint;
  varying float intensity;
  float weight(float index) { return max(0., 1. - abs(chapter - index)); }
  // Architect places (mirror of architectCenter in forms.ts): knots are
  // gathered around one centre per career stage, separated by negative
  // space; paths between places become faint bridges.
  float clusterOf(float knot) {
    float count = max(arch.y, 1.);
    return min(count - 1., floor(knot * count / 16.));
  }
  vec3 clusterCenter(float cluster) {
    float count = max(arch.y, 1.);
    if (count <= 1.) return vec3(0.);
    float t = cluster / (count - 1.);
    return vec3(mix(-1.85, 1.85, t), mix(-.8, .8, t), -.35 * sin(t * 3.14159));
  }
  vec3 clusterPos(float knot, vec3 local) {
    float count = max(arch.y, 1.);
    float spread = count <= 1. ? .5 : min(.4, 1.5 / count);
    return clusterCenter(clusterOf(knot)) + local * spread;
  }
  void main() {
    vec3 p = position;
    // Opening assembly: particles start scattered in the dark and connect
    // into the Living Core as intro runs 0 to 1 (vision Ch.00).
    if (intro < 1.) {
      float seed = fract(sin(dot(position.xy, vec2(12.9898,78.233))) * 43758.5453);
      vec3 scatter = normalize(position + vec3(seed - .5, fract(seed * 7.) - .5, fract(seed * 13.) - .5));
      float local = clamp(intro * 1.35 - seed * .35, 0., 1.);
      float form = local * local * (3. - 2. * local);
      p = mix(position + scatter * (1.6 + seed * 1.8), position, form);
    }
    float order = weight(2.);
    float quiet = weight(3.);
    float reconnect = weight(4.);
    float grow = weight(5.);
    float mature = weight(6.);
    float warmth = light.x;
    float visibility = 1.;
    float archBridge = 1.;
    float archEmphasis = 1.;
    float phase = route.z / 255.;
    float u = route.w == 0. ? 0. : phase;
    float arc = sin(3.14159*u);
    float wave = sin(route.w * 3.81);
    if (chapter > 1. && route.w < 255.) {
      int a = int(route.x);
      int b = int(route.y);
      vec3 offset = position - mix(source[a],source[b],u);
      if(order > 0.) {
        // Gather into separated places, one per career stage. Bridges
        // between places fade mid-span; the selected place (arch.x,
        // smoothed in the renderer) carries the emphasis.
        vec3 gathered = mix(clusterPos(route.x, terraces[a]), clusterPos(route.y, terraces[b]), u);
        float bridge = step(.5, abs(clusterOf(route.x) - clusterOf(route.y)));
        archBridge = mix(1., .05 + .45 * pow(abs(u - .5) * 2., 2.), bridge);
        float nearPick = max(
          exp(-pow(clusterOf(route.x) - arch.x, 2.) * 1.4),
          exp(-pow(clusterOf(route.y) - arch.x, 2.) * 1.4));
        archEmphasis = mix(.22, arch.y <= 1. ? 1.35 : 2.2, nearPick);
        p += order*(gathered + offset * (route.w==0.? .2 : .05) - position);
        warmth *= 1.-order*.8;
      }
      if(quiet > 0.) {
        // Keep the outer clusters visible and loosen the space between them.
        vec3 drift = normalize(position + vec3(.01,.04,.01));
        float loose = smoothstep(-.62,.69,wave);
        p += quiet * (drift*.18 + vec3(.18*wave*arc*loose, -.19*position.x, .12*drift.y));
        float ends = smoothstep(.18,.43,abs(u-.5));
        float remaining = mix(.53,.075,loose);
        visibility *= mix(1.,mix(remaining,.77,ends),quiet);
        warmth *= 1.-quiet;
      }
      if(reconnect > 0.) {
        p += reconnect*vec3(.13*sin(3.*position.y), .19*sin(position.x*3.4), .21*position.x);
        float bridge = smoothstep(.25,.96,reconnect+.11*position.x-.19*wave);
        warmth = mix(warmth,1.,bridge * smoothstep(-.15,.86,wave) * .9);
      }
      if(grow > 0.) {
        vec3 start = shoots[a], end = shoots[b];
        vec3 fork = mix(start,end,u);
        float span = smoothstep(.45,1.,abs(start.y-end.y));
        fork.x -= span*arc*(fork.x+.49);
        fork.y += arc*.11*wave;
        p += grow*(fork+offset*(route.w==0.? .69 : .33)-position);
        warmth = mix(warmth,smoothstep(.24,.64,fork.y),grow);
      }
      if(mature > 0.) {
        vec3 wing = mix(crown[a],crown[b],u);
        wing.xy += arc * vec2(.19*wave,.32*cos(route.w*2.23));
        wing.z += arc*.35*wave;
        p += mature*(wing + .78*offset-position);
        warmth = mix(warmth,smoothstep(-.4,.42,wing.x-.68*wing.y+.44*wave),mature);
      }
    }
    float t = clockTime * .55;
    float breath = sin(t * 1.6 - length(p) * 3.);
    float ripple = 1.-.84*order-.75*quiet;
    p *= 1. + .023 * breath*ripple;
    p.xy += .036 * ripple * vec2(sin(p.y*4. + p.z*3. + t), cos(p.x*3. - t + p.z));
    p.z += .05 * ripple * sin(p.x*4. + t);
    vec4 eye = modelViewMatrix * vec4(p,1.);
    float lens = clamp(4. / -eye.z, .5, 2.35);
    gl_Position = projectionMatrix * eye;
    gl_PointSize = max(1., light.y * pixelScale * lens * (1.-.22*order-.12*grow));
    float pulse = pow(.5 + .5*cos(phase*6.283 - 2.2*clockTime), 12.);
    float depth = smoothstep(-.8,.68,p.z);
    vec3 blue = mix(vec3(.07,.31,.66),vec3(.32,.78,1.),depth);
    blue = mix(blue,vec3(.38,.46,1.), grow * (1.-smoothstep(-.64,-.13,p.y)));
    vec3 amber = vec3(1.,.53,.14);
    tint = mix(blue,amber,warmth);
    intensity = visibility * light.z * (.51 + .51*depth) * (1. + motion*(.13*breath + pulse*(.48 + signal*.85)));
    intensity *= 1.-.29*order-.12*grow;
    intensity *= 1.-quiet*(route.w == 255. ? .69 : .15);
    // Bring out localized dust without adding geometry or enlarging hot nodes.
    intensity *= 1.+(order+grow+mature)*.85*step(1.,light.y)*(1.-smoothstep(4.,8.,light.y));
    intensity *= 1.-.27*smoothstep(15.,90.,light.y)*signal;
    intensity *= 1. - .5*smoothstep(1.,2.1,length(p));
    intensity *= 1. - signal * .46 * (1. - depth);
    // Depth cues for a travelling camera: fade what the lens passes through
    // so near particles sweep past instead of blowing out, and let distant
    // structure fall into darkness like fog.
    intensity *= smoothstep(.12,.85,-eye.z);
    intensity *= exp(-max(0.,-eye.z-4.2)*.10);
    // Soft-cap the brightest knots so big nodes glow instead of blowing
    // out (PROJECT.md: fine luminous connections, negative space), then
    // apply the chapter's overall visual intensity preset.
    // Hovered chapter node illuminates its connected pathways.
    if (hover.y > 0. && route.w < 255.) {
      float linked = step(abs(route.x - hover.x), .5) + step(abs(route.y - hover.x), .5);
      intensity *= 1. + hover.y * min(linked, 1.) * 1.6;
    }
    intensity = intensity / (1. + intensity * .8);
    intensity *= glow;
    // Creations: focus outgoing branches one at a time (PROJECT.md preset).
    // Families separate vertically in the shoots form; dim the others.
    if (focus.y > 0.) {
      float band = exp(-pow((p.y - focus.x) * 1.9, 2.));
      intensity *= mix(1., .28 + .72 * band, focus.y);
    }
    if (archStrength > 0.) {
      intensity *= mix(1., archBridge * archEmphasis, archStrength);
    }
  }
`

const varyings = `
  varying vec3 tint;
  varying float intensity;
`

export const particle =
  varyings +
  `
  void main() {
    vec2 xy = gl_PointCoord*2. - 1.;
    float r2 = dot(xy,xy);
    float halo = exp(-5.*r2);
    float pin = exp(-24.*r2);
    gl_FragColor = vec4((tint * (.55*halo+.7*pin) + vec3(.18*pin))*intensity,1.);
  }
`

export const filament =
  varyings +
  `
  void main() {
    gl_FragColor = vec4(tint * intensity,1.);
  }
`
