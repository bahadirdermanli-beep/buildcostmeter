export const toolReferences = {
  "flooring-cost-calculator": {
    "title": "Flooring material and installation budget",
    "focus": "carton coverage",
    "example": "A 300 sq ft room with 8% waste needs 324 sq ft. With 20 sq ft cartons, buy 17 cartons covering 340 sq ft. At $4 per sq ft and $2.50 labor, total is $2,110.",
    "caution": "Compare flooring quotes by installed area, carton rounding, underlayment, transitions and removal. A price per carton must be divided by its labeled coverage before entering a square-foot price.",
    "pack": 20,
    "method": "Material area including waste times unit price, plus labor on net area.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "w",
        "Waste (%)",
        10
      ],
      [
        "p",
        "Material price ($/sq ft)",
        5
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "flooring-labor-cost-calculator",
        "Flooring Labor Cost Calculator"
      ],
      [
        "tile-calculator",
        "Tile Calculator"
      ],
      [
        "tile-layout-calculator",
        "Tile Layout Calculator"
      ],
      [
        "flooring-waste-calculator",
        "Flooring Waste Calculator"
      ],
      [
        "tile-thinset-calculator",
        "Tile Thinset Calculator"
      ]
    ]
  },
  "flooring-labor-cost-calculator": {
    "title": "Flooring labor cost per square foot",
    "focus": "installation scope",
    "example": "450 sq ft at $3.25 per sq ft is $1,462.50. Add a separately quoted $200 removal charge for $1,662.50 before tax.",
    "caution": "Separate stairs, furniture moving, leveling and disposal when excluded from the installer rate. A minimum project charge can dominate a small room.",
    "pack": 0,
    "method": "Multiply installed area by labor rate.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "flooring-cost-calculator",
        "Flooring Cost Calculator"
      ],
      [
        "tile-calculator",
        "Tile Calculator"
      ],
      [
        "tile-layout-calculator",
        "Tile Layout Calculator"
      ],
      [
        "flooring-waste-calculator",
        "Flooring Waste Calculator"
      ],
      [
        "tile-thinset-calculator",
        "Tile Thinset Calculator"
      ]
    ]
  },
  "tile-calculator": {
    "title": "How many tiles do I need?",
    "focus": "tile boxes and cutting waste",
    "example": "120 sq ft with 12 × 24 inch tiles and 10% extra requires 66 tiles. With eight tiles per box buy nine boxes, or 72 tiles.",
    "caution": "Use actual face dimensions for this area estimate. A dry layout may reveal edge cuts and pattern constraints that the area formula cannot optimize.",
    "pack": 8,
    "method": "Divide area in square inches by tile face area and round up.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "x",
        "Unit width (in)",
        12
      ],
      [
        "y",
        "Unit length or height (in)",
        12
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "tiles",
    "related": [
      [
        "flooring-cost-calculator",
        "Flooring Cost Calculator"
      ],
      [
        "flooring-labor-cost-calculator",
        "Flooring Labor Cost Calculator"
      ],
      [
        "tile-layout-calculator",
        "Tile Layout Calculator"
      ],
      [
        "flooring-waste-calculator",
        "Flooring Waste Calculator"
      ],
      [
        "tile-thinset-calculator",
        "Tile Thinset Calculator"
      ]
    ]
  },
  "tile-layout-calculator": {
    "title": "Tile rows, columns and grout joint spacing",
    "focus": "straight grid layout",
    "example": "A 10 × 8 ft room with 12-inch square tiles and zero gap has 10 columns and eight rows, or 80 positions.",
    "caution": "A grid position may contain a cut tile. Centered layouts, offset patterns and movement joints require separate planning. Do not equate grid positions to optimized stock quantities.",
    "pack": 0,
    "method": "Count rows and columns in a straight grid; cuts and reuse are not optimized.",
    "fields": [
      [
        "r",
        "Project length (ft)",
        12
      ],
      [
        "s",
        "Project width (ft)",
        10
      ],
      [
        "x",
        "Unit width (in)",
        12
      ],
      [
        "y",
        "Unit length or height (in)",
        12
      ],
      [
        "g",
        "Joint or gap (in)",
        0.125
      ]
    ],
    "unit": "tile positions",
    "related": [
      [
        "flooring-cost-calculator",
        "Flooring Cost Calculator"
      ],
      [
        "flooring-labor-cost-calculator",
        "Flooring Labor Cost Calculator"
      ],
      [
        "tile-calculator",
        "Tile Calculator"
      ],
      [
        "flooring-waste-calculator",
        "Flooring Waste Calculator"
      ],
      [
        "tile-thinset-calculator",
        "Tile Thinset Calculator"
      ]
    ]
  },
  "flooring-waste-calculator": {
    "title": "Flooring Waste Calculator – Extra Flooring & Overage",
    "focus": "flooring overage percentage",
    "example": "375 sq ft with 12% allowance needs 420 sq ft before carton rounding.",
    "caution": "Select allowance after examining room geometry, board direction, pattern repeats and potential repair stock. Do not add waste again if a supplier quantity already includes it.",
    "pack": 0,
    "method": "Increase net area by the selected waste percentage.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "sq ft",
    "related": [
      [
        "flooring-cost-calculator",
        "Flooring Cost Calculator"
      ],
      [
        "flooring-labor-cost-calculator",
        "Flooring Labor Cost Calculator"
      ],
      [
        "tile-calculator",
        "Tile Calculator"
      ],
      [
        "tile-layout-calculator",
        "Tile Layout Calculator"
      ],
      [
        "tile-thinset-calculator",
        "Tile Thinset Calculator"
      ]
    ]
  },
  "tile-thinset-calculator": {
    "title": "How many bags of thinset mortar do I need?",
    "focus": "manufacturer coverage per bag",
    "example": "180 sq ft with 10% extra and 45 sq ft per bag requires five bags.",
    "caution": "Coverage depends on the selected mortar, trowel and installation method. Use manufacturer coverage for the intended application, not a universal estimate from bag weight.",
    "pack": 1,
    "method": "Divide adjusted area by manufacturer coverage per bag.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "c",
        "Product coverage per bag (sq ft)",
        50
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "bags",
    "related": [
      [
        "flooring-cost-calculator",
        "Flooring Cost Calculator"
      ],
      [
        "flooring-labor-cost-calculator",
        "Flooring Labor Cost Calculator"
      ],
      [
        "tile-calculator",
        "Tile Calculator"
      ],
      [
        "tile-layout-calculator",
        "Tile Layout Calculator"
      ],
      [
        "flooring-waste-calculator",
        "Flooring Waste Calculator"
      ]
    ]
  },
  "concrete-slab-cost-calculator": {
    "title": "Concrete slab volume and installation cost",
    "focus": "cubic yards and slab thickness",
    "example": "324 sq ft at 4 inches requires 4 cubic yards. With 10% extra, $150 per yard and $2 labor per sq ft, total is $1,308 before extras.",
    "caution": "Use specified thickness, measure thickened edges separately and ask about delivery, reinforcement, pumping, excavation and finishing costs. The calculator does not design slabs.",
    "pack": 0,
    "method": "Convert slab volume to cubic yards, add waste and material price, then labor.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "d",
        "Depth (in)",
        4
      ],
      [
        "w",
        "Waste (%)",
        10
      ],
      [
        "p",
        "Ready-mix price ($/cu yd)",
        150
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "concrete-bag-calculator",
        "Concrete Bag Calculator"
      ],
      [
        "concrete-block-calculator",
        "Concrete Block Calculator"
      ],
      [
        "concrete-delivery-cost-calculator",
        "Concrete Delivery Cost Calculator"
      ],
      [
        "concrete-cost-per-square-foot-calculator",
        "Concrete Cost per Square Foot Calculator"
      ],
      [
        "ready-mix-vs-bagged-concrete-calculator",
        "Ready Mix vs Bagged Concrete Calculator"
      ]
    ]
  },
  "concrete-bag-calculator": {
    "title": "How many bags of concrete do I need?",
    "focus": "mixed yield per bag",
    "example": "54 sq ft at 4 inches needs 18 cubic feet. With 0.6 cubic feet per bag and no allowance, buy 30 bags.",
    "caution": "Read mixed yield on the label rather than relying on dry weight. Compare bag handling, storage, mixer capacity and delivery options before choosing.",
    "pack": 1,
    "method": "Divide volume in cubic feet by bag yield.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "d",
        "Depth (in)",
        4
      ],
      [
        "w",
        "Waste (%)",
        10
      ],
      [
        "v",
        "Bag yield (cu ft)",
        0.6
      ]
    ],
    "unit": "bags",
    "related": [
      [
        "concrete-slab-cost-calculator",
        "Concrete Slab Cost Calculator"
      ],
      [
        "concrete-block-calculator",
        "Concrete Block Calculator"
      ],
      [
        "concrete-delivery-cost-calculator",
        "Concrete Delivery Cost Calculator"
      ],
      [
        "concrete-cost-per-square-foot-calculator",
        "Concrete Cost per Square Foot Calculator"
      ],
      [
        "ready-mix-vs-bagged-concrete-calculator",
        "Ready Mix vs Bagged Concrete Calculator"
      ]
    ]
  },
  "concrete-block-calculator": {
    "title": "Concrete block count for a wall",
    "focus": "actual block size and mortar joints",
    "example": "96 sq ft with an installed 8 × 16 inch module requires 108 blocks, or 119 with 10% extra.",
    "caution": "Enter actual dimensions and joints, or nominal installed dimensions and zero joint width. Estimate specialty units, reinforcement and mortar separately.",
    "pack": 90,
    "method": "Divide wall area by actual block face dimensions plus mortar joints.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "x",
        "Unit width (in)",
        12
      ],
      [
        "y",
        "Unit length or height (in)",
        12
      ],
      [
        "g",
        "Joint or gap (in)",
        0.125
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "blocks",
    "related": [
      [
        "concrete-slab-cost-calculator",
        "Concrete Slab Cost Calculator"
      ],
      [
        "concrete-bag-calculator",
        "Concrete Bag Calculator"
      ],
      [
        "concrete-delivery-cost-calculator",
        "Concrete Delivery Cost Calculator"
      ],
      [
        "concrete-cost-per-square-foot-calculator",
        "Concrete Cost per Square Foot Calculator"
      ],
      [
        "ready-mix-vs-bagged-concrete-calculator",
        "Ready Mix vs Bagged Concrete Calculator"
      ]
    ]
  },
  "concrete-delivery-cost-calculator": {
    "title": "Ready-mix concrete delivery and minimum order cost",
    "focus": "minimum billable volume",
    "example": "A 3-yard requirement with a 4-yard minimum, $160 per cubic yard and $125 fees costs $765.",
    "caution": "Request written information on minimum loads, short-load charges, waiting, pumping and access. Do not assume every supplier charges for the same items.",
    "pack": 0,
    "method": "Multiply ordered cubic yards by quoted price and add delivery fees.",
    "fields": [
      [
        "q",
        "Ordered volume (cu yd)",
        3
      ],
      [
        "p",
        "Ready-mix price ($/cu yd)",
        150
      ],
      [
        "f",
        "Additional quoted fees ($)",
        100
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "concrete-slab-cost-calculator",
        "Concrete Slab Cost Calculator"
      ],
      [
        "concrete-bag-calculator",
        "Concrete Bag Calculator"
      ],
      [
        "concrete-block-calculator",
        "Concrete Block Calculator"
      ],
      [
        "concrete-cost-per-square-foot-calculator",
        "Concrete Cost per Square Foot Calculator"
      ],
      [
        "ready-mix-vs-bagged-concrete-calculator",
        "Ready Mix vs Bagged Concrete Calculator"
      ]
    ]
  },
  "concrete-cost-per-square-foot-calculator": {
    "title": "Concrete cost per square foot comparison",
    "focus": "equivalent quote scope",
    "example": "A $2,400 quote for 320 sq ft equals $7.50 per sq ft.",
    "caution": "Compare thickness, reinforcement, finish, preparation, delivery and demolition across quotes. This normalizes a supplied quote rather than providing market rates.",
    "pack": 0,
    "method": "Divide total quoted project cost by slab area.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "t",
        "Total project cost ($)",
        1000
      ]
    ],
    "unit": "USD/sq ft",
    "related": [
      [
        "concrete-slab-cost-calculator",
        "Concrete Slab Cost Calculator"
      ],
      [
        "concrete-bag-calculator",
        "Concrete Bag Calculator"
      ],
      [
        "concrete-block-calculator",
        "Concrete Block Calculator"
      ],
      [
        "concrete-delivery-cost-calculator",
        "Concrete Delivery Cost Calculator"
      ],
      [
        "ready-mix-vs-bagged-concrete-calculator",
        "Ready Mix vs Bagged Concrete Calculator"
      ]
    ]
  },
  "ready-mix-vs-bagged-concrete-calculator": {
    "title": "Ready-mix versus bagged concrete break-even cost",
    "focus": "bag yield and delivery fees",
    "example": "Two cubic yards require 90 bags yielding 0.6 cubic feet. At $7 each, cost is $630; ready mix at $160 per yard plus $150 fees is $470. Break-even bag price is $5.22.",
    "caution": "Consider mixer rental, handling, access, placement timing and labor separately. Positive difference means the entered ready-mix option costs less.",
    "pack": 0,
    "method": "Bagged material cost minus ready-mix material and delivery cost; positive means ready mix is cheaper.",
    "fields": [
      [
        "q",
        "Ordered volume (cu yd)",
        3
      ],
      [
        "p",
        "Ready-mix price ($/cu yd)",
        150
      ],
      [
        "f",
        "Additional quoted fees ($)",
        100
      ],
      [
        "v",
        "Bag yield (cu ft)",
        0.6
      ],
      [
        "b",
        "Bag price ($/bag)",
        8
      ]
    ],
    "unit": "USD difference",
    "related": [
      [
        "concrete-slab-cost-calculator",
        "Concrete Slab Cost Calculator"
      ],
      [
        "concrete-bag-calculator",
        "Concrete Bag Calculator"
      ],
      [
        "concrete-block-calculator",
        "Concrete Block Calculator"
      ],
      [
        "concrete-delivery-cost-calculator",
        "Concrete Delivery Cost Calculator"
      ],
      [
        "concrete-cost-per-square-foot-calculator",
        "Concrete Cost per Square Foot Calculator"
      ]
    ]
  },
  "deck-board-calculator": {
    "title": "How many decking boards do I need?",
    "focus": "stock length and linear footage",
    "example": "A 10 ft width with 5.5-inch boards and 0.125-inch gaps requires 22 rows including a possible edge rip. At 12 ft per row and 10% allowance, 24.2 twelve-foot boards rounds to 25.",
    "caution": "The linear-foot method assumes reusable offcuts. Verify saw kerf, supported joints, board direction and available stock lengths with a real cutting plan.",
    "pack": 0,
    "method": "Estimate linear board footage divided by 12-ft stock length; assumes reusable offcuts.",
    "fields": [
      [
        "r",
        "Project length (ft)",
        12
      ],
      [
        "s",
        "Project width (ft)",
        10
      ],
      [
        "x",
        "Actual board width (in)",
        5.5
      ],
      [
        "g",
        "Joint or gap (in)",
        0.125
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "12-ft boards",
    "related": [
      [
        "composite-decking-cost-calculator",
        "Composite Decking Cost Calculator"
      ],
      [
        "deck-board-spacing-calculator",
        "Deck Board Spacing Calculator"
      ],
      [
        "deck-screw-calculator",
        "Deck Screw Calculator"
      ],
      [
        "deck-material-cost-calculator",
        "Deck Material Cost Calculator"
      ],
      [
        "wood-vs-composite-deck-calculator",
        "Wood vs Composite Deck Calculator"
      ]
    ]
  },
  "composite-decking-cost-calculator": {
    "title": "Composite Decking Cost Calculator – Material & Labor Estimate",
    "focus": "surface decking purchase area",
    "example": "240 sq ft with 10% extra at $7 material and $3 labor per sq ft totals $2,568 before carton rounding.",
    "caution": "Compare the same product line and coverage. Framing, rails, stairs, fascia and fastening systems may not be included in the surface-decking estimate.",
    "pack": 0,
    "method": "Multiply adjusted deck area by material price and add labor.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "w",
        "Waste (%)",
        10
      ],
      [
        "p",
        "Material price ($/sq ft)",
        5
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "deck-board-calculator",
        "Deck Board Calculator"
      ],
      [
        "deck-board-spacing-calculator",
        "Deck Board Spacing Calculator"
      ],
      [
        "deck-screw-calculator",
        "Deck Screw Calculator"
      ],
      [
        "deck-material-cost-calculator",
        "Deck Material Cost Calculator"
      ],
      [
        "wood-vs-composite-deck-calculator",
        "Wood vs Composite Deck Calculator"
      ]
    ]
  },
  "deck-board-spacing-calculator": {
    "title": "Deck board spacing and remaining edge width",
    "focus": "actual board width and specified gap",
    "example": "120 inches with 5.5-inch boards and 0.125-inch gaps fits 21 full rows, occupying 118 inches and leaving two inches.",
    "caution": "Do not choose a gap solely to fit the deck width. Follow manufacturer requirements and plan edge cuts without assuming the remaining width is an approved board size.",
    "pack": 0,
    "method": "Count full board rows across deck width at the selected gap.",
    "fields": [
      [
        "s",
        "Project width (ft)",
        10
      ],
      [
        "x",
        "Actual board width (in)",
        5.5
      ],
      [
        "g",
        "Joint or gap (in)",
        0.125
      ]
    ],
    "unit": "full rows",
    "related": [
      [
        "deck-board-calculator",
        "Deck Board Calculator"
      ],
      [
        "composite-decking-cost-calculator",
        "Composite Decking Cost Calculator"
      ],
      [
        "deck-screw-calculator",
        "Deck Screw Calculator"
      ],
      [
        "deck-material-cost-calculator",
        "Deck Material Cost Calculator"
      ],
      [
        "wood-vs-composite-deck-calculator",
        "Wood vs Composite Deck Calculator"
      ]
    ]
  },
  "deck-screw-calculator": {
    "title": "Deck screw quantity and purchase boxes",
    "focus": "fasteners per support intersection",
    "example": "24 rows × 9 supports × 2 fasteners × 1.10 = 475.2, rounded to 476 screws. With 100 screws per box buy five boxes.",
    "caution": "Use the specified fastening schedule. Hidden clips, face screws, edge fasteners and framing connectors may require separate products.",
    "pack": 100,
    "method": "Multiply board rows by supports per row and fasteners per intersection.",
    "fields": [
      [
        "n",
        "Board rows",
        20
      ],
      [
        "j",
        "Supports per row",
        8
      ],
      [
        "k",
        "Fasteners per intersection",
        2
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "screws",
    "related": [
      [
        "deck-board-calculator",
        "Deck Board Calculator"
      ],
      [
        "composite-decking-cost-calculator",
        "Composite Decking Cost Calculator"
      ],
      [
        "deck-board-spacing-calculator",
        "Deck Board Spacing Calculator"
      ],
      [
        "deck-material-cost-calculator",
        "Deck Material Cost Calculator"
      ],
      [
        "wood-vs-composite-deck-calculator",
        "Wood vs Composite Deck Calculator"
      ]
    ]
  },
  "deck-material-cost-calculator": {
    "title": "Decking surface and additional material budget",
    "focus": "separately quoted materials",
    "example": "180 sq ft with 10% extra at $6 per sq ft plus $250 other materials costs $1,438.",
    "caution": "Keep decking, fascia, hardware and substructure quotes separate. The area calculation is not a framing takeoff or structural design.",
    "pack": 0,
    "method": "Add decking material cost and separately quoted additional materials.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "w",
        "Waste (%)",
        10
      ],
      [
        "p",
        "Material price ($/sq ft)",
        5
      ],
      [
        "f",
        "Additional quoted fees ($)",
        100
      ]
    ],
    "unit": "USD",
    "related": [
      [
        "deck-board-calculator",
        "Deck Board Calculator"
      ],
      [
        "composite-decking-cost-calculator",
        "Composite Decking Cost Calculator"
      ],
      [
        "deck-board-spacing-calculator",
        "Deck Board Spacing Calculator"
      ],
      [
        "deck-screw-calculator",
        "Deck Screw Calculator"
      ],
      [
        "wood-vs-composite-deck-calculator",
        "Wood vs Composite Deck Calculator"
      ]
    ]
  },
  "wood-vs-composite-deck-calculator": {
    "title": "Wood vs Composite Deck Calculator – Cost & Maintenance",
    "focus": "annual maintenance scenarios",
    "example": "250 sq ft at $4 wood and $9 composite costs $1,000 versus $2,250 initially. At hypothetical annual maintenance costs of $150 and $40, ten-year totals are $2,500 and $2,650.",
    "caution": "Use your own maintenance estimates and time horizon. The scenario is undiscounted and excludes replacement, inflation and resale value.",
    "pack": 0,
    "method": "Composite unit price minus wood unit price, multiplied by area.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "p",
        "Wood price ($/sq ft)",
        5
      ],
      [
        "b",
        "Composite price ($/sq ft)",
        8
      ]
    ],
    "unit": "USD difference",
    "related": [
      [
        "deck-board-calculator",
        "Deck Board Calculator"
      ],
      [
        "composite-decking-cost-calculator",
        "Composite Decking Cost Calculator"
      ],
      [
        "deck-board-spacing-calculator",
        "Deck Board Spacing Calculator"
      ],
      [
        "deck-screw-calculator",
        "Deck Screw Calculator"
      ],
      [
        "deck-material-cost-calculator",
        "Deck Material Cost Calculator"
      ]
    ]
  },
  "paver-calculator": {
    "title": "How many pavers do I need for a patio?",
    "focus": "installed module and pallet quantities",
    "example": "150 sq ft with one-square-foot installed modules and 8% extra requires 162 pavers. With 50 per package buy four packages.",
    "caution": "Use the installed coverage module, not an assumed face size where joints affect coverage. Count borders and special patterns separately.",
    "pack": 50,
    "method": "Divide adjusted area by nominal paver face area.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "x",
        "Unit width (in)",
        12
      ],
      [
        "y",
        "Unit length or height (in)",
        12
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "pavers",
    "related": [
      [
        "polymeric-sand-calculator",
        "Polymeric Sand Calculator"
      ],
      [
        "paver-base-calculator",
        "Paver Base Calculator"
      ],
      [
        "gravel-calculator",
        "Gravel Calculator"
      ],
      [
        "gravel-bag-calculator",
        "Gravel Bag Calculator"
      ],
      [
        "retaining-wall-calculator",
        "Retaining Wall Calculator"
      ]
    ]
  },
  "polymeric-sand-calculator": {
    "title": "Polymeric sand coverage and bag count",
    "focus": "joint width and depth",
    "example": "250 sq ft at 50 sq ft coverage per bag and 10% extra requires six bags.",
    "caution": "Choose coverage from the product chart for actual paver dimensions, joint widths and depths. Check compatible joint dimensions and installation instructions.",
    "pack": 1,
    "method": "Use manufacturer coverage for your joint dimensions.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "c",
        "Product coverage per bag (sq ft)",
        50
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "bags",
    "related": [
      [
        "paver-calculator",
        "Paver Calculator"
      ],
      [
        "paver-base-calculator",
        "Paver Base Calculator"
      ],
      [
        "gravel-calculator",
        "Gravel Calculator"
      ],
      [
        "gravel-bag-calculator",
        "Gravel Bag Calculator"
      ],
      [
        "retaining-wall-calculator",
        "Retaining Wall Calculator"
      ]
    ]
  },
  "paver-base-calculator": {
    "title": "Paver base volume in cubic yards",
    "focus": "compacted versus loose aggregate",
    "example": "162 sq ft at 4 inches is two cubic yards in place. With 15% ordering allowance the estimate is 2.3 cubic yards.",
    "caution": "Ask the supplier how loose delivery relates to specified compacted volume. Base depth, drainage and bedding requirements are design inputs rather than calculator recommendations.",
    "pack": 0,
    "method": "Convert base area and depth to cubic yards; use allowance for ordering.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "d",
        "Depth (in)",
        4
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "cu yd",
    "related": [
      [
        "paver-calculator",
        "Paver Calculator"
      ],
      [
        "polymeric-sand-calculator",
        "Polymeric Sand Calculator"
      ],
      [
        "gravel-calculator",
        "Gravel Calculator"
      ],
      [
        "gravel-bag-calculator",
        "Gravel Bag Calculator"
      ],
      [
        "retaining-wall-calculator",
        "Retaining Wall Calculator"
      ]
    ]
  },
  "gravel-bag-calculator": {
    "title": "How many bags of gravel do I need?",
    "focus": "labeled bag volume",
    "example": "90 sq ft at 3 inches is 22.5 cubic feet. With 0.5 cubic feet per bag and no allowance, buy 45 bags.",
    "caution": "Do not substitute bag weight for volume without suitable density. Compare bulk delivery using the main gravel calculator.",
    "pack": 1,
    "method": "Divide required cubic feet by bag volume.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "d",
        "Depth (in)",
        4
      ],
      [
        "v",
        "Bag yield (cu ft)",
        0.6
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "bags",
    "related": [
      [
        "paver-calculator",
        "Paver Calculator"
      ],
      [
        "polymeric-sand-calculator",
        "Polymeric Sand Calculator"
      ],
      [
        "paver-base-calculator",
        "Paver Base Calculator"
      ],
      [
        "gravel-calculator",
        "Gravel Calculator"
      ],
      [
        "retaining-wall-calculator",
        "Retaining Wall Calculator"
      ]
    ]
  },
  "retaining-wall-calculator": {
    "title": "Retaining Wall Calculator – Block Quantity Estimator",
    "focus": "installed face coverage",
    "example": "120 sq ft with one-square-foot face modules and 5% extra requires 126 blocks.",
    "caution": "This is a facing estimate, not a retaining wall design. Caps, buried courses, drainage, reinforcement, foundations and stability require separate project-specific planning.",
    "pack": 60,
    "method": "Estimate facing blocks only, not structural design, drainage or reinforcement.",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "x",
        "Unit width (in)",
        12
      ],
      [
        "y",
        "Unit length or height (in)",
        12
      ],
      [
        "w",
        "Waste (%)",
        10
      ]
    ],
    "unit": "blocks",
    "related": [
      [
        "paver-calculator",
        "Paver Calculator"
      ],
      [
        "polymeric-sand-calculator",
        "Polymeric Sand Calculator"
      ],
      [
        "paver-base-calculator",
        "Paver Base Calculator"
      ],
      [
        "gravel-calculator",
        "Gravel Calculator"
      ],
      [
        "gravel-bag-calculator",
        "Gravel Bag Calculator"
      ]
    ]
  }
};
