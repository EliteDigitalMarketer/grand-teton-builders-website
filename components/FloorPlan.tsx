/**
 * Simplified buyer floor plan for The Powder Chalet, traced from sheet A-101
 * (South Fork Design 26-04-011, plotted 7/24/2026). About 27.4 units = 1 ft.
 * Coordinates have the front of the home on the left. The wide version turns
 * that so the front faces the bottom of the drawing; labels always stay upright.
 */
type Box = [x1: number, y1: number, x2: number, y2: number]
type Label = { at: [number, number]; tallAt?: [number, number]; lines: string[]; size?: string; small?: boolean }

const WALL = '#1F2421'
const LIVING = '#F1E7D4'
const WET = '#D5DEDC'
const STORE = '#E2DCD0'
const GARAGE = '#DCDDDA'

const outside: { box: Box; fill: string; dashed?: boolean }[] = [
  { box: [427, 86, 1094, 355], fill: '#CDBB98' },
  { box: [1094, 86, 1463, 830], fill: '#E9E2D3', dashed: true },
  { box: [84, 848, 245, 1010], fill: '#CDBB98' },
]

const floors: { box: Box; fill: string }[] = [
  { box: [93, 97, 411, 360], fill: LIVING },
  { box: [93, 370, 1083, 840], fill: LIVING },
  { box: [258, 838, 632, 1015], fill: LIVING },
  { box: [515, 1010, 632, 1466], fill: LIVING },
  { box: [630, 1082, 993, 1192], fill: LIVING },
  { box: [397, 1337, 632, 1466], fill: LIVING },
  { box: [397, 1460, 505, 1603], fill: LIVING },
  { box: [93, 1024, 442, 1328], fill: LIVING },
  { box: [440, 1227, 506, 1328], fill: LIVING },
  { box: [95, 1610, 440, 1902], fill: LIVING },
  { box: [438, 1613, 506, 1701], fill: LIVING },
  { box: [1030, 849, 1451, 1192], fill: LIVING },
  { box: [1087, 1190, 1451, 1215], fill: LIVING },
  { box: [1002, 1082, 1034, 1192], fill: LIVING },
  { box: [451, 1024, 506, 1217], fill: STORE },
  { box: [449, 1710, 506, 1902], fill: STORE },
  { box: [640, 849, 695, 967], fill: STORE },
  { box: [705, 849, 848, 967], fill: STORE },
  { box: [858, 849, 1020, 1074], fill: STORE },
  { box: [886, 1202, 1078, 1466], fill: STORE },
  { box: [640, 1202, 877, 1466], fill: WET },
  { box: [640, 977, 848, 1072], fill: WET },
  { box: [95, 1342, 230, 1597], fill: WET },
  { box: [240, 1337, 388, 1600], fill: WET },
  { box: [1087, 1224, 1451, 1406], fill: WET },
  { box: [1193, 1400, 1451, 1575], fill: WET },
  { box: [1087, 1411, 1184, 1575], fill: WET },
  { box: [872, 1479, 1066, 1578], fill: GARAGE },
  { box: [518, 1479, 852, 1592], fill: GARAGE },
  { box: [518, 1588, 1207, 2247], fill: GARAGE },
]

// Drawn over a floor to put a closet back inside a room
const officeCloset: Box = [356, 277, 411, 360]

const doors: Box[] = [
  [351, 279, 351, 354], [172, 365, 343, 365], [252, 895, 252, 985], [636, 866, 636, 950],
  [720, 844, 805, 844], [895, 844, 980, 844], [890, 1078, 978, 1078], [693, 1077, 780, 1077],
  [998, 1094, 998, 1180], [419, 1332, 497, 1332], [446, 1050, 446, 1195], [257, 1332, 343, 1332],
  [235, 1425, 235, 1512], [248, 1605, 335, 1605], [410, 1606, 497, 1606], [444, 1725, 444, 1885],
  [737, 1197, 823, 1197], [722, 1472, 808, 1472], [881, 1250, 881, 1335], [1095, 1219, 1182, 1219],
  [1097, 1408, 1174, 1408], [888, 1583, 1054, 1583], [1212, 1615, 1212, 1700], [1133, 843, 1220, 843],
  [615, 2253, 1110, 2253], [1082, 1252, 1082, 1333],
]

const glass: Box[] = [
  [170, 91, 335, 91], [87, 150, 87, 288], [417, 114, 417, 250], [87, 399, 87, 481],
  [87, 726, 87, 808], [521, 364, 770, 364], [849, 364, 1013, 364], [1253, 843, 1417, 843],
  [87, 1109, 87, 1246], [89, 1361, 89, 1402], [89, 1443, 89, 1484], [89, 1525, 89, 1566],
  [89, 1688, 89, 1824], [1457, 877, 1457, 945], [1457, 1119, 1457, 1187], [1457, 1276, 1457, 1386],
  [1280, 1581, 1390, 1581], [512, 1980, 512, 2021], [512, 2062, 512, 2103], [512, 2144, 512, 2185],
]

// Fireplace, counters, island, dining table, tubs, shower, vanities, hot tub
const fixtures: Box[] = [
  [93, 506, 155, 702], [1022, 370, 1083, 820], [812, 370, 1022, 420], [812, 488, 902, 720],
  [600, 523, 698, 684], [640, 1202, 700, 1466], [95, 1342, 230, 1415], [345, 1337, 388, 1600],
  [1187, 1224, 1451, 1266], [1280, 1388, 1440, 1460], [1274, 1477, 1451, 1575], [640, 977, 682, 1072],
  [1299, 359, 1463, 523],
]

// Hinged doors: hinge, tip of the open leaf, tip when closed
const swings: [number, number, number, number, number, number][] = [
  [351, 354, 276, 354, 351, 279], [252, 985, 342, 985, 252, 895], [636, 866, 552, 866, 636, 950],
  [720, 844, 720, 759, 805, 844], [978, 1078, 978, 990, 890, 1078], [780, 1077, 696, 1054, 693, 1077],
  [998, 1180, 1084, 1180, 998, 1094], [497, 1332, 497, 1254, 419, 1332], [257, 1332, 257, 1418, 343, 1332],
  [248, 1605, 248, 1518, 335, 1605], [497, 1606, 497, 1693, 410, 1606], [722, 1472, 722, 1386, 808, 1472],
  [881, 1250, 966, 1250, 881, 1335], [1097, 1408, 1097, 1485, 1174, 1408], [888, 1583, 947, 1642, 971, 1583],
  [1054, 1583, 995, 1642, 971, 1583], [1212, 1615, 1127, 1615, 1212, 1700], [1133, 843, 1133, 929, 1220, 843],
]

// Pocket and sliding doors, shown as a panel partly across the opening
const sliders: Box[] = [
  [895, 844, 935, 844], [235, 1472, 235, 1512], [737, 1197, 777, 1197], [1142, 1219, 1182, 1219],
  [443, 1050, 443, 1128], [449, 1117, 449, 1195], [441, 1725, 441, 1810], [447, 1800, 447, 1885],
]

const sinks: [x: number, y: number, rx: number, ry: number][] = [
  [1231, 1245, 22, 14], [1396, 1245, 22, 14], [366, 1402, 14, 22], [366, 1534, 14, 22], [661, 1025, 13, 20],
]

// Middle of the back of the tank, then the turn that points the bowl into the room
const toilets: [x: number, y: number, turn: number][] = [[1138, 1573, 180], [134, 1595, 180], [846, 1019, 90]]

const stools = [523, 577, 631, 685]
const chairs: [number, number][] = [
  [592, 555], [592, 604], [592, 653], [706, 555], [706, 604], [706, 653], [649, 515], [649, 692],
]

const labels: Label[] = [
  { at: [225, 205], lines: ['Office /', 'Bedroom 4'], size: '9′2″ × 9′7″' },
  { at: [380, 604], lines: ['Great room'], size: '15′2″ × 17′0″' },
  { at: [545, 604], tallAt: [650, 465], lines: ['Dining'], size: '10′0″ × 17′2″' },
  { at: [960, 604], tallAt: [917, 454], lines: ['Kitchen'], size: '10′10″ × 17′2″' },
  { at: [445, 930], lines: ['Entry'], size: '13′5″ × 6′7″' },
  { at: [265, 1175], lines: ['Bedroom 2'], size: '14′7″ × 11′0″' },
  { at: [265, 1770], lines: ['Bedroom 1'], size: '12′5″ × 10′8″' },
  { at: [1245, 1020], lines: ['Primary', 'bedroom'], size: '15′4″ × 13′7″' },
  { at: [1320, 1328], lines: ['Primary', 'bath'], small: true },
  { at: [290, 1470], lines: ['Bath'], small: true },
  { at: [776, 908], lines: ['Owner’s', 'storage'], small: true },
  { at: [738, 1016], tallAt: [734, 1016], lines: ['Half', 'bath'], small: true },
  { at: [939, 925], tallAt: [939, 960], lines: ['Pantry'], small: true },
  { at: [794, 1296], tallAt: [794, 1334], lines: ['Laundry /', 'mudroom'], small: true },
  { at: [1005, 1405], lines: ['Walk-in', 'closet'], small: true },
  { at: [969, 1528], lines: ['Mech.'], small: true },
  { at: [574, 1950], tallAt: [700, 1640], lines: ['Two-car garage'], size: '25′0″ × 24′6″' },
  { at: [760, 220], lines: ['Covered', 'patio'], size: '240 sq ft' },
  { at: [1279, 676], lines: ['Open patio'], size: '360 sq ft' },
  { at: [1381, 441], lines: ['Hot', 'tub'], small: true },
  { at: [604, 1535], lines: ['Winter', 'sports', 'storage'], small: true },
  { at: [850, 1745], tallAt: [1012, 1666], lines: ['Snowmobile'], small: true },
  { at: [165, 929], lines: ['Front', 'porch'], small: true },
]

// Top views placed as on sheet A-101. Truck about 18.5 ft long, car about 14.3 ft.
function Garage() {
  const body = '#FFFDF8'
  const window = '#C9D6D8'
  return (
    <g strokeLinejoin="round">
      <rect x={520} y={1481} width={168} height={109} strokeDasharray="12 9" />
      <rect x={877} y={1686} width={305} height={110} strokeDasharray="12 9" />
      {/* Snowmobile, nose to the left: skis, track, body, windshield, seat */}
      <path d="M892 1708H962M892 1774H962M930 1708V1774" strokeWidth={6} strokeLinecap="round" />
      <rect x={1040} y={1724} width={128} height={34} rx={8} fill={window} />
      <path d="M914 1741C920 1722 950 1714 985 1714L1040 1722V1760L985 1768C950 1768 920 1760 914 1741Z" fill={body} />
      <path d="M988 1720Q972 1741 988 1762L1000 1758Q988 1741 1000 1724Z" fill={window} />
      <path d="M1014 1704V1778" strokeWidth={5} strokeLinecap="round" />
      <rect x={1024} y={1729} width={116} height={24} rx={10} fill={body} />
      {/* Truck */}
      <g transform="translate(640 1698)">
        <path d="M6 168L-12 160V180L6 184M176 168L194 160V180L176 184" fill={body} />
        <path d="M22 8Q91 -8 160 8Q178 14 178 44V492Q178 505 164 505H18Q4 505 4 492V44Q4 14 22 8Z" fill={body} />
        <path d="M26 20L40 132M156 20L142 132" strokeWidth={2} />
        <path d="M18 150Q91 116 164 150L150 196Q91 178 32 196Z" fill={window} />
        <path d="M14 166L26 202V300L14 312ZM168 166L156 202V300L168 312Z" fill={window} />
        <path d="M34 304H148L156 322H26Z" fill={window} />
        <path d="M4 334H178" />
        <path d="M18 346H164V490H18Z" />
        <path d="M18 392H32V446H18M164 392H150V446H164" />
      </g>
      {/* Car */}
      <g transform="translate(912 1824)">
        <path d="M8 128L-8 122V138L8 143M168 128L184 122V138L168 143" fill={body} />
        <path d="M34 8Q88 -8 142 8Q168 18 170 60V332Q168 374 142 382Q88 394 34 382Q8 374 6 332V60Q8 18 34 8Z" fill={body} />
        <path d="M36 18L42 98M140 18L134 98" strokeWidth={2} />
        <path d="M20 116Q88 82 156 116L142 158Q88 142 34 158Z" fill={window} />
        <path d="M16 134L28 166V262L16 290ZM160 134L148 166V262L160 290Z" fill={window} />
        <path d="M34 270Q88 282 142 270L154 312Q88 332 22 312Z" fill={window} />
      </g>
    </g>
  )
}

function Details() {
  const ink = { fill: 'none', stroke: '#6E6B5C', strokeWidth: 3 }
  return (
    <g {...ink}>
      {swings.map(([hx, hy, ox, oy, cx, cy]) => {
        const radius = Math.hypot(ox - hx, oy - hy)
        const sweep = (ox - hx) * (cy - hy) - (oy - hy) * (cx - hx) > 0 ? 1 : 0
        return (
          <g key={`${hx},${hy}`}>
            <path d={`M${ox} ${oy}A${radius} ${radius} 0 0 ${sweep} ${cx} ${cy}`} strokeWidth={2} />
            <path d={`M${hx} ${hy}L${ox} ${oy}`} stroke={WALL} strokeWidth={5} />
          </g>
        )
      })}
      {sliders.map((d) => <path key={d.join()} d={`M${d[0]} ${d[1]}L${d[2]} ${d[3]}`} stroke={WALL} strokeWidth={4} />)}
      {sinks.map(([x, y, rx, ry]) => <ellipse key={`${x},${y}`} cx={x} cy={y} rx={rx} ry={ry} />)}
      {toilets.map(([x, y, turn]) => (
        <g key={`${x},${y}`} transform={`translate(${x} ${y}) rotate(${turn})`} fill="#FFFDF8">
          <rect x={-23} y={0} width={46} height={18} rx={4} />
          <ellipse cx={0} cy={40} rx={17} ry={23} />
        </g>
      ))}
      {/* Primary tub and shower, then the guest bath walk-in shower */}
      <rect x={1290} y={1397} width={140} height={54} rx={24} />
      <path d="M1274 1477L1451 1575M1451 1477L1274 1575" strokeWidth={2} />
      <circle cx={1362} cy={1526} r={8} fill="#FFFDF8" />
      <path d="M95 1342L230 1415M230 1342L95 1415" strokeWidth={2} />
      <circle cx={162} cy={1378} r={8} fill="#FFFDF8" />
      {/* Island sink and range, centered on the fireplace (y = 604), then the refrigerator */}
      <rect x={850} y={566} width={42} height={76} rx={6} />
      <circle cx={871} cy={604} r={4} />
      <rect x={1028} y={562} width={49} height={84} />
      {[[1041, 582], [1064, 582], [1041, 626], [1064, 626]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={8} />)}
      <rect x={1014} y={728} width={69} height={84} rx={6} fill="#FFFDF8" />
      <path d="M1024 728V812" />
      {stools.map((y) => <path key={y} d={`M812 ${y - 16}A16 16 0 0 0 812 ${y + 16}`} fill="#FFFDF8" />)}
      {chairs.map(([x, y]) => <rect key={`${x},${y}`} x={x - 8} y={y - 13} width={16} height={26} rx={4} fill="#FFFDF8" transform={x === 649 ? `rotate(90 ${x} ${y})` : undefined} />)}
      {/* Washer, dryer and laundry sink */}
      {[1208, 1274].map((y) => (
        <g key={y} fill="#FFFDF8">
          <rect x={640} y={y} width={66} height={64} rx={4} />
          <circle cx={673} cy={y + 32} r={20} />
        </g>
      ))}
      <rect x={650} y={1408} width={38} height={42} rx={6} />
      <Garage />
      {/* Fireplace and hot tub */}
      <path d="M155 550L112 575V633L155 658" stroke={WALL} strokeWidth={5} />
      <rect x={1310} y={370} width={142} height={142} rx={18} />
    </g>
  )
}

function Plan({ wide }: { wide: boolean }) {
  const point = (x: number, y: number): [number, number] => (wide ? [y, 1490 - x] : [x, y])
  const rect = ([x1, y1, x2, y2]: Box, grow = 0) => {
    const [ax, ay] = point(x1, y1)
    const [bx, by] = point(x2, y2)
    return {
      x: Math.min(ax, bx) - grow,
      y: Math.min(ay, by) - grow,
      width: Math.abs(ax - bx) + grow * 2,
      height: Math.abs(ay - by) + grow * 2,
    }
  }
  const line = ([x1, y1, x2, y2]: Box) => {
    const [ax, ay] = point(x1, y1)
    const [bx, by] = point(x2, y2)
    return { x1: ax, y1: ay, x2: bx, y2: by }
  }
  const big = wide ? 30 : 42
  const little = wide ? 25 : 32

  return (
    <svg
      viewBox={wide ? '60 10 2215 1430' : '55 60 1430 2215'}
      className={wide ? 'pc-plan-wide' : 'pc-plan-tall'}
      role="img"
      aria-label="Floor plan of The Powder Chalet. Room sizes are listed below the plan."
    >
      {outside.map((o, i) => (
        <rect key={i} {...rect(o.box)} fill={o.fill} stroke="#8D7A55" strokeWidth={3} strokeDasharray={o.dashed ? '14 10' : undefined} />
      ))}
      {floors.map((f, i) => <rect key={i} {...rect(f.box, 11)} fill={WALL} />)}
      {floors.map((f, i) => <rect key={i} {...rect(f.box)} fill={f.fill} />)}
      <rect {...rect(officeCloset, 9)} fill={WALL} />
      <rect {...rect(officeCloset)} fill={STORE} />
      {doors.map((d, i) => <line key={i} {...line(d)} stroke="#FFFDF8" strokeWidth={14} />)}
      {glass.map((g, i) => (
        <g key={i}>
          <line {...line(g)} stroke="#6F8E99" strokeWidth={14} />
          <line {...line(g)} stroke="#EAF3F5" strokeWidth={6} />
        </g>
      ))}
      {fixtures.map((f, i) => <rect key={i} {...rect(f)} fill="#FFFDF8" stroke="#8A8674" strokeWidth={3} />)}
      <g transform={wide ? 'matrix(0 -1 1 0 0 1490)' : undefined}><Details /></g>
      {labels.map((l) => {
        const [x, y] = point(...((!wide && l.tallAt) || l.at))
        const size = l.small ? little : big
        const showSize = wide && l.size
        const rows = l.lines.length + (showSize ? 0.9 : 0)
        const top = y - ((rows - 1) * size * 1.15) / 2 + size * 0.35
        return (
          <text key={l.lines.join(' ')} x={x} textAnchor="middle" fill={WALL} fontSize={size} fontWeight={600}>
            {l.lines.map((t, i) => <tspan key={t} x={x} y={top + i * size * 1.15}>{t}</tspan>)}
            {showSize && (
              <tspan x={x} y={top + l.lines.length * size * 1.15} fontSize={24} fontWeight={500}>{l.size}</tspan>
            )}
          </text>
        )
      })}
    </svg>
  )
}

export default function FloorPlan() {
  return (
    <div className="pc-plan">
      <Plan wide />
      <Plan wide={false} />
      <dl className="pc-plan-sizes">
        {labels.filter((l) => l.size).map((l) => (
          <div key={l.lines.join(' ')}>
            <dt>{l.lines.join(' ')}</dt>
            <dd>{l.size}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
