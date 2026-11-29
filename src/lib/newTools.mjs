export const newTools=[
  {
    "slug": "paint-calculator",
    "title": "Paint Calculator",
    "category": "Paint & Wall Covering",
    "unit": "gallons",
    "fields": [
      [
        "area",
        "Paintable area",
        400
      ],
      [
        "coats",
        "Coats",
        2
      ],
      [
        "coverage",
        "Coverage per gallon",
        350
      ],
      [
        "waste",
        "Extra allowance (%)",
        10
      ]
    ],
    "expr": "area*coats*(1+waste/100)/coverage",
    "guide": "Measure net wall area, excluding openings only where paint is not applied. Use the product's coverage for one coat. Round up to available can sizes."
  },
  {
    "slug": "paint-cost-calculator",
    "title": "Paint Cost Calculator",
    "category": "Paint & Wall Covering",
    "unit": "USD",
    "fields": [
      [
        "area",
        "Paintable area",
        400
      ],
      [
        "coats",
        "Coats",
        2
      ],
      [
        "coverage",
        "Coverage per gallon",
        350
      ],
      [
        "price",
        "Price per gallon ($)",
        40
      ],
      [
        "labor",
        "Labor per area unit ($)",
        2
      ]
    ],
    "expr": "Math.ceil(area*coats/coverage)*price+area*labor",
    "guide": "Separate paint purchases from labor. Enter a labor rate for the complete specified coating system, not a per-coat rate."
  },
  {
    "slug": "primer-calculator",
    "title": "Primer Calculator",
    "category": "Paint & Wall Covering",
    "unit": "gallons",
    "fields": [
      [
        "area",
        "Surface area",
        400
      ],
      [
        "coats",
        "Primer coats",
        1
      ],
      [
        "coverage",
        "Coverage per gallon",
        300
      ],
      [
        "waste",
        "Extra allowance (%)",
        10
      ]
    ],
    "expr": "area*coats*(1+waste/100)/coverage",
    "guide": "Porous surfaces can reduce coverage. Follow the primer manufacturer's substrate preparation and coverage instructions."
  },
  {
    "slug": "wallpaper-calculator",
    "title": "Wallpaper Calculator",
    "category": "Paint & Wall Covering",
    "unit": "rolls",
    "fields": [
      [
        "area",
        "Wall area",
        400
      ],
      [
        "coverage",
        "Usable coverage per roll",
        50
      ],
      [
        "waste",
        "Pattern and cutting allowance (%)",
        15
      ]
    ],
    "expr": "Math.ceil(area*(1+waste/100)/coverage)",
    "guide": "Use usable roll coverage after pattern matching. Verify individual strip lengths, repeats and dye lots before ordering."
  },
  {
    "slug": "wallpaper-cost-calculator",
    "title": "Wallpaper Cost Calculator",
    "category": "Paint & Wall Covering",
    "unit": "USD",
    "fields": [
      [
        "area",
        "Wall area",
        400
      ],
      [
        "coverage",
        "Usable coverage per roll",
        50
      ],
      [
        "waste",
        "Allowance (%)",
        15
      ],
      [
        "price",
        "Price per roll ($)",
        45
      ],
      [
        "labor",
        "Labor per area unit ($)",
        3
      ]
    ],
    "expr": "Math.ceil(area*(1+waste/100)/coverage)*price+area*labor",
    "guide": "Include removal, wall preparation and adhesive separately if they are not included in your installer quote."
  },
  {
    "slug": "wall-panel-calculator",
    "title": "Wall Panel Calculator",
    "category": "Paint & Wall Covering",
    "unit": "panels",
    "fields": [
      [
        "area",
        "Wall area",
        400
      ],
      [
        "coverage",
        "Usable area per panel",
        16
      ],
      [
        "waste",
        "Cutting allowance (%)",
        10
      ]
    ],
    "expr": "Math.ceil(area*(1+waste/100)/coverage)",
    "guide": "Use installed coverage rather than nominal panel dimensions. Check seam layout and edge trims."
  },
  {
    "slug": "ceiling-paint-calculator",
    "title": "Ceiling Paint Calculator",
    "category": "Paint & Wall Covering",
    "unit": "gallons",
    "fields": [
      [
        "area",
        "Ceiling area",
        200
      ],
      [
        "coats",
        "Coats",
        2
      ],
      [
        "coverage",
        "Coverage per gallon",
        350
      ],
      [
        "waste",
        "Extra allowance (%)",
        10
      ]
    ],
    "expr": "area*coats*(1+waste/100)/coverage",
    "guide": "Measure each ceiling separately, including slopes using actual surface dimensions. Textured ceilings may need different coverage."
  },
  {
    "slug": "paint-coverage-calculator",
    "title": "Paint Coverage Calculator",
    "category": "Paint & Wall Covering",
    "unit": "area",
    "fields": [
      [
        "volume",
        "Available paint (gallons)",
        2
      ],
      [
        "coverage",
        "Coverage per gallon",
        350
      ],
      [
        "coats",
        "Coats",
        2
      ]
    ],
    "expr": "volume*coverage/coats",
    "guide": "This estimates the surface area that available paint can cover. Actual coverage depends on substrate, application and product."
  }
];
