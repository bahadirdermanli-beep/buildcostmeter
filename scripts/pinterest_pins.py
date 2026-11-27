import os, base64, io, textwrap
import requests
from PIL import Image, ImageDraw, ImageFont

api = "https://api.pinterest.com/v5"
token = os.environ.get("PINTEREST_ACCESS_TOKEN", "").strip()
if not token:
    raise SystemExit("PINTEREST_ACCESS_TOKEN missing or empty")
if any(c.isspace() for c in token) or token.startswith(("Bearer ", "\"", "\'")):
    raise SystemExit("Token format invalid: use raw access token only")
print("Access token present; checking Pinterest boards API.")
headers = {"Authorization": "Bearer " + token}
def check(r):
    if not r.ok:
        try:
            code = r.json().get("code")
        except ValueError:
            code = None
        safe_code = code if isinstance(code, int) else "unavailable"
        raise SystemExit(f"Pinterest API HTTP {r.status_code}; Pinterest error code: {safe_code}")
    return r.json()

boards = []
params = {"page_size": 100}
while True:
    data = check(requests.get(api+"/boards", headers=headers, params=params, timeout=30))
    boards.extend(data["items"])
    if not data.get("bookmark"):
        break
    params["bookmark"] = data["bookmark"]
board = next((b for b in boards if b["name"].strip().lower()=="drywall calculators"), None)
if not board:
    raise SystemExit("Drywall Calculators board not found")
link = "https://buildcostmeter.com/drywall-calculator/"
title = "How many drywall sheets do you need?"
im = Image.new("RGB", (1000,1500), "#142D43")
d = ImageDraw.Draw(im)
def font(n):
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", n)
d.text((70,80),"BuildCostMeter",font=font(52),fill="#F4A43A")
for i,line in enumerate(textwrap.wrap(title,22)):
    d.text((70,220+i*90),line,font=font(62),fill="white")
for x in range(100,900,200):
    d.rectangle((x,570,x+190,1050),outline="#F4A43A",width=5)
d.text((70,1120),"Area ÷ sheet area",font=font(58),fill="white")
d.text((70,1210),"Add waste allowance",font=font(48),fill="white")
d.text((70,1360),"buildcostmeter.com",font=font(48),fill="#F4A43A")
im.save("pinterest-pin.png")
if os.environ.get("PUBLISH") != "true":
    print("Preview generated; board found. No pin published.")
    raise SystemExit(0)
params = {"page_size":100}
while True:
    data=check(requests.get(api+"/boards/"+board["id"]+"/pins",headers=headers,params=params,timeout=30))
    if any(p.get("link")==link and p.get("title")==title for p in data["items"]):
        print("Matching pin already exists; skipped.")
        raise SystemExit(0)
    if not data.get("bookmark"):
        break
    params["bookmark"]=data["bookmark"]
buf=io.BytesIO()
im.save(buf,format="PNG")
pin=check(requests.post(api+"/pins",headers=headers,json={"board_id":board["id"],"title":title,"description":"Estimate drywall sheets from wall area, sheet size and waste allowance. Try the free BuildCostMeter calculator before buying materials.","link":link,"alt_text":"Drywall sheet estimation guide with panel illustration","media_source":{"source_type":"image_base64","content_type":"image/png","data":base64.b64encode(buf.getvalue()).decode()}},timeout=60))
print("Published pin ID:",pin["id"])
