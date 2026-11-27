export const calculators = [
  {
    "category": "Flooring",
    "slug": "flooring-cost-calculator",
    "title": "Flooring Cost Calculator",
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
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "expr": "a*(1+w/100)*p+a*l",
    "unit": "USD",
    "method": "Material area including waste times unit price, plus labor on net area."
  },
  {
    "category": "Flooring",
    "slug": "flooring-labor-cost-calculator",
    "title": "Flooring Labor Cost Calculator",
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
    "expr": "a*l",
    "unit": "USD",
    "method": "Multiply installed area by labor rate."
  },
  {
    "category": "Flooring",
    "slug": "tile-calculator",
    "title": "Tile Calculator",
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
    "expr": "Math.ceil(a*(1+w/100)*144/(x*y))",
    "unit": "tiles",
    "method": "Divide area in square inches by tile face area and round up."
  },
  {
    "category": "Flooring",
    "slug": "tile-layout-calculator",
    "title": "Tile Layout Calculator",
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
    "expr": "Math.ceil((r*12+g)/(x+g))*Math.ceil((s*12+g)/(y+g))",
    "unit": "tile positions",
    "method": "Count rows and columns in a straight grid; cuts and reuse are not optimized."
  },
  {
    "category": "Flooring",
    "slug": "flooring-waste-calculator",
    "title": "Flooring Waste Calculator",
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
    "expr": "a*(1+w/100)",
    "unit": "sq ft",
    "method": "Increase net area by the selected waste percentage."
  },
  {
    "category": "Flooring",
    "slug": "tile-thinset-calculator",
    "title": "Tile Thinset Calculator",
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
    "expr": "Math.ceil(a*(1+w/100)/c)",
    "unit": "bags",
    "method": "Divide adjusted area by manufacturer coverage per bag."
  },
  {
    "category": "Concrete",
    "slug": "concrete-slab-cost-calculator",
    "title": "Concrete Slab Cost Calculator",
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
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "expr": "a*d/324*(1+w/100)*p+a*l",
    "unit": "USD",
    "method": "Convert slab volume to cubic yards, add waste and material price, then labor."
  },
  {
    "category": "Concrete",
    "slug": "concrete-bag-calculator",
    "title": "Concrete Bag Calculator",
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
    "expr": "Math.ceil(a*d/12*(1+w/100)/v)",
    "unit": "bags",
    "method": "Divide volume in cubic feet by bag yield."
  },
  {
    "category": "Concrete",
    "slug": "concrete-block-calculator",
    "title": "Concrete Block Calculator",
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
    "expr": "Math.ceil(a*144*(1+w/100)/((x+g)*(y+g)))",
    "unit": "blocks",
    "method": "Divide wall area by nominal block face including mortar joint."
  },
  {
    "category": "Concrete",
    "slug": "concrete-delivery-cost-calculator",
    "title": "Concrete Delivery Cost Calculator",
    "fields": [
      [
        "q",
        "Ordered volume (cu yd)",
        3
      ],
      [
        "p",
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "f",
        "Additional quoted fees ($)",
        100
      ]
    ],
    "expr": "q*p+f",
    "unit": "USD",
    "method": "Multiply ordered cubic yards by quoted price and add delivery fees."
  },
  {
    "category": "Concrete",
    "slug": "concrete-cost-per-square-foot-calculator",
    "title": "Concrete Cost per Square Foot Calculator",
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
    "expr": "t/a",
    "unit": "USD/sq ft",
    "method": "Divide total quoted project cost by slab area."
  },
  {
    "category": "Concrete",
    "slug": "ready-mix-vs-bagged-concrete-calculator",
    "title": "Ready Mix vs Bagged Concrete Calculator",
    "fields": [
      [
        "q",
        "Ordered volume (cu yd)",
        3
      ],
      [
        "p",
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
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
        "Alternative unit price ($; per bag or sq ft as applicable)",
        8
      ]
    ],
    "expr": "Math.ceil(q*27/v)*b-(q*p+f)",
    "unit": "USD difference",
    "method": "Bagged material cost minus ready-mix material and delivery cost; positive means ready mix is cheaper."
  },
  {
    "category": "Decking",
    "slug": "deck-board-calculator",
    "title": "Deck Board Calculator",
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
    "expr": "Math.ceil(Math.ceil((s*12+g)/(x+g))*r*(1+w/100)/12)",
    "unit": "12-ft boards",
    "method": "Estimate linear board footage divided by 12-ft stock length; assumes reusable offcuts."
  },
  {
    "category": "Decking",
    "slug": "composite-decking-cost-calculator",
    "title": "Composite Decking Cost Calculator",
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
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "l",
        "Labor ($/sq ft)",
        2
      ]
    ],
    "expr": "a*(1+w/100)*p+a*l",
    "unit": "USD",
    "method": "Multiply adjusted deck area by material price and add labor."
  },
  {
    "category": "Decking",
    "slug": "deck-board-spacing-calculator",
    "title": "Deck Board Spacing Calculator",
    "fields": [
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
        "g",
        "Joint or gap (in)",
        0.125
      ]
    ],
    "expr": "Math.floor((s*12+g)/(x+g))",
    "unit": "full rows",
    "method": "Count full board rows across deck width at the selected gap."
  },
  {
    "category": "Decking",
    "slug": "deck-screw-calculator",
    "title": "Deck Screw Calculator",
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
    "expr": "Math.ceil(n*j*k*(1+w/100))",
    "unit": "screws",
    "method": "Multiply board rows by supports per row and fasteners per intersection."
  },
  {
    "category": "Decking",
    "slug": "deck-material-cost-calculator",
    "title": "Deck Material Cost Calculator",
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
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "f",
        "Additional quoted fees ($)",
        100
      ]
    ],
    "expr": "a*(1+w/100)*p+f",
    "unit": "USD",
    "method": "Add decking material cost and separately quoted additional materials."
  },
  {
    "category": "Decking",
    "slug": "wood-vs-composite-deck-calculator",
    "title": "Wood vs Composite Deck Calculator",
    "fields": [
      [
        "a",
        "Area (sq ft)",
        200
      ],
      [
        "p",
        "Material unit price ($; per sq ft or cu yd as applicable)",
        5
      ],
      [
        "b",
        "Alternative unit price ($; per bag or sq ft as applicable)",
        8
      ]
    ],
    "expr": "a*(b-p)",
    "unit": "USD difference",
    "method": "Composite unit price minus wood unit price, multiplied by area."
  },
  {
    "category": "Outdoor",
    "slug": "paver-calculator",
    "title": "Paver Calculator",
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
    "expr": "Math.ceil(a*144*(1+w/100)/(x*y))",
    "unit": "pavers",
    "method": "Divide adjusted area by nominal paver face area."
  },
  {
    "category": "Outdoor",
    "slug": "polymeric-sand-calculator",
    "title": "Polymeric Sand Calculator",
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
    "expr": "Math.ceil(a*(1+w/100)/c)",
    "unit": "bags",
    "method": "Use manufacturer coverage for your joint dimensions."
  },
  {
    "category": "Outdoor",
    "slug": "paver-base-calculator",
    "title": "Paver Base Calculator",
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
    "expr": "a*d/324*(1+w/100)",
    "unit": "cu yd",
    "method": "Convert base area and depth to cubic yards; use allowance for ordering."
  },
  {
    "category": "Outdoor",
    "slug": "gravel-calculator",
    "title": "Gravel Calculator",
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
    "expr": "a*d/324*(1+w/100)",
    "unit": "cu yd",
    "method": "Multiply area by depth and convert to cubic yards."
  },
  {
    "category": "Outdoor",
    "slug": "gravel-bag-calculator",
    "title": "Gravel Bag Calculator",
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
    "expr": "Math.ceil(a*d/12*(1+w/100)/v)",
    "unit": "bags",
    "method": "Divide required cubic feet by bag volume."
  },
  {
    "category": "Outdoor",
    "slug": "retaining-wall-calculator",
    "title": "Retaining Wall Calculator",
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
    "expr": "Math.ceil(a*144*(1+w/100)/(x*y))",
    "unit": "blocks",
    "method": "Estimate facing blocks only, not structural design, drainage or reinforcement."
  }
];
export const calculate = (slug, values) => {const {a,w,p,l,x,y,g,r,s,c,d,v,q,f,t,b,n,j,k}=values; switch(slug){case "flooring-cost-calculator": return a*(1+w/100)*p+a*l;
case "flooring-labor-cost-calculator": return a*l;
case "tile-calculator": return Math.ceil(a*(1+w/100)*144/(x*y));
case "tile-layout-calculator": return Math.ceil((r*12+g)/(x+g))*Math.ceil((s*12+g)/(y+g));
case "flooring-waste-calculator": return a*(1+w/100);
case "tile-thinset-calculator": return Math.ceil(a*(1+w/100)/c);
case "concrete-slab-cost-calculator": return a*d/324*(1+w/100)*p+a*l;
case "concrete-bag-calculator": return Math.ceil(a*d/12*(1+w/100)/v);
case "concrete-block-calculator": return Math.ceil(a*144*(1+w/100)/((x+g)*(y+g)));
case "concrete-delivery-cost-calculator": return q*p+f;
case "concrete-cost-per-square-foot-calculator": return t/a;
case "ready-mix-vs-bagged-concrete-calculator": return Math.ceil(q*27/v)*b-(q*p+f);
case "deck-board-calculator": return Math.ceil(Math.ceil((s*12+g)/(x+g))*r*(1+w/100)/12);
case "composite-decking-cost-calculator": return a*(1+w/100)*p+a*l;
case "deck-board-spacing-calculator": return Math.floor((s*12+g)/(x+g));
case "deck-screw-calculator": return Math.ceil(n*j*k*(1+w/100));
case "deck-material-cost-calculator": return a*(1+w/100)*p+f;
case "wood-vs-composite-deck-calculator": return a*(b-p);
case "paver-calculator": return Math.ceil(a*144*(1+w/100)/(x*y));
case "polymeric-sand-calculator": return Math.ceil(a*(1+w/100)/c);
case "paver-base-calculator": return a*d/324*(1+w/100);
case "gravel-calculator": return a*d/324*(1+w/100);
case "gravel-bag-calculator": return Math.ceil(a*d/12*(1+w/100)/v);
case "retaining-wall-calculator": return Math.ceil(a*144*(1+w/100)/(x*y));default: throw new Error("Unknown calculator");}};
