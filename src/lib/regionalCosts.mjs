// BEA SARPP 2024, released February 19, 2026; FRED table 233639. Consumer price proxies, not construction prices or wages.
export const regions=[
  {
    "name": "Alabama",
    "goods": 96.399,
    "services": 96.711
  },
  {
    "name": "Alaska",
    "goods": 106.319,
    "services": 102.208
  },
  {
    "name": "Arizona",
    "goods": 95.361,
    "services": 102.808
  },
  {
    "name": "Arkansas",
    "goods": 93.597,
    "services": 95.312
  },
  {
    "name": "California",
    "goods": 106.098,
    "services": 102.591
  },
  {
    "name": "Colorado",
    "goods": 98.727,
    "services": 99.613
  },
  {
    "name": "Connecticut",
    "goods": 97.33,
    "services": 102.658
  },
  {
    "name": "Delaware",
    "goods": 96.155,
    "services": 101.235
  },
  {
    "name": "District of Columbia",
    "goods": 106.502,
    "services": 102.964
  },
  {
    "name": "Florida",
    "goods": 98.059,
    "services": 101.324
  },
  {
    "name": "Georgia",
    "goods": 98.929,
    "services": 97.343
  },
  {
    "name": "Hawaii",
    "goods": 111.562,
    "services": 102.898
  },
  {
    "name": "Idaho",
    "goods": 96.311,
    "services": 99.015
  },
  {
    "name": "Illinois",
    "goods": 103.832,
    "services": 100.156
  },
  {
    "name": "Indiana",
    "goods": 95.509,
    "services": 99.145
  },
  {
    "name": "Iowa",
    "goods": 93.73,
    "services": 92.927
  },
  {
    "name": "Kansas",
    "goods": 94.027,
    "services": 93.816
  },
  {
    "name": "Kentucky",
    "goods": 95.967,
    "services": 97.25
  },
  {
    "name": "Louisiana",
    "goods": 93.7,
    "services": 95.706
  },
  {
    "name": "Maine",
    "goods": 97.171,
    "services": 103.191
  },
  {
    "name": "Maryland",
    "goods": 102.524,
    "services": 101.596
  },
  {
    "name": "Massachusetts",
    "goods": 98.82,
    "services": 102.852
  },
  {
    "name": "Michigan",
    "goods": 95.993,
    "services": 100.933
  },
  {
    "name": "Minnesota",
    "goods": 100.519,
    "services": 100.213
  },
  {
    "name": "Mississippi",
    "goods": 96.219,
    "services": 96.09
  },
  {
    "name": "Missouri",
    "goods": 96.299,
    "services": 95.169
  },
  {
    "name": "Montana",
    "goods": 96.006,
    "services": 98.715
  },
  {
    "name": "Nebraska",
    "goods": 94.101,
    "services": 92.98
  },
  {
    "name": "Nevada",
    "goods": 96.271,
    "services": 98.744
  },
  {
    "name": "New Hampshire",
    "goods": 98.578,
    "services": 103.879
  },
  {
    "name": "New Jersey",
    "goods": 107.066,
    "services": 103.529
  },
  {
    "name": "New Mexico",
    "goods": 96.144,
    "services": 98.54
  },
  {
    "name": "New York",
    "goods": 107.254,
    "services": 104.067
  },
  {
    "name": "North Carolina",
    "goods": 96.621,
    "services": 98.186
  },
  {
    "name": "North Dakota",
    "goods": 95.701,
    "services": 91.158
  },
  {
    "name": "Ohio",
    "goods": 93.67,
    "services": 98.947
  },
  {
    "name": "Oklahoma",
    "goods": 93.778,
    "services": 95.458
  },
  {
    "name": "Oregon",
    "goods": 105.261,
    "services": 100.298
  },
  {
    "name": "Pennsylvania",
    "goods": 99.357,
    "services": 99.762
  },
  {
    "name": "Rhode Island",
    "goods": 97.165,
    "services": 102.84
  },
  {
    "name": "South Carolina",
    "goods": 96.339,
    "services": 98.284
  },
  {
    "name": "South Dakota",
    "goods": 95.473,
    "services": 91.899
  },
  {
    "name": "Tennessee",
    "goods": 96.247,
    "services": 95.142
  },
  {
    "name": "Texas",
    "goods": 98.083,
    "services": 97.081
  },
  {
    "name": "Utah",
    "goods": 96.446,
    "services": 98.959
  },
  {
    "name": "Vermont",
    "goods": 97.274,
    "services": 101.586
  },
  {
    "name": "Virginia",
    "goods": 100.368,
    "services": 100.233
  },
  {
    "name": "Washington",
    "goods": 104.359,
    "services": 103.873
  },
  {
    "name": "West Virginia",
    "goods": 96.539,
    "services": 99.94
  },
  {
    "name": "Wisconsin",
    "goods": 94.31,
    "services": 99.501
  },
  {
    "name": "Wyoming",
    "goods": 95.368,
    "services": 100.428
  }
];
export const baseline={goods:99.6,services:100.1}; // rounded US category values
export function regionalEstimate(material,labor,region){if(!regions.includes(region)||![material,labor].every(v=>Number.isFinite(v)&&v>=0&&v<=1e9))throw new RangeError('Invalid estimate');return {material:material*region.goods/baseline.goods,labor:labor*region.services/baseline.services};}
