export const roofTools=[
  {
    "slug": "roofing-material-calculator",
    "title": "Roofing Material Calculator",
    "unit": "sq ft",
    "fields": [
      [
        "area",
        "Horizontal roof footprint (sq ft)",
        1200
      ],
      [
        "pitch",
        "Rise per 12 inches",
        6
      ],
      [
        "waste",
        "Waste (%)",
        10
      ]
    ],
    "guide": "Measure the horizontal roof footprint including overhangs; calculate different slopes separately."
  },
  {
    "slug": "roofing-cost-calculator",
    "title": "Roofing Cost Calculator",
    "unit": "USD",
    "fields": [
      [
        "area",
        "Actual sloped roof area (sq ft)",
        1400
      ],
      [
        "waste",
        "Material waste (%)",
        10
      ],
      [
        "price",
        "Material per sq ft ($)",
        3
      ],
      [
        "labor",
        "Labor per sq ft ($)",
        4
      ],
      [
        "extra",
        "Other quoted costs ($)",
        500
      ]
    ],
    "guide": "Separate material waste from installation labor. Include tear-off and disposal in other quoted costs."
  },
  {
    "slug": "roof-pitch-calculator",
    "title": "Roof Pitch Calculator",
    "unit": "degrees",
    "fields": [
      [
        "rise",
        "Vertical rise",
        6
      ],
      [
        "run",
        "Horizontal run (same unit)",
        12
      ]
    ],
    "guide": "Rise and run must use the same unit. This estimates angle, not structural suitability."
  },
  {
    "slug": "roof-area-calculator",
    "title": "Roof Area Calculator",
    "unit": "sq ft",
    "fields": [
      [
        "area",
        "Horizontal footprint (sq ft)",
        1200
      ],
      [
        "pitch",
        "Rise per 12 inches",
        6
      ]
    ],
    "guide": "For multiple roof planes, calculate each horizontal projection and pitch separately."
  },
  {
    "slug": "roof-shingle-calculator",
    "title": "Roof Shingle Calculator",
    "unit": "bundles",
    "fields": [
      [
        "area",
        "Sloped roof area (sq ft)",
        1400
      ],
      [
        "waste",
        "Waste (%)",
        10
      ],
      [
        "coverage",
        "Net coverage per bundle (sq ft)",
        33.33
      ]
    ],
    "guide": "Use the manufacturer’s installed coverage per bundle. Starter and ridge products may require separate quantities."
  },
  {
    "slug": "roofing-underlayment-calculator",
    "title": "Roofing Underlayment Calculator",
    "unit": "rolls",
    "fields": [
      [
        "area",
        "Sloped roof area (sq ft)",
        1400
      ],
      [
        "waste",
        "Waste (%)",
        10
      ],
      [
        "coverage",
        "Net coverage per roll after laps (sq ft)",
        400
      ]
    ],
    "guide": "Use effective coverage after required overlaps; check valleys and eaves separately."
  },
  {
    "slug": "siding-calculator",
    "title": "Siding Calculator",
    "unit": "packages",
    "fields": [
      [
        "area",
        "Net wall area (sq ft)",
        1000
      ],
      [
        "waste",
        "Waste (%)",
        10
      ],
      [
        "coverage",
        "Installed coverage per package (sq ft)",
        100
      ]
    ],
    "guide": "Measure walls and gables separately, deduct appropriate openings, and use installed rather than nominal coverage."
  },
  {
    "slug": "siding-cost-calculator",
    "title": "Siding Cost Calculator",
    "unit": "USD",
    "fields": [
      [
        "area",
        "Net wall area (sq ft)",
        1000
      ],
      [
        "waste",
        "Waste (%)",
        10
      ],
      [
        "price",
        "Material per sq ft ($)",
        4
      ],
      [
        "labor",
        "Labor per sq ft ($)",
        3
      ],
      [
        "extra",
        "Trim and other quoted costs ($)",
        500
      ]
    ],
    "guide": "Include trim, flashing and removal separately when excluded from the base rates."
  },
  {
    "slug": "gutter-calculator",
    "title": "Gutter Calculator",
    "unit": "sections",
    "fields": [
      [
        "length",
        "Total gutter run (ft)",
        100
      ],
      [
        "stock",
        "Stock section length (ft)",
        10
      ],
      [
        "waste",
        "Cutting allowance (%)",
        5
      ]
    ],
    "guide": "Estimate straight stock sections only; individual runs, joints, outlets and drainage sizing require separate checks."
  },
  {
    "slug": "exterior-painting-calculator",
    "title": "Exterior Painting Calculator",
    "unit": "gallons",
    "fields": [
      [
        "area",
        "Net exterior surface (sq ft)",
        1200
      ],
      [
        "coats",
        "Coats",
        2
      ],
      [
        "coverage",
        "Coverage per gallon (sq ft)",
        300
      ],
      [
        "waste",
        "Allowance (%)",
        10
      ]
    ],
    "guide": "Use product-specific coverage for the actual substrate. Account for texture and preparation separately."
  }
];
export function roofEstimate(slug,a){switch(slug){case "roofing-material-calculator":return a.area*Math.hypot(1,a.pitch/12)*(1+a.waste/100);
case "roofing-cost-calculator":return a.area*((1+a.waste/100)*a.price+a.labor)+a.extra;
case "roof-pitch-calculator":return Math.atan(a.rise/a.run)*180/Math.PI;
case "roof-area-calculator":return a.area*Math.hypot(1,a.pitch/12);
case "roof-shingle-calculator":return Math.ceil(a.area*(1+a.waste/100)/a.coverage);
case "roofing-underlayment-calculator":return Math.ceil(a.area*(1+a.waste/100)/a.coverage);
case "siding-calculator":{
  const packages=a.area*(1+a.waste/100)/a.coverage;
  const nearest=Math.round(packages);
  // Ignore floating-point noise at an integer purchasing boundary (e.g. unit conversion).
  return Number.isFinite(packages)&&nearest>0&&Math.abs(packages-nearest)<=4*Number.EPSILON*Math.abs(packages)?nearest:Math.ceil(packages);
}
case "siding-cost-calculator":return a.area*((1+a.waste/100)*a.price+a.labor)+a.extra;
case "gutter-calculator":return Math.ceil(a.length*(1+a.waste/100)/a.stock);
case "exterior-painting-calculator":return a.area*a.coats*(1+a.waste/100)/a.coverage;default:return NaN;}}
