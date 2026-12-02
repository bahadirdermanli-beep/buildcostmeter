"""Import official BLS OEWS state workbook, preserving suppressed values."""
import argparse
import json
from pathlib import Path
from openpyxl import load_workbook

TRADES = {"47-2111":"Electricians","47-2152":"Plumbers and pipefitters","47-2031":"Carpenters","47-2141":"Painters","47-2051":"Cement masons","47-2081":"Drywall installers","47-2181":"Roofers","47-2044":"Tile and stone setters","47-2061":"Construction laborers","47-2131":"Floor, ceiling and wall insulation workers"}
STATES = set("AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split())
def number(v):
    try:
        n=float(v)
        return n if 0<n<10000 else None
    except (ValueError,TypeError):
        return None
def main():
    p=argparse.ArgumentParser()
    p.add_argument("workbook")
    p.add_argument("--period",required=True)
    p.add_argument("--output",default="src/data/bls-wages.json")
    args=p.parse_args()
    wb=load_workbook(args.workbook,read_only=True,data_only=True)
    records={}
    for ws in wb.worksheets:
        it=ws.values
        header=[str(x).strip().upper() for x in next(it,[])]
        required={"PRIM_STATE","OCC_CODE","H_MEDIAN","H_MEAN","AREA_TYPE"}
        if not required.issubset(header): continue
        for row in it:
            d=dict(zip(header,row))
            state=str(d["PRIM_STATE"]).strip()
            code=str(d["OCC_CODE"]).strip()
            if state not in STATES or code not in TRADES or str(d["AREA_TYPE"]).strip() not in ("2","2.0"): continue
            if (state,code) in records: raise ValueError("Duplicate state occupation")
            records[state,code]={"state":state,"code":code,"median":number(d["H_MEDIAN"]),"mean":number(d["H_MEAN"])}
    if len(records)<400: raise ValueError("Insufficient state occupation coverage; check official workbook format")
    data={"period":args.period,"source":"https://www.bls.gov/oes/tables.htm","trades":TRADES,"records":[records.get((s,c),{"state":s,"code":c,"median":None,"mean":None}) for s in sorted(STATES) for c in TRADES]}
    target=Path(args.output)
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(json.dumps(data,indent=2)+"\n")
    print(f"Imported {len(records)} source rows; {sum(r['median'] is not None for r in data['records'])} published medians")
if __name__=="__main__": main()
