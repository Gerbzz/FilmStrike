window.STRIKE_SITE_DATA = {
  meta: {
    name: 'FilmStrike',
    repo: 'Gerbzz/FilmStrike',
    logo: 'assets/app-logo.png',
    accent: '#06B6D4',
    platformShort: 'Windows x64',
    licenseLabel: 'Donor MIT / Apache-2.0',
  },
  captures: [
    {
      id: 'filmstrike-assembly',
      title: 'Assembly workspace',
      description: 'Dual Source and Program monitors beside project media bins, multi-track video/audio lanes, and live BS.1770 / R128 loudness meters.',
      alt: 'Assembly workspace with Source and Program monitors, project media bin, three-track timeline, and LUFS loudness meters',
    },
    {
      id: 'filmstrike-color-panel',
      title: 'Color grading panel',
      description: 'Basic Correction sliders, Creative, Curves, three-way Shadows / Midtones / Highlights Color Wheels, HSL Secondary, and Vignette controls.',
      alt: 'Color grading panel showing Basic Correction sliders and Shadows, Midtones, and Highlights color wheels',
    },
    {
      id: 'filmstrike-editor-demo',
      title: 'Built-in procedural demo',
      description: 'Launch with --demo to inspect a source-generated procedural sunset sequence, media bins, and multi-track timeline without external footage.',
      alt: 'Procedural sunset demo editor showing media bins, Program monitor, and synchronized video and audio tracks',
    },
    {
      id: 'filmstrike-color-scopes',
      title: 'Video scopes & grading',
      description: 'Live Waveform and Vectorscope scopes in the Color workspace alongside Program playback and real-time audio loudness meters.',
      alt: 'Color workspace pairing live Waveform and Vectorscope scopes with Program monitor grading and multi-track timeline',
    },
    {
      id: 'filmstrike-keyframes',
      title: 'Keyframes & motion curves',
      description: 'Effect Controls with Bezier value and velocity graphs, Transform and Crop inspectors, and media-time keyframes locked across trims.',
      alt: 'Editing workspace showing Effect Controls keyframe Bezier value and velocity graphs with Transform properties',
    },
    {
      id: 'filmstrike-export',
      title: 'Export & delivery mode',
      description: 'Dedicated Export mode with Media File and YouTube/social presets, built-in H.264 / ProRes / DNxHR encoders, and Windows NVENC support.',
      alt: 'Export workspace showing Media File and YouTube presets and H.264 MP4 encoding settings',
    },
  ],
  modules: [
    {
      id: 'filmstrike-assembly',
      name: 'Assembly Workspace',
      category: 'Workspaces',
      color: '#06B6D4',
      preview: 'assets/filmstrike-assembly.png',
      plateCaption: 'Assembly layout · Source & Program monitors + timeline',
      meta: 'Workspace · Source / Program / Multi-Track Timeline',
      summary: 'Dual Source and Program monitors with project bins, multi-track video/audio lanes, and real-time BS.1770 loudness metering.',
      headline: 'Organize bins, mark In/Out ranges, and assemble multi-track timelines.',
      about: 'The Assembly workspace puts Project media thumbnails, dual Source and Program monitors, a multi-track video/audio timeline, and live BS.1770 / EBU R128 loudness metering in a single docked egui layout.',
      features: [
        { title: 'Dual monitor transport', text: 'Mark In/Out points on source media while previewing the live sequence Program output at Fit or fractional resolution.' },
        { title: 'Exact integer timeline', text: 'Track clips, markers, transitions, and linked stereo audio across video and audio lanes with zero frame-rate drift.' },
        { title: 'Live loudness meters', text: 'Read Momentary, Short-Term, Integrated LUFS, and True Peak dBTP alongside stereo peak bars.' },
      ],
      specs: {
        Layout: 'Assembly docking preset',
        Monitors: 'Source + Program',
        Metering: 'BS.1770 / R128 LUFS',
        Crate: 'filmcraft-ui-egui',
      },
    },
    {
      id: 'filmstrike-color-panel',
      name: 'Color Grading Panel',
      category: 'Workspaces',
      color: '#22D3EE',
      preview: 'assets/filmstrike-color-panel.png',
      plateCaption: 'Color Grading panel · Basic Correction & 3-way wheels',
      meta: 'Workspace · Basic Correction / Curves / Color Wheels / LUTs',
      summary: 'Basic Correction, Creative, Curves, three-way Color Wheels, HSL Secondary, Vignette, and tetrahedral 3D LUTs.',
      headline: 'Grade clips in linear color space with tactile wheels and 3D LUTs.',
      about: 'FilmStrike exposes a structured grading stack covering Basic Correction (Temperature, Tint, Saturation, Exposure, Contrast, Highlights, Shadows, Whites, Blacks), Creative, Curves, three-way Color Wheels & Match, HSL Secondary, and Vignette.',
      features: [
        { title: '1D & 3D LUT support', text: 'Load .cube and .3dl LUTs with tetrahedral interpolation validated between the CPU reference and WGSL GPU shader paths.' },
        { title: 'Three-way Color Wheels', text: 'Balance Shadows, Midtones, and Highlights independently with luminance sliders and instant section toggles.' },
        { title: 'HDR & color transforms', text: 'Backed by filmcraft-color and craft-color-transform including BT.2100 HLG-to-SDR conversion.' },
      ],
      specs: {
        Controls: 'Basic · Curves · Wheels · HSL',
        LUTs: '.cube / .3dl (1D & 3D)',
        Pipeline: 'CPU oracle + WGSL GPU',
        Crate: 'filmcraft-color',
      },
    },
    {
      id: 'filmstrike-editor-demo',
      name: 'Built-In Procedural Demo',
      category: 'Workspaces',
      color: '#38BDF8',
      preview: 'assets/filmstrike-editor-demo.png',
      plateCaption: 'Procedural --demo session · Historical pre-rename capture',
      meta: 'Workspace · Zero-Fixture Procedural Demo',
      summary: 'Launch with --demo to explore procedural scenes, media bins, and multi-track playback without external footage.',
      headline: 'Test playback, timelines, and exports out of the box with --demo.',
      about: 'Running filmstrike.exe --demo constructs synthetic video scenes and procedural audio directly from Rust code so you can verify GPU rendering, timeline editing, and H.264 export without importing local media. Note: this historical capture predates the FilmStrike display rename.',
      features: [
        { title: 'Zero external media required', text: 'Procedural generators build animated clips, audio waveforms, graphics items, and bins in memory.' },
        { title: 'Reproducible control capture', text: 'Captured through FilmStrike’s own ui.resize and ui.screenshot control-channel commands.' },
        { title: 'Safe isolated profile', text: 'Runs cleanly inside %APPDATA%\FilmStrike or any temporary --data-dir without touching other editors.' },
      ],
      specs: {
        Flag: 'filmstrike.exe --demo',
        Resolution: '1500 × 900 capture',
        Provenance: 'docs/SCREENSHOT_PROVENANCE.md',
        DataDir: '%APPDATA%\FilmStrike',
      },
    },
    {
      id: 'filmstrike-color-scopes',
      name: 'Video Scopes & Grading',
      category: 'Workspaces',
      color: '#0EA5E9',
      preview: 'assets/filmstrike-color-scopes.png',
      plateCaption: 'Color workspace · Waveform, Vectorscope & Program monitor',
      meta: 'Workspace · Waveform / Parade / Histogram / Vectorscope',
      summary: 'Pair live Waveform, RGB Parade, Histogram, and YUV/HLS Vectorscopes directly with the Program monitor.',
      headline: 'Measure exposure and chroma accuracy frame by frame.',
      about: 'The Color workspace docks real-time video scopes beside the Program monitor and grading controls, driven by the standalone filmcraft-scopes crate for fast luma, parade, histogram, and vectorscope evaluation.',
      features: [
        { title: 'Live Waveform & Vectorscope', text: 'Inspect IRE luma distribution and chroma phase targets as you adjust temperature, contrast, or curves.' },
        { title: 'Full-workspace docking', text: 'Switch effortlessly between Assembly, Editing, Color, and Export tabs without losing sequence state.' },
        { title: 'Accurate audio monitoring', text: 'Integrated LUFS and True Peak readouts remain docked beside the timeline throughout grading.' },
      ],
      specs: {
        Scopes: 'Waveform · Parade · Vectorscope',
        Histogram: 'Luma & RGB summaries',
        Crate: 'filmcraft-scopes',
        Renderer: 'CPU + wgpu parity',
      },
    },
    {
      id: 'filmstrike-keyframes',
      name: 'Keyframes & Motion Curves',
      category: 'Workspaces',
      color: '#06B6D4',
      preview: 'assets/filmstrike-keyframes.png',
      plateCaption: 'Editing workspace · Bezier value & velocity graphs',
      meta: 'Workspace · Effect Controls / Value & Velocity Curves',
      summary: 'Animate Motion, Scale, Opacity, and effects with Bezier value/velocity curves locked to media time.',
      headline: 'Shape smooth push-ins and ramps with visual value and velocity graphs.',
      about: 'Effect Controls exposes per-parameter keyframe tracks with interactive Bezier value and velocity graphs alongside the Properties inspector for Transform, Crop, and Speed adjustments.',
      features: [
        { title: 'Media-time keyframes', text: 'Keyframes are stored in clip media ticks rather than sequence time, so trims and splits never shift animation timing.' },
        { title: 'Value & velocity curves', text: 'Fine-tune easing handles directly inside Effect Controls for Scale, Position, Rotation, and Opacity.' },
        { title: 'Keyframable Bezier masks', text: 'Every EffectInstance supports keyframable Bezier masks with feather, opacity, expansion, and invert modes.' },
      ],
      specs: {
        Curves: 'Linear & Bezier easing',
        Graphs: 'Value + Velocity views',
        Properties: 'Transform · Crop · Opacity',
        Model: 'filmcraft-project',
      },
    },
    {
      id: 'filmstrike-export',
      name: 'Export & Delivery Mode',
      category: 'Workspaces',
      color: '#22D3EE',
      preview: 'assets/filmstrike-export.png',
      plateCaption: 'Export mode · Media File & YouTube delivery presets',
      meta: 'Workspace · Built-In Software & Hardware Encoders',
      summary: 'Deliver MP4, MOV, MXF, image sequences, or audio mixes with built-in Rust encoders and Windows NVENC.',
      headline: 'Render finished sequences locally with zero external codec packs.',
      about: 'Export mode provides destination presets for Media File, YouTube, Vimeo, TikTok, Instagram, and FTP alongside direct format controls for H.264, HEVC (NVENC), ProRes, DNxHR, APV, Motion JPEG, WAV, AAC, and MP3.',
      features: [
        { title: 'Built-in H.264 & ProRes', text: 'Clean-room pure-Rust H.264 (8-bit and High 10 10-bit), ProRes 422, DNxHR, and APV encoding with AAC or PCM audio.' },
        { title: 'Windows NVENC fast path', text: 'Opt into NVIDIA NVENC hardware encoding for H.264, HEVC Main/Main 10 HDR, and AV1 on supported Windows GPUs.' },
        { title: 'Offline-media safety', text: 'Detects missing or unreadable media before silent failures and supports queue-based background renders.' },
      ],
      specs: {
        Containers: 'MP4 · MOV · MXF · WAV · MP3',
        Encoders: 'H.264 · ProRes · DNxHR · NVENC',
        Queue: 'Background job runner',
        Crate: 'filmcraft-export',
      },
    },
    {
      id: 'crate-engine',
      name: 'filmcraft-engine',
      category: 'Rust Engine',
      color: '#06B6D4',
      useRealLogo: true,
      preview: 'assets/filmstrike-assembly.png',
      plateCaption: 'L4 Engine · Session::execute() & copy-on-write snapshots',
      meta: 'Rust Crate · Layer 4 Headless Core',
      summary: 'Headless Session command engine, Arc<Project> copy-on-write undo, media pool, and isolated %APPDATA%\FilmStrike recovery.',
      headline: 'Every edit flows through one headless, scriptable command engine.',
      about: 'filmcraft-engine sits at Layer 4 above rendering and codecs, keeping the entire editor window-independent. Every mutation runs through Session::execute(id, params) on copy-on-write Arc<Project> snapshots so undo, playback, and export never contend on locks.',
      features: [
        { title: 'Copy-on-write Arc<Project>', text: 'Undo history stores lightweight immutable snapshots while background playback and export read safely without blocking.' },
        { title: 'Isolated FilmStrike data dir', text: 'Auto-saves, crash-recovery journals, and logs write to %APPDATA%\FilmStrike rather than upstream FilmCraft directories.' },
        { title: 'Unconditional update isolation', text: 'FilmStrike calls disable_updates() and set_startup_update_check(false) so it never prompts for upstream installers.' },
      ],
      specs: {
        Layer: 'L4 (Headless Engine)',
        Safety: 'unsafe_code = "forbid"',
        Storage: '%APPDATA%\FilmStrike',
        Updates: 'Disabled at runtime',
      },
    },
    {
      id: 'crate-render-gpu',
      name: 'render & gpu (wgpu)',
      category: 'Rust Engine',
      color: '#22D3EE',
      preview: 'assets/filmstrike-color-scopes.png',
      plateCaption: 'L3 Compositor · CPU reference oracle + wgpu WGSL fast path',
      meta: 'Rust Crates · filmcraft-render + filmcraft-gpu',
      summary: 'Dual CPU reference compositor and wgpu WGSL GPU fast path verified against golden-image parity tests.',
      headline: 'CPU reference correctness paired with wgpu hardware compositing.',
      about: 'filmcraft-render evaluates multi-track sequences, effects, masks, transitions, and audio mixes on the CPU as the deterministic oracle, while filmcraft-gpu executes matching WGSL shaders on wgpu and validates parity via filmcraft-golden.',
      features: [
        { title: 'Deterministic CPU oracle', text: 'Headless renders, CLI frame exports, and CI parity checks always have an exact CPU reference path.' },
        { title: 'WGSL GPU shaders', text: 'Hardware-accelerated compositing, color transforms, and tetrahedral 3D LUT sampling via wgpu.' },
        { title: 'Golden-image parity tests', text: 'Automated regression suites compare GPU output directly against the CPU compositor across effects and transitions.' },
      ],
      specs: {
        Layer: 'L3 (Render & GPU)',
        Backend: 'wgpu (WGSL) + CPU',
        Testing: 'filmcraft-golden parity',
        Safety: '100% safe Rust',
      },
    },
    {
      id: 'crate-edit-time',
      name: 'edit & time',
      category: 'Rust Engine',
      color: '#38BDF8',
      preview: 'assets/filmstrike-keyframes.png',
      plateCaption: 'L0/L2 Edit Algebra · 254,016,000,000 integer ticks/sec',
      meta: 'Rust Crates · filmcraft-edit + filmcraft-time',
      summary: 'Pure edit algebra on exact 64-bit integer ticks (254,016,000,000/s) so 29.97 fps and audio samples never drift.',
      headline: 'Zero floating-point drift across every broadcast frame rate and sample rate.',
      about: 'All timeline math runs on filmcraft_time::Tick(i64) at 254,016,000,000 ticks per second — evenly divisible by 23.976, 24, 25, 29.97, 30, 50, 59.94, 60, and 120 fps as well as 44.1 kHz through 192 kHz audio sample rates.',
      features: [
        { title: 'Complete edit algebra', text: 'Pure functions implement insert, overwrite, razor, ripple, roll, slip, slide, rate stretch, and transcript-driven editing.' },
        { title: 'Invariant verification', text: 'Sequence::check() validates non-overlapping sorted clips and unique item IDs after every sequence operation.' },
        { title: 'Timecode formatting', text: 'Parses and formats SMPTE NDF/DF timecode, frame counters, feet+frames, and sample offsets at the command boundary.' },
      ],
      specs: {
        Timebase: '254,016,000,000 ticks/s',
        Rates: '23.976–120 fps · 8–192 kHz',
        Layer: 'L0 time · L2 edit',
        Math: 'Integer i64 (no f64 drift)',
      },
    },
    {
      id: 'crate-audio-dsp',
      name: 'filmcraft-audio-dsp',
      category: 'Rust Engine',
      color: '#0EA5E9',
      preview: 'assets/filmstrike-assembly.png',
      plateCaption: 'L1 Audio DSP · Zero-dependency loudness & 5.1 mixing',
      meta: 'Rust Crate · Layer 1 Audio Processing',
      summary: 'Zero-dependency Rust DSP for BS.1770 / EBU R128 loudness metering, BS.775 5.1 panning, mixer strips, and effects.',
      headline: 'Broadcast loudness metering and multi-channel mixing with zero C dependencies.',
      about: 'filmcraft-audio-dsp implements ITU-R BS.1770 / EBU R128 Momentary, Short-Term, Integrated, and True Peak meters alongside track mixer strips, submixes, BS.775 surround up/downmix, and audio effects in standalone safe Rust.',
      features: [
        { title: 'ITU-R BS.1770 / R128 meters', text: 'Drives live LUFS and dBTP readouts in the workspace and loudness normalization during delivery.' },
        { title: 'Full mixer architecture', text: 'Supports per-track gain, pan, insert effects, sends, automation lanes, submix buses, and master strips.' },
        { title: 'Zero external crates', text: 'Self-contained DSP algorithms compiled at opt-level 3 even in dev profiles for real-time playback.' },
      ],
      specs: {
        Layer: 'L1 (Foundation Audio)',
        Standards: 'BS.1770 · R128 · BS.775',
        Dependencies: 'Zero external crates',
        Output: 'cpal native Windows audio',
      },
    },
    {
      id: 'crate-ui-egui',
      name: 'filmcraft-ui-egui',
      category: 'Rust Engine',
      color: '#06B6D4',
      useRealLogo: true,
      preview: 'assets/filmstrike-editor-demo.png',
      plateCaption: 'L5 Desktop UI · egui 0.37 docking & FilmStrike brand layer',
      meta: 'Rust Crate · Layer 5 Frontend & Control Handlers',
      summary: 'Native egui 0.37 / eframe workspace with code-drawn icons, bundled OFL fonts, FilmStrike branding, and control handlers.',
      headline: 'Responsive native UI with bundled typography and zero webview overhead.',
      about: 'filmcraft-ui-egui builds the docked multi-panel editor directly on egui 0.37 and eframe/wgpu. Every UI icon is drawn in Rust code, typography bundles Inter, JetBrains Mono, and Noto Serif (OFL-1.1), and brand.rs + os_window.rs bind FilmStrike’s identity.',
      features: [
        { title: 'FilmStrike native identity', text: 'Window titles, code-drawn wordmark, 128×128 RGBA runtime icon, and Windows PE VERSIONINFO verified by check_branding.py.' },
        { title: 'Bundled OFL typography', text: 'Ships Inter, JetBrains Mono, and Noto Serif directly for crisp cross-machine layouts without missing system fonts.' },
        { title: 'Dockable multi-workspace UI', text: 'Switch between Assembly, Editing, Color, and Export layouts with keyboard shortcuts and panel zoom.' },
      ],
      specs: {
        Layer: 'L5 (Desktop UI)',
        Framework: 'egui 0.37 / eframe',
        Fonts: 'Inter · JetBrains Mono · Noto Serif',
        Icons: 'Code-drawn + v2 .ico/.rgba',
      },
    },
    {
      id: 'crate-platform',
      name: 'filmcraft-platform',
      category: 'Rust Engine',
      color: '#22D3EE',
      preview: 'assets/filmstrike-export.png',
      plateCaption: 'L5 Platform FFI · Windows Media Foundation & NVENC',
      meta: 'Rust Crate · Isolated OS Media Acceleration',
      summary: 'The sole FFI boundary in the workspace: Windows Media Foundation / D3D11 decode and NVIDIA NVENC H.264 / HEVC / AV1 encode.',
      headline: 'Hardware video acceleration contained inside one audited crate.',
      about: 'Every other crate in the workspace forbids unsafe Rust. filmcraft-platform isolates OS media FFI behind clean VideoDecoder and VideoEncoder traits, enabling Media Foundation / D3D11 hardware decode and NVENC hardware encode on Windows with transparent software fallback.',
      features: [
        { title: 'Windows hardware decode', text: 'Accelerates H.264, HEVC, VP8, VP9, and AV1 via Media Foundation / Direct3D 11 with automatic fallback to clean-room decoders.' },
        { title: 'NVIDIA NVENC encode', text: 'Hardware H.264, HEVC (8-bit and Main 10 HDR), and AV1 Main 8-bit/10-bit encoding on Windows 64-bit GPUs.' },
        { title: 'Strict unsafe isolation', text: 'Workspace-wide unsafe_code = "forbid" keeps all FFI auditable inside filmcraft-platform per ADR 0001.' },
      ],
      specs: {
        Layer: 'L5 (OS Media FFI)',
        WindowsDecode: 'Media Foundation / D3D11',
        WindowsEncode: 'NVENC H.264 · HEVC · AV1',
        Policy: 'ADR 0001 FFI isolation',
      },
    },
    {
      id: 'cli-automation',
      name: 'filmcraft-cli & MCP',
      category: 'Formats & CLI',
      color: '#06B6D4',
      useRealLogo: true,
      preview: 'assets/filmstrike-export.png',
      plateCaption: 'L6 CLI & Automation · JSONL scripting, control channel & MCP',
      meta: 'Binary & Crate · filmcraft-cli.exe + filmcraft-automation',
      summary: 'Headless JSONL project assembly, frame rendering, media probing, YouTube export, authenticated control, and stdio MCP.',
      headline: 'Drive the entire editor from PowerShell, JSONL scripts, or MCP agents.',
      about: 'filmcraft-cli.exe exposes every engine command from the shell — run multi-step JSONL build scripts, inspect project trees as JSON, probe media ticks, apply .fcgt templates, render PNG stills, export MP4s, or start an stdio MCP server.',
      features: [
        { title: 'JSONL batch assembly', text: 'Pipe newline-delimited {"id","params"} commands into filmcraft-cli run with automatic waiting for background export jobs.' },
        { title: 'Token-authenticated control', text: 'Steer a live FilmStrike window over localhost using --control <port> plus a 64-hex FILMCRAFT_CONTROL_TOKEN.' },
        { title: 'Built-in stdio MCP server', text: 'filmcraft-cli mcp bridges AI tools to the open window or runs headlessly against any .fcproj file.' },
      ],
      specs: {
        Binary: 'filmcraft-cli.exe',
        Subcommands: 'exec · run · inspect · export · probe · mcp',
        Control: 'Authenticated loopback JSONL',
        Crates: 'filmcraft-cli · filmcraft-automation',
      },
    },
    {
      id: 'dcn-templates',
      name: 'Graphics Templates (.fcgt)',
      category: 'Formats & CLI',
      color: '#22D3EE',
      preview: 'assets/filmstrike-keyframes.png',
      plateCaption: 'Bundled .fcgt templates · 16:9 & 9:16 YouTube Shorts',
      meta: 'Assets · Daily CS Nades Vector Templates',
      summary: 'Four validated .fcgt graphics templates (16:9 lower-third, 9:16 Shorts title, guide intro & outro) using built-in Inter.',
      headline: 'Drop-in 16:9 and 9:16 Shorts graphics templates validated in CI.',
      about: 'FilmStrike ships four production .fcgt vector graphics templates under assets/templates/daily-cs-nades/ (packaged into templates/daily-cs-nades/ in Windows releases), each locked to exactly 4.000 seconds (240 frames @ 60 fps) with zero embedded font bloat.',
      features: [
        { title: '16:9 & 9:16 safe layouts', text: 'Includes dcn-lower-third.fcgt, dcn-short-title.fcgt (clear bottom 420 px Shorts safe zone), dcn-guide-intro.fcgt, and dcn-guide-outro.fcgt.' },
        { title: 'Editable template controls', text: 'Drive Callout, Player, Team, Throw, Map, Nade Type, Badge, and CTA text fields from the UI or filmcraft-cli.' },
        { title: 'Automated CI validation', text: 'scripts/validate_dcn_templates.mjs verifies canvas dimensions, exact tick duration, layer counts, and Inter-only typography on every build.' },
      ],
      specs: {
        Templates: '4 bundled .fcgt files',
        Canvases: '1920×1080 & 1080×1920',
        Duration: '4.000 s (240f @ 60 fps)',
        Validator: 'validate_dcn_templates.mjs',
      },
    },
    {
      id: 'codecs-containers',
      name: 'Pure-Rust Codecs & Media',
      category: 'Formats & CLI',
      color: '#38BDF8',
      preview: 'assets/filmstrike-color-scopes.png',
      plateCaption: 'Clean-Room Codecs · H.264, HEVC, ProRes, DNxHR, AV1, DNG',
      meta: 'Media Stack · craft-video / craft-audio / craft-media / dng',
      summary: 'Clean-room Rust decode and encode across H.264, HEVC, ProRes, DNxHD/DNxHR, AV1, VP9, APV, CinemaDNG, MP4, MOV, MKV, and MXF.',
      headline: 'Broad native codec and container support written from public specs.',
      about: 'FilmStrike avoids external FFmpeg runtime dependencies by using clean-room pure-Rust parsers, demuxers, decoders, and encoders across professional camera, editing, and web delivery formats.',
      features: [
        { title: 'Video codecs', text: 'Software H.264 (8/10-bit decode & encode), HEVC (8/10-bit 4:2:2 decode), ProRes 422/4444, DNxHD/DNxHR, AV1, VP9, VP8, MPEG-2, APV, and CinemaDNG RAW.' },
        { title: 'Containers & stills', text: 'MP4/MOV, Matroska/WebM, MXF OP1a/OP-Atom, AVI/OpenDML, MPEG-TS, Ogg, plus OpenEXR, DPX, Radiance HDR, PSD, AVIF, WebP, PNG, TIFF, and Targa sequences.' },
        { title: 'Audio codecs', text: 'Sample-exact WAV/BWF/AIFF, AAC-LC decode & encode, AC-3 / E-AC-3, MP1/MP2/MP3, Opus, FLAC, and Vorbis.' },
      ],
      specs: {
        Video: 'H.264 · HEVC · ProRes · DNxHR · AV1 · DNG',
        Audio: 'PCM · AAC · Opus · FLAC · MP3 · AC-3',
        Containers: 'MP4 · MOV · MKV · MXF · AVI · TS',
        Runtime: 'Zero external FFmpeg binary',
      },
    },
    {
      id: 'interchange-formats',
      name: 'NLE Interchange Suite',
      category: 'Formats & CLI',
      color: '#0EA5E9',
      preview: 'assets/filmstrike-assembly.png',
      plateCaption: 'L2 Interchange · EDL, FCPXML, OTIO, AAF, OMF & .prproj',
      meta: 'Rust Crate · filmcraft-interchange',
      summary: 'Move timelines between editors with EDL, FCP7 XML, FCPXML, OpenTimelineIO, AAF, OMF 2.0, .prproj import, and .prfpset presets.',
      headline: 'Exchange cuts, markers, and presets across studio pipelines.',
      about: 'filmcraft-interchange reads and writes industry-standard edit lists and timelines without locking your edits into a proprietary binary blob, backed by atomic schema-migrated .fcproj saves.',
      features: [
        { title: 'Timeline round-tripping', text: 'Read and write CMX 3600 EDL, FCP7 XML (xmeml), FCPXML, OpenTimelineIO (OTIO), and AAF Edit Protocol, plus OMF 2.0 and ALE export.' },
        { title: 'Premiere migration helpers', text: 'Import .prproj sequences, bins, cuts, transitions, markers, Motion, and audio levels, plus XML/gzip .prfpset effect presets.' },
        { title: 'Atomic .fcproj format', text: 'Schema-versioned project files with automatic crash-recovery journals and marker CSV/text export.' },
      ],
      specs: {
        ReadWrite: 'EDL · FCP7 · FCPXML · OTIO · AAF',
        Import: '.prproj · .prfpset · .cube/.3dl',
        Export: 'OMF 2.0 · ALE · Marker CSV',
        Crate: 'filmcraft-interchange',
      },
    },
    {
      id: 'captions-speech',
      name: 'Captions & Optional Whisper',
      category: 'Formats & CLI',
      color: '#06B6D4',
      preview: 'assets/filmstrike-color-panel.png',
      plateCaption: 'L2 Captions & Speech · SRT/WebVTT/SCC/TTML + opt-in Whisper',
      meta: 'Rust Crates · filmcraft-captions + craft-asr + filmcraft-tts',
      summary: 'Frame-exact SRT, WebVTT, SCC, MCC, EBU STL, and TTML/IMSC1 captions with burn-in, plus opt-in Whisper STT and Kokoro TTS.',
      headline: 'Author, convert, and burn in frame-accurate captions.',
      about: 'FilmStrike handles broadcast and web caption standards out of the box with property-tested timing, while keeping Whisper speech-to-text and Kokoro-82M neural voices opt-in at build time for lean default Windows binaries.',
      features: [
        { title: 'Broadcast & web subtitles', text: 'Read and write SRT, WebVTT, SCC, MCC (608 + 708), EBU STL, TTML / IMSC1, and DFXP with golden-tested burn-in rendering.' },
        { title: 'Opt-in Whisper transcription', text: 'Enable pure-Rust CPU Whisper transcription with word timestamps and consent-gated model downloads via --features whisper.' },
        { title: 'Built-in narration front end', text: 'Includes formant TTS voices and optional Kokoro-82M neural narration via --features neural-voices.' },
      ],
      specs: {
        Formats: 'SRT · WebVTT · SCC · MCC · STL · TTML',
        BurnIn: 'Native text & glyph engine',
        Whisper: 'Opt-in (--features whisper)',
        Crates: 'captions · text · tts · craft-asr',
      },
    },
    {
      id: 'legacy-cstrike',
      name: 'Legacy .cstrike Importer',
      category: 'Formats & CLI',
      color: '#22D3EE',
      useRealLogo: true,
      preview: 'assets/filmstrike-editor-demo.png',
      plateCaption: 'First-Party Compatibility · apps/filmcraft/src/legacy.rs',
      meta: 'Compatibility · Conservative Capture Handoff Loader',
      summary: 'Non-destructive .cstrike importer with strict preflight validation, 1 MiB safety cap, and Mango marker preservation.',
      headline: 'Open legacy ClipStrike .cstrike handoffs without altering originals.',
      about: 'Implemented in apps/filmcraft/src/legacy.rs, FilmStrike’s legacy importer validates .cstrike JSON handoffs (up to 1 MiB) before loading them into a clean unsaved session while preserving clipstrike.asset and clipstrike.capture_sources provenance notes.',
      features: [
        { title: 'Strict preflight & 1 MiB cap', text: 'Rejects oversized or malformed payloads before mutating editor state, tested with synthetic-chronological.cstrike fixtures.' },
        { title: 'Non-destructive import', text: 'Loads directly into an unsaved FilmStrike session so original .cstrike handoff files on disk are never overwritten.' },
        { title: 'Marker & provenance fidelity', text: 'Preserves timeline markers (Mango color), initial zoom, and legacy source JSON notes for auditability.' },
      ],
      specs: {
        Source: 'apps/filmcraft/src/legacy.rs',
        SizeCap: '1 MiB strict preflight',
        Launch: 'Positional CLI / drag-drop',
        Behavior: 'Unsaved session (read-only source)',
      },
    },
  ],
};

// FilmStrike • Interactive gallery, 3D orbital canvas, and project index
(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let REDUCED_MOTION = motion.matches;
  let playRecordings = !motion.matches;
  motion.addEventListener('change', () => {
    REDUCED_MOTION = motion.matches;
    playRecordings = !motion.matches;
  });

  function hexToRgb(hex) {
    const clean = String(hex || '#FF6A1A').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return [255, 106, 26];
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  const SITE_META = window.STRIKE_SITE_DATA?.meta || {};
  const MODULES = (window.STRIKE_SITE_DATA?.modules || []).map((m, index) => ({
    ...m,
    index,
    plateNum: String(index + 1).padStart(2, '0'),
    rgb: hexToRgb(m.color || SITE_META.accent || '#FF6A1A'),
  }));
  const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));
  const captures = window.STRIKE_SITE_DATA?.captures || [];
  const stills = new Map(captures.filter((item) => item.still).map((item) => [item.id, item.still]));
  const logo = SITE_META.logo || 'assets/app-logo.png';
  const accentRgb = hexToRgb(SITE_META.accent || '#FF6A1A');

  const TINT_COLORS = {
    obsidian: [7, 8, 12],
    slate: [11, 15, 23],
    prussian: [10, 22, 29],
    bronze: [22, 17, 13],
    indigo: [11, 16, 32],
  };

  const plateImageCache = new Map();
  const realLogoImg = new Image();
  realLogoImg.decoding = 'async';
  realLogoImg.src = logo;

  function getCachedImage(src) {
    if (!src) return realLogoImg;
    if (plateImageCache.has(src)) return plateImageCache.get(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    plateImageCache.set(src, img);
    return img;
  }

  for (const mod of MODULES) {
    mod.canvasPlate = stills.get(mod.id) || mod.preview;
    mod.iconUrl = mod.useRealLogo ? logo : mod.canvasPlate;
    mod.haloRgb = mod.rgb;
    getCachedImage(mod.canvasPlate);
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawStrikePlate(ctx, img, cx, cy, w, h, isHovered, hoverT) {
    const x = cx - w * 0.5;
    const y = cy - h * 0.5;
    const r = clamp(w * 0.085, 5, 12);

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
    ctx.shadowBlur = isHovered ? 24 : 14;
    ctx.shadowOffsetY = isHovered ? 10 : 6;

    // Dark obsidian backing frame
    traceRoundedRect(ctx, x, y, w, h, r);
    ctx.fillStyle = '#0b0e15';
    ctx.fill();
    ctx.restore();

    // Clipped real Strike screenshot (cover crop anchored near top HUD bar)
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      traceRoundedRect(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(3, r - 1));
      ctx.clip();

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = w / h;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      let sx = 0;
      let sy = 0;
      if (imgRatio > boxRatio) {
        sw = img.naturalHeight * boxRatio;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / boxRatio;
        sy = 0;
      }
      ctx.drawImage(img, sx, sy, sw, sh, x + 1, y + 1, w - 2, h - 2);

      // Subtle glass top highlight sheen
      const sheen = ctx.createLinearGradient(x, y, x, y + h * 0.4);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x + 1, y + 1, w - 2, h * 0.4);
      ctx.restore();
    }

    // Crisp smoked-glass bezel border (glows Strike Orange when hovered)
    ctx.save();
    traceRoundedRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r);
    ctx.strokeStyle = hoverT > 0.04
      ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(0.35 + 0.6 * hoverT).toFixed(3)})`
      : 'rgba(244, 241, 234, 0.22)';
    ctx.lineWidth = hoverT > 0.04 ? 1.5 : 1;
    ctx.stroke();

    if (hoverT > 0.04) {
      traceRoundedRect(ctx, x - 5, y - 5, w + 10, h + 10, r + 5);
      ctx.strokeStyle = `rgba(244, 241, 234, ${(0.75 * hoverT).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();
    }
    ctx.restore();
  }

  const IDLE_SPHERE_SPEED = 0.00084;

  class StrikeSpatialEngine {
    constructor(canvas, onSelectId) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onSelectId = onSelectId;

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.bgRgb = [...TINT_COLORS.obsidian];
      this.targetBgRgb = [...TINT_COLORS.obsidian];

      this.scrollProgress = 0;
      this.heroCalm = 1;
      this.sphereWeight = 0;
      this.galleryWeight = 0;

      this.pointerX = 0;
      this.pointerY = 0;
      this.clientX = -999;
      this.clientY = -999;
      this.smoothPointerX = 0;
      this.smoothPointerY = 0;
      this.pointerOverInteractiveDom = false;

      this.rotY = 0.42;
      this.rotX = -0.16;
      this.velY = 0;
      this.velX = 0;
      this.sphereSpinSpeed = IDLE_SPHERE_SPEED;
      this.sphereTiltX = 0;
      this.sphereTiltY = 0;
      this.orbitPhase = 0;
      this.sphereCenterX = this.width * 0.65;
      this.sphereCenterY = this.height * 0.5;
      this.sphereRadius = Math.min(this.width * 0.275, this.height * 0.37);

      this.isDragging = false;
      this.dragMoved = false;
      this.dragCoast = false;
      this.lastDragX = 0;
      this.lastDragY = 0;
      this.lastFrameTime = 0;

      this.hitTargets = [];
      this.hoveredHit = null;
      this.pinnedSphereNode = null;
      this._lastTipId = '';

      this.tipEl = document.getElementById('nv-canvas-tip');
      this.tipDotEl = document.getElementById('nv-canvas-tip-dot');
      this.tipTitleEl = document.getElementById('nv-canvas-tip-title');
      this.tipSubEl = document.getElementById('nv-canvas-tip-sub');

      this._buildGalleryNodes();
      this._buildSphereNodes();
      this._resize();
      this._bindEvents();
    }

    _buildGalleryNodes() {
      // Keep the peripheral thumbnails out of the central capture.
      const slots = [
        { isLogo: true,  xNorm: -0.84, yNorm: -0.44, zBase: 0.55, size: 84 },
        { isLogo: false, xNorm:  0.86, yNorm: -0.38, zBase: 0.96, size: 158 },
        { isLogo: false, xNorm: -0.86, yNorm:  0.36, zBase: 1.42, size: 164 },
        { isLogo: true,  xNorm:  0.84, yNorm:  0.34, zBase: 1.88, size: 86 },
        { isLogo: false, xNorm: -0.80, yNorm: -0.14, zBase: 2.34, size: 162 },
        { isLogo: false, xNorm:  0.82, yNorm: -0.22, zBase: 2.82, size: 156 },
        { isLogo: false, xNorm: -0.84, yNorm:  0.44, zBase: 3.30, size: 156 },
        { isLogo: true,  xNorm:  0.85, yNorm:  0.40, zBase: 3.78, size: 84 },
        { isLogo: false, xNorm: -0.82, yNorm: -0.40, zBase: 4.26, size: 152 },
        { isLogo: false, xNorm:  0.84, yNorm:  0.08, zBase: 4.74, size: 166 },
        { isLogo: true,  xNorm: -0.84, yNorm:  0.14, zBase: 5.22, size: 82 },
        { isLogo: false, xNorm:  0.80, yNorm: -0.42, zBase: 5.70, size: 158 },
      ];
      const curated = slots.map((s, idx) => ({ ...s, id: (MODULES[idx % MODULES.length] || MODULES[0]).id }));

      this.galleryNodes = curated.map((c, i) => ({
        mod: MODULE_BY_ID.get(c.id) || MODULES[0],
        isLogo: c.isLogo,
        xNorm: c.xNorm,
        yNorm: c.yNorm,
        zBase: c.zBase,
        size: c.size,
        driftSeed: i * 1.43,
      }));

      this.ambientMotes = [];
      for (let i = 0; i < 18; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.ambientMotes.push({
          xNorm: side * (0.64 + ((i * 19) % 30) / 100),
          yNorm: -0.68 + ((i * 37) % 136) / 100,
          zBase: 0.45 + i * 0.42,
          r: 1.4 + (i % 3) * 0.7,
          warm: i % 3 === 0,
        });
      }
    }

    _buildSphereNodes() {
      this.sphereNodes = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const count = MODULES.length;

      // 18 Strike modules orbiting as real framed Strike live captures + iconic Strike Orbital Badges
      for (let i = 0; i < count; i++) {
        const mod = MODULES[i];
        const isLogo = Boolean(mod.useRealLogo);
        const y = 1 - (i / Math.max(1, count - 1)) * 1.72 - 0.14;
        const r = Math.sqrt(Math.max(0.02, 1 - y * y));
        const theta = goldenAngle * i;
        this.sphereNodes.push({
          mod,
          isLogo,
          x: Math.cos(theta) * r,
          y,
          z: Math.sin(theta) * r,
          size: isLogo ? 52 : 76,
          hoverScale: 1,
          isPrimary: true,
          isStar: false,
          pinBlend: 0,
          pinX: 0,
          pinY: 0,
          pinSize: 0,
        });
      }

        const starCount = 46;
      for (let i = 0; i < starCount; i++) {
        const mod = MODULES[i % count];
        const y = 1 - ((i + 0.5) / starCount) * 1.92;
        const r = Math.sqrt(Math.max(0.01, 1 - y * y));
        const theta = goldenAngle * (i + count) + 0.45;
        const shellR = i % 3 === 0 ? 1.12 : 0.84;
        this.sphereNodes.push({
          mod,
          isLogo: false,
          x: Math.cos(theta) * r * shellR,
          y: y * shellR,
          z: Math.sin(theta) * r * shellR,
          size: i % 4 === 0 ? 22 : 16,
          warmStar: i % 4 === 0,
          hoverScale: 1,
          isPrimary: false,
          isStar: true,
          pinBlend: 0,
          pinX: 0,
          pinY: 0,
          pinSize: 0,
        });
      }
    }

    _resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.pinnedSphereNode = null;
    }

    _isInteractiveDom(target) {
      if (!target || !(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, dialog, video, details, summary, input, header, .nv-overlay-backdrop, .nv-about-card, .nv-chapters-drawer, .nv-scrubber, .nv-archive-section'
        )
      );
    }

    _bindEvents() {
      window.addEventListener('resize', () => this._resize(), { passive: true });

      window.addEventListener('pointermove', (e) => {
        this.clientX = e.clientX;
        this.clientY = e.clientY;
        this.pointerX = (e.clientX / (this.width || 1) - 0.5) * 2;
        this.pointerY = (e.clientY / (this.height || 1) - 0.5) * 2;
        this.pointerOverInteractiveDom = this._isInteractiveDom(e.target);

        if (this.isDragging) {
          const dx = e.clientX - this.lastDragX;
          const dy = e.clientY - this.lastDragY;
          if (Math.abs(dx) + Math.abs(dy) > 3) {
            this.dragMoved = true;
            this.pinnedSphereNode = null;
          }
          this.rotY += dx * 0.0062;
          this.rotX = clamp(this.rotX + dy * 0.0046, -1.12, 1.12);
          this.velY = dx * 0.0022;
          this.velX = dy * 0.0016;
          this.lastDragX = e.clientX;
          this.lastDragY = e.clientY;
        }

        this._updateHover(e.target);
      }, { passive: true });

      const clearPointer = () => {
        this.isDragging = false;
        this.dragMoved = false;
        document.body.classList.remove('is-sphere-grabbing');
        this.clientX = -999;
        this.clientY = -999;
        this.pointerOverInteractiveDom = false;
        this.hoveredHit = null;
        this.pinnedSphereNode = null;
        document.body.classList.remove('is-canvas-hover', 'is-sphere-grab');
        this._hideTip();
      };

      document.addEventListener('mouseleave', clearPointer);
      window.addEventListener('blur', clearPointer);
      window.addEventListener('pointercancel', clearPointer);

      window.addEventListener('pointerdown', (e) => {
        if (this.sphereWeight > 0.42 && !this._isInteractiveDom(e.target) && e.button === 0) {
          this.isDragging = true;
          this.dragMoved = false;
          this.dragCoast = false;
          this.lastDragX = e.clientX;
          this.lastDragY = e.clientY;
          document.body.classList.add('is-sphere-grabbing');
        }
      });

      window.addEventListener('pointerup', () => {
        if (this.isDragging) {
          this.isDragging = false;
          this.dragCoast = this.dragMoved && (Math.abs(this.velY) + Math.abs(this.velX) > 0.00045);
          document.body.classList.remove('is-sphere-grabbing');
        }
      });

      window.addEventListener('click', (e) => {
        if (this.dragMoved) {
          this.dragMoved = false;
          return;
        }
        if (this._isInteractiveDom(e.target)) return;
        const hit = this._hitTest(e.clientX, e.clientY);
        if (hit) {
          this.onSelectId(hit.mod.id);
        }
      });
    }

    _hitTest(x, y) {
      // Check currently pinned foreground plate/badge FIRST so orbiting background plates never steal focus
      if (this.sphereWeight > 0.35 && this.pinnedSphereNode && !this.dragMoved) {
        const pinned = this.pinnedSphereNode;
        const baseSize = pinned.pinSize || pinned.size;
        const drawW = baseSize * (pinned.hoverScale || 1);
        const drawH = pinned.isLogo ? drawW : drawW * 0.625;
        const halfW = Math.max(drawW * 0.5 + 10, 30);
        const halfH = Math.max(drawH * 0.5 + 10, 24);
        if (x >= pinned.pinX - halfW && x <= pinned.pinX + halfW && y >= pinned.pinY - halfH && y <= pinned.pinY + halfH) {
          return {
            mod: pinned.mod,
            node: pinned,
            cx: pinned.pinX,
            cy: pinned.pinY,
            size: baseSize,
            isSphere: true,
            isPinned: true,
          };
        }
      }

      for (let i = this.hitTargets.length - 1; i >= 0; i--) {
        const t = this.hitTargets[i];
        if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) {
          return t;
        }
      }
      return null;
    }

    _applyHoverHit(hit) {
      if (hit && hit.isSphere && hit.node && this.sphereWeight > 0.35 && !this.isDragging) {
        if (this.pinnedSphereNode !== hit.node) {
          hit.node.pinX = hit.cx;
          hit.node.pinY = hit.cy;
          hit.node.pinSize = hit.size;
          hit.node.pinBlend = 1;
          this.pinnedSphereNode = hit.node;
        }
      } else {
        this.pinnedSphereNode = null;
      }

      this.hoveredHit = hit;

      if (hit) {
        document.body.classList.add('is-canvas-hover');
        document.body.classList.remove('is-sphere-grab');
        if (this.tipEl && this.tipTitleEl && this.tipSubEl) {
          if (this._lastTipId !== hit.mod.id) {
            this._lastTipId = hit.mod.id;
            this.tipTitleEl.textContent = hit.mod.name;
            this.tipSubEl.textContent = `${hit.mod.category} · Click to inspect`;
            if (this.tipDotEl) {
              this.tipDotEl.style.background = hit.mod.color;
              this.tipDotEl.style.color = hit.mod.color;
            }
          }
          const tx = clamp(this.clientX + 16, 12, this.width - 256);
          const ty = clamp(this.clientY - 48, 12, this.height - 68);
          this.tipEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
          this.tipEl.classList.add('is-visible');
          this.tipEl.setAttribute('aria-hidden', 'false');
        }
      } else {
        document.body.classList.remove('is-canvas-hover');
        if (this.sphereWeight > 0.45 && !this.isDragging) {
          document.body.classList.add('is-sphere-grab');
        } else {
          document.body.classList.remove('is-sphere-grab');
        }
        this._hideTip();
      }
    }

    _updateHover(domTarget) {
      if (this._isInteractiveDom(domTarget)) {
        this.hoveredHit = null;
        this.pinnedSphereNode = null;
        document.body.classList.remove('is-canvas-hover', 'is-sphere-grab');
        this._hideTip();
        return;
      }
      this._applyHoverHit(this._hitTest(this.clientX, this.clientY));
    }

    _hideTip() {
      if (!this.tipEl) return;
      this._lastTipId = '';
      this.tipEl.classList.remove('is-visible');
      this.tipEl.setAttribute('aria-hidden', 'true');
    }

    setTargetTint(rgb) {
      this.targetBgRgb = rgb;
    }

    render(now) {
      const t = now * 0.001;
      const dt = this.lastFrameTime ? clamp((now - this.lastFrameTime) * 0.001, 0.001, 0.05) : 1 / 60;
      this.lastFrameTime = now;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      const tintLerp = REDUCED_MOTION ? 1 : 0.075;
      this.bgRgb[0] = lerp(this.bgRgb[0], this.targetBgRgb[0], tintLerp);
      this.bgRgb[1] = lerp(this.bgRgb[1], this.targetBgRgb[1], tintLerp);
      this.bgRgb[2] = lerp(this.bgRgb[2], this.targetBgRgb[2], tintLerp);

      const bgCss = `rgb(${Math.round(this.bgRgb[0])}, ${Math.round(this.bgRgb[1])}, ${Math.round(this.bgRgb[2])})`;
      if (this.lastTint !== bgCss) {
        document.documentElement.style.setProperty('--nv-bg', bgCss);
        this.lastTint = bgCss;
      }
      ctx.clearRect(0, 0, w, h);

      const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.16, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(2, 3, 6, 0.42)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      const pLerp = REDUCED_MOTION ? 0 : 0.06;
      this.smoothPointerX = lerp(this.smoothPointerX, this.pointerX, pLerp);
      this.smoothPointerY = lerp(this.smoothPointerY, this.pointerY, pLerp);

      this.hitTargets = [];

      if (this.galleryWeight > 0.01) {
        this._renderSpatialGallery(ctx, w, h, t);
      }

      if (this.sphereWeight > 0.01) {
        this._renderOrbitSphere(ctx, w, h, dt);
      }

      if (this.clientX >= 0 && !this.isDragging && !this.pointerOverInteractiveDom && (this.sphereWeight > 0.35 || this.galleryWeight > 0.2)) {
        this._applyHoverHit(this._hitTest(this.clientX, this.clientY));
      } else if (!this.hitTargets.length || this.pointerOverInteractiveDom) {
        this._applyHoverHit(null);
      }
    }

    _renderSpatialGallery(ctx, w, h, t) {
      const isMobile = w < 640;
      const cameraZ = this.scrollProgress * 6.5;
      const focal = 1.46;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const parallaxX = this.smoothPointerX * (isMobile ? 0 : 28);
      const parallaxY = this.smoothPointerY * (isMobile ? 0 : 18);

      const centerKeepout = Math.max(520, w * 0.34);
      const heroFade = lerp(1, isMobile ? 0.25 : 0.64, this.heroCalm);

        ctx.save();
      for (const m of this.ambientMotes) {
        let relZ = (m.zBase - cameraZ) % 7.2;
        if (relZ < 0.18) relZ += 7.2;
        if (relZ > 6.0) continue;

        const persp = focal / (relZ + 0.55);
        const sx = cx + m.xNorm * w * (isMobile ? 0.84 : 0.62) * persp - parallaxX * (0.4 / relZ);
        const sy = cy + m.yNorm * h * 0.54 * persp - parallaxY * (0.4 / relZ);
        const radius = m.r * persp * (isMobile ? 0.7 : 1);

        const frameAperture = smoothstep(centerKeepout * 0.86, centerKeepout * 1.24, Math.abs(sx - cx));
        const depthAlpha = smoothstep(5.8, 2.0, relZ) * smoothstep(0.18, 0.72, relZ) * frameAperture;
        const alpha = depthAlpha * 0.3 * heroFade * this.galleryWeight;
        if (alpha < 0.015) continue;

        ctx.fillStyle = m.warm
          ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(alpha * 0.85).toFixed(3)})`
          : `rgba(244, 241, 234, ${(alpha * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, radius), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

        const projected = [];
      for (const node of this.galleryNodes) {
        let relZ = (node.zBase - cameraZ) % 6.6;
        if (relZ < 0.18) relZ += 6.6;
        if (relZ > 5.4) continue;

        const persp = focal / (relZ + 0.52);
        const floatY = REDUCED_MOTION ? 0 : Math.sin(t * 0.65 + node.driftSeed) * 6;
        const spreadX = isMobile ? 0.84 : lerp(0.64, 0.76, this.heroCalm);
        const sx = cx + node.xNorm * w * spreadX * persp - parallaxX * clamp(1 / relZ, 0.25, 1.5);
        const sy = cy + node.yNorm * h * 0.56 * persp + floatY - parallaxY * clamp(1 / relZ, 0.25, 1.5);
        const drawSize = node.size * persp * (isMobile ? 0.56 : 1);

        if (Math.abs(sx - cx) < 450 + drawSize * 0.55 || sy < 95) continue;
        const edge = Math.min(sx, w - sx) - drawSize * 0.55;
        if (edge < 0) continue;

        const edgeAperture = smoothstep(centerKeepout * 0.76, centerKeepout * 1.18, Math.abs(sx - cx));
        if (edgeAperture < 0.04) continue;

        const nearFade = smoothstep(0.18, 0.74, relZ);
        const farFade = smoothstep(5.2, 1.35, relZ);
        const focusFactor = nearFade * farFade * edgeAperture * smoothstep(0, 55, edge);

        projected.push({
          node,
          relZ,
          sx,
          sy,
          drawSize,
          alpha: focusFactor * heroFade * this.galleryWeight,
        });
      }

      projected.sort((a, b) => b.relZ - a.relZ);

      for (const p of projected) {
        if (p.alpha < 0.08) continue;
        const mod = p.node.mod;
        const [cr, cg, cb] = mod.haloRgb || [255, 106, 26];
        const isHovered = this.hoveredHit && this.hoveredHit.mod.id === mod.id && this.sphereWeight < 0.4;
        const drawW = isHovered ? p.drawSize * 1.09 : p.drawSize;
        const drawH = p.node.isLogo ? drawW : drawW * 0.625;
        const x = p.sx - drawW * 0.5;
        const y = p.sy - drawH * 0.5;

        ctx.save();
        const haloRadius = Math.max(drawW, drawH) * (isHovered ? 1.25 : 0.92);
        const haloAlpha = clamp((isHovered ? 0.42 : 0.2) * p.alpha, 0, 0.48);
        const grad = ctx.createRadialGradient(p.sx, p.sy, drawH * 0.16, p.sx, p.sy, haloRadius);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${haloAlpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${(haloAlpha * 0.3).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = clamp(isHovered ? 1 : p.alpha * (p.node.isLogo ? 0.96 : 0.88), 0, 1);
        if (p.node.isLogo) {
          if (realLogoImg && realLogoImg.complete && realLogoImg.naturalWidth > 0) {
            ctx.drawImage(realLogoImg, x, y, drawW, drawH);
          }
        } else {
          const img = getCachedImage(mod.canvasPlate);
          drawStrikePlate(ctx, img, p.sx, p.sy, drawW, drawH, isHovered, isHovered ? 1 : 0);
        }
        ctx.restore();

        if (p.alpha > 0.16 && p.relZ < 3.9) {
          const hitPad = Math.max(6, drawH * 0.08);
          this.hitTargets.push({
            mod,
            x: x - hitPad,
            y: y - hitPad,
            w: drawW + hitPad * 2,
            h: drawH + hitPad * 2,
          });
        }
      }
    }

    _projectSpherePoint(x, y, z, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist) {
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const persp = cameraDist / (cameraDist - z2);
      return {
        sx: centerX + x1 * radius * persp,
        sy: centerY + y2 * radius * persp,
        z: z2,
        persp,
      };
    }

    _drawOrbitalRings(ctx, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist, weight) {
      ctx.save();
      const latitudes = [
        { lat: -0.68, color: 'rgba(244, 241, 234, 0.11)' },
        { lat: 0, color: `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, 0.32)` },
        { lat: 0.68, color: 'rgba(244, 241, 234, 0.11)' },
      ];

      for (const ring of latitudes) {
        const y = Math.sin(ring.lat);
        const rr = Math.cos(ring.lat);
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const a = (s / 72) * Math.PI * 2;
          const pt = this._projectSpherePoint(Math.cos(a) * rr, y, Math.sin(a) * rr, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.globalAlpha = weight;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.lat === 0 ? 1.1 : 0.75;
        ctx.stroke();
      }

      for (let m = 0; m < 4; m++) {
        const lon = (m / 4) * Math.PI;
        const cosL = Math.cos(lon);
        const sinL = Math.sin(lon);
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const a = (s / 72) * Math.PI * 2;
          const pt = this._projectSpherePoint(Math.cos(a) * cosL, Math.sin(a), Math.cos(a) * sinL, cosY, sinY, cosX, sinX, radius, centerX, centerY, cameraDist);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.globalAlpha = weight * 0.85;
        ctx.strokeStyle = 'rgba(244, 241, 234, 0.08)';
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
      ctx.restore();
    }

    _renderOrbitSphere(ctx, w, h, dt) {
      const isMobile = w <= 760;
      const dtScale = clamp(dt * 60, 0.06, 3.0);

      const radius = isMobile ? Math.min(w * 0.36, h * 0.20) : Math.min(w * 0.23, h * 0.32);
      const centerX = isMobile ? w * 0.5 : w * 0.682;
      const centerY = isMobile ? h * 0.71 : h * 0.54;
      this.sphereRadius = radius;
      this.sphereCenterX = centerX;
      this.sphereCenterY = centerY;

      if (this.sphereWeight <= 0.35) {
        this.pinnedSphereNode = null;
      }

      if (!this.isDragging && !REDUCED_MOTION) {
        if (this.dragCoast) {
          const coastDamp = Math.pow(0.93, dtScale);
          this.velY *= coastDamp;
          this.velX *= coastDamp;
          if (Math.abs(this.velY) + Math.abs(this.velX) < 0.00025) this.dragCoast = false;
        } else {
          const damp = Math.pow(0.94, dtScale);
          this.velY *= damp;
          this.velX *= damp;
          if (Math.abs(this.velY) < 0.000006) this.velY = 0;
          if (Math.abs(this.velX) < 0.000006) this.velX = 0;
        }

        this.sphereSpinSpeed = lerp(this.sphereSpinSpeed, IDLE_SPHERE_SPEED, 1 - Math.pow(1 - 0.08, dtScale));
        this.rotY += (this.sphereSpinSpeed + this.velY) * dtScale;
        this.rotX = clamp(this.rotX + this.velX * dtScale, -1.08, 1.08);

        const tiltRate = 1 - Math.pow(1 - 0.06, dtScale);
        this.sphereTiltX = lerp(this.sphereTiltX, this.pointerX * 0.1, tiltRate);
        this.sphereTiltY = lerp(this.sphereTiltY, this.pointerY * 0.07, tiltRate);
        this.orbitPhase += dt * (this.sphereSpinSpeed / IDLE_SPHERE_SPEED);
      }

      const effRotY = this.rotY + this.sphereTiltX;
      const effRotX = this.rotX + this.sphereTiltY;
      this.canvas.dataset.sphereRotY = effRotY.toFixed(6);
      this.canvas.dataset.pinnedId = this.pinnedSphereNode ? this.pinnedSphereNode.mod.id : '';
      this.canvas.dataset.pinnedCoords = this.pinnedSphereNode
        ? `${this.pinnedSphereNode.pinX.toFixed(1)},${this.pinnedSphereNode.pinY.toFixed(1)}`
        : '';

      const cosY = Math.cos(effRotY);
      const sinY = Math.sin(effRotY);
      const cosX = Math.cos(effRotX);
      const sinX = Math.sin(effRotX);
      const cameraDist = 2.78;
      const settle = lerp(1.18, 1, smoothstep(0, 1, this.sphereWeight));

      const coreGrad = ctx.createRadialGradient(centerX, centerY, radius * 0.05, centerX, centerY, radius * 1.35);
      coreGrad.addColorStop(0, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(0.11 * this.sphereWeight).toFixed(3)})`);
      coreGrad.addColorStop(0.45, `rgba(56, 189, 248, ${(0.045 * this.sphereWeight).toFixed(3)})`);
      coreGrad.addColorStop(1, 'rgba(7, 8, 12, 0)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, w, h);

      this._drawOrbitalRings(ctx, cosY, sinY, cosX, sinX, radius * settle, centerX, centerY, cameraDist, this.sphereWeight);

      const projected = [];
      const scaleLerp = 1 - Math.pow(1 - 0.28, dtScale);
      const releaseDecay = Math.exp(-8.5 * dt);

      for (const node of this.sphereNodes) {
        const pt = this._projectSpherePoint(node.x, node.y, node.z, cosY, sinY, cosX, sinX, radius * settle, centerX, centerY, cameraDist);
        const scale = pt.persp * (0.68 + (pt.z + 1) * 0.24);
        const size = node.size * scale * (isMobile ? 0.68 : 1);
        const isHovered = Boolean(this.pinnedSphereNode === node && !this.isDragging && this.sphereWeight >= 0.35);

        if (isHovered) {
          node.pinBlend = 1;
        } else if (node.pinBlend > 0) {
          node.pinBlend = REDUCED_MOTION ? 0 : node.pinBlend * releaseDecay;
          if (node.pinBlend < 0.004) node.pinBlend = 0;
        }

        const blend = node.pinBlend;
        const drawX = blend > 0 ? lerp(pt.sx, node.pinX, blend) : pt.sx;
        const drawY = blend > 0 ? lerp(pt.sy, node.pinY, blend) : pt.sy;
        const drawBaseSize = blend > 0 ? lerp(size, node.pinSize || size, blend) : size;
        const drawZ = blend > 0 ? lerp(pt.z, 1.0, blend) : pt.z;

        const targetHoverScale = isHovered ? 1.26 : 1;
        node.hoverScale = REDUCED_MOTION ? targetHoverScale : lerp(node.hoverScale, targetHoverScale, scaleLerp);
        if (Math.abs(node.hoverScale - targetHoverScale) < 0.001) node.hoverScale = targetHoverScale;

        projected.push({
          node,
          x: drawX,
          y: drawY,
          z: drawZ,
          size: drawBaseSize,
          isHovered,
          pinBlend: blend,
        });
      }

      projected.sort((a, b) => {
        if (a.isHovered !== b.isHovered) return a.isHovered ? 1 : -1;
        if ((a.pinBlend > 0.02) !== (b.pinBlend > 0.02)) return a.pinBlend > 0.02 ? 1 : -1;
        return a.z - b.z;
      });

      for (const p of projected) {
        const depthNorm = clamp((p.z + 1) * 0.5, 0, 1);
        const mod = p.node.mod;
        const [cr, cg, cb] = mod.haloRgb || [255, 106, 26];

        if (p.node.isStar) {
          ctx.save();
          ctx.globalAlpha = (0.18 + depthNorm * 0.38) * this.sphereWeight;
          ctx.fillStyle = p.node.warmStar ? `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, 0.78)` : 'rgba(244, 241, 234, 0.72)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.1, p.size * 0.095), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        const baseAlpha = (0.32 + depthNorm * 0.68) * this.sphereWeight;
        if (baseAlpha < 0.04 && p.pinBlend <= 0.01) continue;

        const hoverT = clamp((p.node.hoverScale - 1) / 0.26, 0, 1);
        const drawW = p.size * p.node.hoverScale;
        const drawH = p.node.isLogo ? drawW : drawW * 0.625;
        const halfW = drawW * 0.5;
        const halfH = drawH * 0.5;

        ctx.save();
        const pulse = (REDUCED_MOTION || p.isHovered) ? 1 : (0.94 + Math.sin(this.orbitPhase * 1.6 + mod.index * 0.7) * 0.06);
        const haloR = Math.max(drawW, drawH) * lerp(0.88, 1.32, hoverT) * pulse;
        const haloA = clamp(lerp(0.26, 0.54, hoverT) * lerp(baseAlpha, 1, hoverT * 0.75), 0, 0.62);
        const grad = ctx.createRadialGradient(p.x, p.y, drawH * 0.12, p.x, p.y, haloR);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${haloA.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${(haloA * 0.34).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = clamp(lerp(baseAlpha, 1, hoverT), 0, 1);

        if (p.node.isLogo) {
          if (hoverT > 0.04) {
            ctx.strokeStyle = `rgba(244, 241, 234, ${(0.88 * hoverT).toFixed(3)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, halfW + 7, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (realLogoImg && realLogoImg.complete && realLogoImg.naturalWidth > 0) {
            ctx.drawImage(realLogoImg, p.x - halfW, p.y - halfH, drawW, drawH);
          }
        } else {
          const img = getCachedImage(mod.canvasPlate);
          drawStrikePlate(ctx, img, p.x, p.y, drawW, drawH, p.isHovered, hoverT);
        }
        ctx.restore();

        if (p.node.isPrimary && p.z > -0.22 && this.sphereWeight > 0.35) {
          const hitPad = Math.max(6, (30 - drawH) * 0.35);
          this.hitTargets.push({
            mod,
            node: p.node,
            cx: p.x,
            cy: p.y,
            size: p.size,
            isSphere: true,
            x: p.x - halfW - hitPad,
            y: p.y - halfH - hitPad,
            w: drawW + hitPad * 2,
            h: drawH + hitPad * 2,
          });
        }
      }
    }
  }

  function renderCatalogueIndex(onSelectId) {
    const listEl = document.getElementById('nv-catalogue-list');
    const filterBar = document.getElementById('nv-filter-bar');
    if (!listEl) return;

    if (filterBar) {
      const counts = new Map();
      for (const mod of MODULES) {
        counts.set(mod.category, (counts.get(mod.category) || 0) + 1);
      }
      const categories = ['All', ...counts.keys()];
      filterBar.innerHTML = '';
      categories.forEach((cat, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `nv-filter-pill${idx === 0 ? ' is-active' : ''}`;
        pill.setAttribute('aria-pressed', String(idx === 0));
        pill.dataset.cat = cat;
        const count = cat === 'All' ? MODULES.length : counts.get(cat);
        pill.textContent = `${cat} (${count})`;
        filterBar.appendChild(pill);
      });
    }

    const drawList = (category) => {
      const filtered = category === 'All' ? MODULES : MODULES.filter((m) => m.category === category);
      listEl.innerHTML = '';
      const frag = document.createDocumentFragment();

      filtered.forEach((mod) => {
        const li = document.createElement('li');
        li.className = 'nv-cat-row';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nv-cat-btn';
        btn.style.setProperty('--row-color', mod.color);
        btn.innerHTML = `
          <span class="nv-cat-num">${mod.plateNum}</span>
          <span class="nv-cat-thumb${mod.useRealLogo ? ' is-logo' : ''}"><img src="${mod.iconUrl}" alt="" width="62" height="40" loading="lazy"></span>
          <span class="nv-cat-name">${mod.name}</span>
          <span class="nv-cat-summary">${mod.summary}</span>
          <span class="nv-cat-discipline">${mod.category}</span>
          <span class="nv-cat-inspect">Inspect</span>
        `;
        btn.addEventListener('click', () => onSelectId(mod.id));
        li.appendChild(btn);
        frag.appendChild(li);
      });

      listEl.appendChild(frag);
    };

    drawList('All');

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const pill = e.target.closest('.nv-filter-pill');
        if (!pill) return;
        filterBar.querySelectorAll('.nv-filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        drawList(pill.dataset.cat || 'All');
      });
    }
  }

  // ==========================================================================
  // Capture inspector
  // ==========================================================================
  function initPlateModal() {
    const dialog = document.getElementById('nv-plate-modal');
    if (!dialog) return { openById: () => {} };

    const matEl = document.getElementById('nv-modal-mat');
    const spotlightEl = document.getElementById('nv-modal-spotlight');
    const imgEl = document.getElementById('nv-modal-img');
    const toggleWrap = document.getElementById('nv-modal-media-toggle');
    const plateNoteEl = document.getElementById('nv-modal-plate-note');
    const indexEl = document.getElementById('nv-modal-index');
    const titleEl = document.getElementById('nv-modal-title');
    const metaEl = document.getElementById('nv-modal-meta');
    const headlineEl = document.getElementById('nv-modal-headline');
    const aboutEl = document.getElementById('nv-modal-about');
    const featuresEl = document.getElementById('nv-modal-features');
    const specsEl = document.getElementById('nv-modal-specs');
    const counterEl = document.getElementById('nv-modal-counter');
    const closeBtn = document.getElementById('nv-modal-close');
    const prevBtn = document.getElementById('nv-modal-prev');
    const nextBtn = document.getElementById('nv-modal-next');

    let currentIdx = 0;

    const setMediaView = (mod, view) => {
      const isWide = view === 'preview' && Boolean(mod.preview);
      matEl.classList.toggle('is-wide', isWide);
      imgEl.src = isWide ? (playRecordings ? mod.preview : mod.canvasPlate) : mod.iconUrl;
      zoomBtn.disabled = !isWide;
      const capture = captures.find((item) => item.id === mod.id);
      imgEl.alt = isWide ? (capture?.alt || `${SITE_META.name || 'FilmStrike'} workspace for ${mod.name}`) : `${SITE_META.name || 'FilmStrike'} badge`;
      plateNoteEl.textContent = isWide
        ? `${SITE_META.platformShort || 'Windows 11'} · ${stills.has(mod.id) && playRecordings ? 'Animated preview' : (mod.plateCaption || mod.meta || 'Workspace capture')}`
        : `${SITE_META.name || 'FilmStrike'} Module ${mod.plateNum} · Native Rust Video Editor`;

      toggleWrap.querySelectorAll('.nv-media-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.view === (isWide ? 'preview' : 'icon'));
      });
    };

    motion.addEventListener('change', () => {
      if (dialog.open && matEl.classList.contains('is-wide')) {
        setMediaView(MODULES[currentIdx], 'preview');
      }
    });

    const render = (idx) => {
      resetZoom();
      dialog.querySelector('.nv-modal-body').scrollTop = 0;
      dialog.querySelector('.nv-modal-shell').scrollTop = 0;
      currentIdx = ((idx % MODULES.length) + MODULES.length) % MODULES.length;
      const mod = MODULES[currentIdx];

      spotlightEl.style.setProperty('--modal-color', mod.color);
      indexEl.textContent = `Module ${mod.plateNum} of ${MODULES.length} · ${mod.category}`;
      titleEl.textContent = mod.name;
      metaEl.textContent = mod.meta;
      headlineEl.textContent = mod.headline;
      aboutEl.textContent = mod.about;
      counterEl.textContent = `${mod.plateNum} / ${MODULES.length}`;

      featuresEl.innerHTML = '';
      (mod.features || []).forEach((f) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${f.title}</strong><br>${f.text}`;
        featuresEl.appendChild(li);
      });

      specsEl.innerHTML = '';
      Object.entries(mod.specs || {}).forEach(([k, v]) => {
        const wrap = document.createElement('div');
        wrap.innerHTML = `<dt>${k}</dt><dd>${v}</dd>`;
        specsEl.appendChild(wrap);
      });

      toggleWrap.hidden = !mod.useRealLogo;
      setMediaView(mod, 'preview');
    };

    let isZoomed = false;
    let zoomBtn = null;
    let fsBtn = null;

    const resetZoom = () => {
      isZoomed = false;
      matEl?.classList.remove('is-zoomed');
      if (imgEl) {
        imgEl.style.transform = '';
        imgEl.style.transformOrigin = 'center center';
      }
      if (zoomBtn) {
        zoomBtn.classList.remove('is-active');
        zoomBtn.textContent = 'Zoom 2.2×';
      }
    };

    const applyZoomOrigin = (e) => {
      if (!matEl || !imgEl) return;
      const r = matEl.getBoundingClientRect();
      const px = clamp(((e.clientX - r.left) / (r.width || 1)) * 100, 0, 100);
      const py = clamp(((e.clientY - r.top) / (r.height || 1)) * 100, 0, 100);
      imgEl.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
    };

    const toggleZoom = (ev) => {
      if (!matEl?.classList.contains('is-wide')) return;
      isZoomed = !isZoomed;
      matEl.classList.toggle('is-zoomed', isZoomed);
      if (isZoomed) {
        if (ev && typeof ev.clientX === 'number') applyZoomOrigin(ev);
        if (imgEl) imgEl.style.transform = 'scale(2.2)';
        if (zoomBtn) {
          zoomBtn.classList.add('is-active');
          zoomBtn.textContent = 'Reset Zoom';
        }
      } else {
        resetZoom();
      }
    };

    const mediaCol = matEl?.parentElement;
    if (mediaCol && !mediaCol.querySelector('.nv-modal-zoom-bar')) {
      const bar = document.createElement('div');
      bar.className = 'nv-modal-zoom-bar';
      zoomBtn = document.createElement('button');
      zoomBtn.type = 'button';
      zoomBtn.className = 'nv-modal-zoom-btn';
      zoomBtn.textContent = 'Zoom 2.2×';
      zoomBtn.addEventListener('click', () => toggleZoom());

      fsBtn = document.createElement('button');
      fsBtn.type = 'button';
      fsBtn.className = 'nv-modal-zoom-btn';
      fsBtn.textContent = 'Full Screen';
      fsBtn.addEventListener('click', () => {
        const full = dialog.classList.toggle('is-fullscreen-view');
        resetZoom();
        fsBtn.classList.toggle('is-active', full);
        fsBtn.textContent = full ? 'Exit Full Screen' : 'Full Screen';
      });

      bar.appendChild(zoomBtn);
      bar.appendChild(fsBtn);
      mediaCol.insertBefore(bar, plateNoteEl);
    }

    matEl?.addEventListener('click', (e) => {
      if (!matEl.classList.contains('is-wide')) return;
      toggleZoom(e);
    });
    matEl?.addEventListener('pointermove', (e) => {
      if (isZoomed) applyZoomOrigin(e);
    }, { passive: true });

    toggleWrap.addEventListener('click', (e) => {
      const tab = e.target.closest('.nv-media-tab');
      if (!tab) return;
      resetZoom();
      setMediaView(MODULES[currentIdx], tab.dataset.view);
    });

    const resetView = () => {
      resetZoom();
      dialog.classList.remove('is-fullscreen-view');
      if (fsBtn) {
        fsBtn.classList.remove('is-active');
        fsBtn.textContent = 'Full Screen';
      }
      document.body.classList.remove('is-modal-open');
    };

    closeBtn.addEventListener('click', () => dialog.close());
    prevBtn.addEventListener('click', () => render(currentIdx - 1));
    nextBtn.addEventListener('click', () => render(currentIdx + 1));

    dialog.addEventListener('close', resetView);
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        render(currentIdx + (e.key === 'ArrowLeft' ? -1 : 1));
      }
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (e) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = rect.top <= e.clientY && e.clientY <= rect.bottom && rect.left <= e.clientX && e.clientX <= rect.right;
        if (!inside) dialog.close();
      });
    }

    const openById = (id) => {
      const mod = MODULE_BY_ID.get(id) || MODULES[0];
      render(mod.index);
      document.body.classList.add('is-modal-open');
      if (!dialog.open) dialog.showModal();
      closeBtn.focus({ preventScroll: true });
    };

    document.querySelectorAll('[data-open-id]').forEach((el) => {
      el.addEventListener('click', () => openById(el.dataset.openId));
    });

    return { openById };
  }

  const byId = (id) => document.getElementById(id);

  function initDrawers() {
    const about = byId('nv-about-card');
    const chapters = byId('nv-chapters-drawer');
    const aboutButton = byId('nv-about-btn');
    const chapterButton = byId('nv-chapters-btn');
    const background = document.querySelectorAll('.nv-chrome, .nv-main, .nv-skip, .nv-progress-pill');
    let active;
    let opener;

    const close = () => {
      if (!active) return;
      active.panel.classList.remove('is-open');
      active.panel.inert = true;
      active.backdrop.classList.remove('is-open');
      active.button.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-drawer-open');
      active = null;
      background.forEach((el) => { el.inert = false; });
      opener.focus({ preventScroll: true });
    };

    const open = (panel, button, backdrop) => {
      if (active) close();
      else opener = button;
      active = { panel, button, backdrop };
      background.forEach((el) => { el.inert = true; });
      document.body.classList.add('is-drawer-open');
      panel.classList.add('is-open');
      panel.inert = false;
      backdrop.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      panel.querySelector('button').focus({ preventScroll: true });
    };

    const openChapters = () => open(chapters, chapterButton, byId('nv-chapters-backdrop'));
    aboutButton.addEventListener('click', () => open(about, aboutButton, byId('nv-about-backdrop')));
    chapterButton.addEventListener('click', openChapters);
    byId('nv-open-chapters-from-about').addEventListener('click', openChapters);

    document.querySelectorAll('.nv-overlay-backdrop, .nv-about-card a, #nv-about-close, #nv-chapters-close')
      .forEach((el) => el.addEventListener('click', close));
    document.querySelectorAll('[data-jump], #nv-open-index-btn').forEach((button) => {
      button.addEventListener('click', () => {
        close();
        location.hash = button.dataset.jump || '#ch-download';
      });
    });
    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = active.panel.querySelectorAll('a, button');
      const end = items[items.length - 1];
      if (document.activeElement === (e.shiftKey ? items[0] : end)) {
        e.preventDefault();
        (e.shiftKey ? end : items[0]).focus();
      }
    });
  }

  function initGallery() {
    const section = byId('ch-timeline');
    const sticky = section.querySelector('.nv-timeline-sticky');
    const track = byId('nv-scrubber-track');
    const stops = [...document.querySelectorAll('.nv-scrub-stop')];
    const title = byId('nv-focal-title-link');
    const image = byId('nv-focal-img');
    const toggle = byId('nv-motion-toggle');
    const prev = byId('nv-scrub-prev');
    const next = byId('nv-scrub-next');
    const last = captures.length - 1;
    let current = -1;

    function show(index) {
      const item = captures[index];
      const mod = MODULE_BY_ID.get(item.id);
      current = index;
      prev.disabled = index === 0;
      next.disabled = index === last;
      const pct = (last > 0 ? (100 * index / last) : 0) + '%';
      byId('nv-scrubber-fill').style.width = pct;
      byId('nv-scrubber-thumb').style.left = pct;
      track.setAttribute('aria-valuenow', index + 1);
      track.setAttribute('aria-valuetext', item.title);
      stops.forEach((stop, i) => {
        stop.classList.toggle('is-active', i === index);
        stop.setAttribute('aria-pressed', i === index);
      });
      byId('nv-focal-vitrine').style.setProperty('--relic-color', mod.color);
      byId('nv-focal-btn').dataset.openId = item.id;
      title.dataset.openId = item.id;
      title.textContent = item.title;
      byId('nv-focal-narrative').textContent = item.description;
      image.src = playRecordings ? mod.preview : mod.canvasPlate;
      image.alt = item.alt;
      toggle.hidden = !item.still;
      toggle.textContent = playRecordings ? 'Show still' : 'Play recording';
    }

    const pinned = () => getComputedStyle(sticky).position === 'sticky';
    function jump(i) {
      const index = clamp(i, 0, last);
      if (pinned()) {
        const span = section.offsetHeight - sticky.offsetHeight;
        window.scrollTo(0, section.offsetTop + (last > 0 ? span * index / last : 0));
      }
      show(index);
    }
    stops.forEach((button, i) => button.addEventListener('click', () => jump(i)));
    prev.addEventListener('click', () => jump(current - 1));
    next.addEventListener('click', () => jump(current + 1));
    toggle.addEventListener('click', () => {
      playRecordings = !playRecordings;
      show(current);
    });
    track.addEventListener('keydown', (e) => {
      const keys = {
        Home: 0, End: last, ArrowUp: current + 1, ArrowRight: current + 1,
        ArrowDown: current - 1, ArrowLeft: current - 1,
      };
      if (Object.hasOwn(keys, e.key)) {
        e.preventDefault();
        jump(keys[e.key]);
      }
    });
    const drag = (e) => {
      const rect = track.getBoundingClientRect();
      const index = Math.round(last * clamp((e.clientX - rect.left) / rect.width, 0, 1));
      if (index !== current) jump(index);
    };
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      track.setPointerCapture(e.pointerId);
      drag(e);
    });
    track.addEventListener('pointermove', (e) => {
      if (track.hasPointerCapture(e.pointerId)) drag(e);
    });
    motion.addEventListener('change', () => show(current));

    show(0);
    return () => {
      if (!pinned()) return;
      const span = section.offsetHeight - sticky.offsetHeight;
      const index = last > 0 && span > 0 ? Math.round(last * clamp((window.scrollY - section.offsetTop) / span, 0, 1)) : 0;
      if (current !== index) show(index);
    };
  }

  function initStage(engine) {
    const syncGallery = initGallery();
    const sections = [...document.querySelectorAll('[data-tint]')];
    const nav = [...document.querySelectorAll('.nv-links a')];
    const dots = [...document.querySelectorAll('[data-pill-ch]')];
    const items = [...document.querySelectorAll('[data-drawer-ch]')];
    const chrome = document.querySelector('.nv-chrome');
    const film = byId('ch-film') || byId('ch-demos') || byId('ch-ecosystem');
    const gallery = byId('ch-timeline');
    const ecosystem = byId('ch-ecosystem');
    let scheduled = false;
    let frame = 0;

    // Stop redrawing when the gallery is off screen or the visitor prefers stills.
    function tick(now) {
      frame = 0;
      engine.render(now);
      const moving = !REDUCED_MOTION && (engine.sphereWeight > 0 || engine.galleryWeight > 0);
      const fading = engine.bgRgb.some((v, i) => Math.abs(v - engine.targetBgRgb[i]) > 0.4);
      if (moving || fading) requestFrame();
    }

    function requestFrame() {
      if (engine && !frame) frame = requestAnimationFrame(tick);
    }

    function update() {
      scheduled = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const width = window.innerWidth;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = clamp(y / max, 0, 1);
      let section = sections[0];
      for (const el of sections) {
        if (el.offsetTop <= y + vh * 0.44) section = el;
      }
      const chapter = Math.max(1, Number(section.dataset.chapterId));
      const bounds = [gallery.offsetTop, film.offsetTop, ecosystem.offsetTop, max];
      chrome.classList.toggle('is-docked', y > 20);
      byId('nv-pill-fill').style.height = (progress * 100) + '%';
      dots.forEach((el, i) => el.classList.toggle('is-active', chapter === i + 1));
      items.forEach((el, i) => {
        el.classList.toggle('is-active', chapter === i + 1);
        const fraction = clamp((y - bounds[i]) / Math.max(1, bounds[i + 1] - bounds[i]), 0, 1);
        byId('nv-ch-bar-' + (i + 1)).style.width = (fraction * 100) + '%';
      });
      nav.forEach((a) => {
        if (a.hash === '#' + section.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      syncGallery();

      if (!engine) return;
      const sphere = ecosystem.getBoundingClientRect();
      engine.setTargetTint(TINT_COLORS[section.dataset.tint]);
      engine.scrollProgress = progress;
      engine.heroCalm = clamp(1 - y / vh, 0, 1);
      engine.sphereWeight = smoothstep(vh * .86, vh * .07, sphere.top)
        * smoothstep(vh * .2, vh * .89, sphere.bottom);
      engine.galleryWeight = width >= 1200 && !REDUCED_MOTION
        ? smoothstep(0, gallery.offsetTop, y) * smoothstep(film.offsetTop, film.offsetTop - vh * .58, y)
        : 0;
      requestFrame();
    }

    function schedule() {
      if (!scheduled) requestAnimationFrame(update);
      scheduled = true;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if (engine) {
      window.addEventListener('pointermove', () => {
        if (REDUCED_MOTION && engine.sphereWeight > 0) requestFrame();
      }, { passive: true });
      for (const img of [realLogoImg, ...plateImageCache.values()]) {
        img.addEventListener('load', requestFrame, { once: true });
      }
    }
    motion.addEventListener('change', schedule);
    new ResizeObserver(schedule).observe(document.body);
    update();
  }

  function initFilm() {
    const video = byId('launch-video');
    if (!video) return;
    const jumps = [...document.querySelectorAll('[data-seek]')];
    const note = byId('nv-playback-note');
    const update = () => {
      let current = jumps[0];
      for (const button of jumps) {
        if (video.currentTime >= Number(button.dataset.seek)) current = button;
      }
      for (const button of jumps) {
        button.classList.toggle('is-active', current === button);
        if (current === button) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      }
    };
    function showError() {
      note.hidden = false;
      note.textContent = 'Playback is unavailable. Download the MP4 above or read the transcript below.';
    }
    video.addEventListener('error', showError);
    video.querySelector('source').addEventListener('error', showError);
    if (video.error || video.networkState === video.NETWORK_NO_SOURCE) showError();
    jumps.forEach((button) => button.addEventListener('click', async () => {
      try {
        video.currentTime = Number(button.dataset.seek);
        await video.play();
      } catch (error) {
        if (error.name !== 'AbortError') showError();
      }
    }));
    video.addEventListener('playing', () => { note.hidden = true; });
    video.addEventListener('timeupdate', update);
    video.addEventListener('seeking', update);
    video.addEventListener('seeked', update);
  }

  function initSetup() {
    const chips = [...document.querySelectorAll('[data-feature-chip], [data-cursor]')];
    const noteEl = byId('nv-feature-note') || byId('nv-cursor-note');
    if (chips.length && noteEl) {
      const select = (chip) => {
        chips.forEach((el) => {
          el.classList.toggle('is-active', el === chip);
          el.setAttribute('aria-pressed', el === chip);
        });
        const mod = MODULE_BY_ID.get(chip.dataset.featureChip) || MODULE_BY_ID.get('cursor-' + chip.dataset.cursor);
        noteEl.textContent = chip.dataset.note || (mod ? mod.summary : '');
      };
      chips.forEach((chip) => chip.addEventListener('click', () => select(chip)));
      select(chips[0]);
    }

    const copy = byId('copy-verify-btn');
    const command = byId('verify-cmd');
    let timer;
    if (copy && command) copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(command.textContent);
        copy.textContent = 'Copied';
      } catch {
        window.getSelection()?.selectAllChildren(command);
        copy.textContent = 'Copy selection';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = 'Copy'; }, 2600);
    });
  }

  async function initRelease() {
    const repo = SITE_META.repo;
    if (!repo) return;
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) return;
      const release = await response.json();
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const winAsset =
        assets.find((item) => /windows.*x64.*\.(zip|msi|exe)$/i.test(item.name) && !/\.sha256$/i.test(item.name))
        || assets.find((item) => /\.(zip|msi|exe)$/i.test(item.name) && !/\.sha256$/i.test(item.name));
      if (!release.tag_name) return;
      if (winAsset && winAsset.browser_download_url) {
        const url = new URL(winAsset.browser_download_url);
        if (url.origin === 'https://github.com' && url.pathname.startsWith(`/${repo}/releases/download/`)) {
          for (const id of ['hero-download-btn', 'drawer-download-btn', 'closing-download-btn']) {
            const el = byId(id);
            if (el) el.href = url.href;
          }
          const verifyCmd = byId('verify-cmd');
          if (verifyCmd) verifyCmd.textContent = `Get-FileHash .\\${winAsset.name} -Algorithm SHA256`;
        }
      }
      const verEl = byId('nv-version');
      if (verEl) verEl.textContent = '  ·  ' + release.tag_name;
      const size = winAsset && winAsset.size ? ' · ' + (winAsset.size / 1048576).toFixed(1) + ' MiB' : '';
      const metaEl = byId('release-meta');
      if (metaEl) metaEl.textContent = `${release.tag_name} · ${SITE_META.platformShort || 'Windows x64'}${size} · ${SITE_META.licenseLabel || 'Open source'}`;
    } catch {
      // Leave stable GitHub Releases links intact when offline or rate-limited.
    }
  }

  initDrawers();
  const modal = initPlateModal();
  renderCatalogueIndex(modal.openById);
  initSetup();
  initFilm();
  initRelease();

  const canvas = byId('strike-canvas') || byId('sky-canvas');
  const engine = (canvas && canvas.getContext('2d')) ? new StrikeSpatialEngine(canvas, modal.openById) : null;
  initStage(engine);
})();
