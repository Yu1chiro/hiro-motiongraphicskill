# ASSET_INDEX — baca file ini saja, JANGAN membuka file kode `src/kit/*`

Impor: `import {Scene, Txt, Plane, ...} from "./kit";`  Kanvas 1080×1920 (pusat 540,960). Zona subtitle: y≈1330–1500 (jangan taruh asset/teks penting di situ). Zona aman: x 60–1020, y 120–1620.

## Props umum SEMUA asset (AP)
`x y` (pusat, default 540,960) · `scale` (1 = ±240px) · `rotate` (derajat) · `progress` 0..1 (muncul + pop; pakai `prog(f,start,dur)`) · `color` (utama, default tema.primary) · `accent` (default tema.accent) · `opacity` · `flip` (cermin horizontal) · `shadow` (bayangan lembut).
Kendaraan menghadap KANAN. Semua asset punya gerak idle sendiri (roda berputar, matahari berputar, dll).

## Scene & latar
- `<Scene i from dur enter exit tr last>` — from/dur frame; enter/exit: `fade|up|down|left|right|zoom|wipe|none`; `tr` default 12 (tumpang tindih); `last` di scene terakhir. Otomatis memasang `SceneBg` (7 preset pastel × 5 grid, berganti per `i`). `bg={{preset:"sakura",grid:"dots"}}` atau `bg={false}`.
- Preset: `pastel-sky sakura mint-garden lavender peach cream sand`; grid: `dots lines diagonal perspective none`.
- Pembungkus gerak: `<Enter at dur from="up|down|left|right|zoom|pop|fade" dist>` · `<Float ax ay period phase>` · `<Pulse amp period>` · `<Shake at dur amp>`.
- Efek: `Burst{x y n r0 r1 progress}` · `Spotlight{x y r color opacity}` · `Sparkle{x y size delay}` · `Confetti{n start dur}` · `Ripple{x y count r period}`.

## Teks & label (SVG, dari kit — jangan bikin sendiri)
- `Txt{text x y w size weight color align progress hi[] hiColor lh}` — blok teks wrap otomatis, kata muncul bertahap, `hi` = kata di-highlight kuning.
- `Pill{text x y size color textColor progress outline}` · `Label{text x y size anchor progress}` · `Step{n x y r}` · `Card{x y w h r fill stroke progress}` · `Typewriter{text x y size at speed}`
- `BigNumber{value from x y size prefix suffix decimals}` (count-up; hanya angka dari narasi)
- `Underline{x y w wavy progress}` · `Arrow{from:[x,y] to:[x,y] curve head dashed progress}` · `Callout{text x y tx ty progress}`

## Transportasi
`Plane Car Bus Train Ship Truck Motorbike Bicycle Rocket` · `Route{pts:[[x,y],..] progress dashed dots color}`
Gerak sepanjang rute: `const p = along(pts, prog(f,10,60,ease.inOut)); <Plane x={p.x} y={p.y} rotate={p.rotate}/>`

## Bangunan
`House Skyscraper Cityscape School Hospital Mosque Torii Pagoda Factory Bank Shop`

## Edukasi
`Book BookStack Pencil GradCap Blackboard{text} Globe Lightbulb Atom Calculator Backpack Clock{angle} Trophy Flask`

## Alam
`Sun Moon Cloud RainCloud Mountain{snow} Tree Wave{w h} Star Flower Sakura Ground{w}`  (Wave = lantai gelombang lebar penuh, taruh y≈1760; Sakura: beri `color`/`accent` pink bila perlu)

## Orang & hewan
`Person{role:"plain|student|teacher|worker|doctor" pose:"stand|wave|point|think|cheer" skin}` (color = baju) · `Crowd{n gap}` · `Cat Fish Apple`

## Objek / ikon
`Phone{text} Laptop Coin{symbol} Gear Lock{open} Heart Check Cross Question Exclaim Magnifier Bell Mail Wifi Chat{text} Target Flag Calendar{day} Shield Document`

## Diagram (items = teks dari narasi)
`FlowChain{items dir:"v|h" x y w h gap}` · `Cycle{items center r}` · `Pyramid{items w h}` · `Venn{a b both}` · `Compare{left:{title,items} right:{title,items}}` · `BarChart{data:[{label,value}] unit max}` · `LineChart{values labels}` · `Ring{value 0..1 label}` · `MindMap{center items r}` · `Timeline{events:[{label,sub}] h}`
Semua diagram: `progress` 0..1 untuk animasi masuk bertahap.

## Helper
`prog(frame,start,dur,easing?)` · `ease.out|inOut|back|expo|lin` · `lerp(a,b,t)` · `sec(detik)` → frame · `along(pts,t)` · `rnd(i)` (acak tetap) · `useTheme()`.
