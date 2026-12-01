import os, json, subprocess, datetime, html
from requests_oauthlib import OAuth1Session

blog = "buildcostmeter.tumblr.com"
articles = json.loads(subprocess.check_output(["node","--input-type=module","-e","import {articles} from './src/lib/blogArticles.mjs'; console.log(JSON.stringify(articles))"], text=True))
day = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).date()
slug,title,category,href,method,example,check = articles[day.toordinal()%len(articles)]
api = OAuth1Session(os.environ["TUMBLR_CONSUMER_KEY"], client_secret=os.environ["TUMBLR_CONSUMER_SECRET"], resource_owner_key=os.environ["TUMBLR_OAUTH_TOKEN"], resource_owner_secret=os.environ["TUMBLR_OAUTH_TOKEN_SECRET"])
base = "https://api.tumblr.com/v2/blog/"+blog
tag = "bcm-"+day.isoformat()
response = api.get(base+"/posts", params={"tag":tag,"limit":1}, timeout=30)
response.raise_for_status()
if response.json()["response"]["posts"]:
    print("Already published today")
    raise SystemExit(0)
url = "https://buildcostmeter.com"
body = "".join("<p>"+html.escape(t)+"</p>" for t in [method,example,check])
body += '<p><a href="https://buildcostmeter.com/">BuildCostMeter – Free Construction Calculators</a></p>'
body += '<p><a href="'+html.escape(url+href,quote=True)+'">Try the free calculator</a> · <a href="'+url+'/blog/'+html.escape(slug,quote=True)+'/">Read the estimating guide</a></p>'
# Render the site's existing article-specific technical illustration as a branded PNG.
covers = json.loads(subprocess.check_output(["node","--input-type=module","-e","import {covers} from './src/lib/blogCovers.mjs'; console.log(JSON.stringify(covers))"], text=True))
import cairosvg
import textwrap
lines = textwrap.wrap(title, width=32)
heading = "".join(f'<text x="60" y="{130+i*48}" font-size="38" font-weight="bold" fill="white">{html.escape(line)}</text>' for i,line in enumerate(lines))
diagram_y = max(270, 145+len(lines)*48)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#142d43"/><g font-family="DejaVu Sans"><text x="60" y="65" font-size="32" font-weight="bold" fill="#f4a43a">BuildCostMeter</text>{heading}<g transform="translate(240 {diagram_y}) scale(2.25)"><path d="{html.escape(covers.get(slug) or "M35 25H285V135H35Z M35 80H285",quote=True)}" fill="none" stroke="#d4e5ef" stroke-width="2"/><path d="M30 148H290 M30 142V154 M290 142V154" stroke="#f4a43a" stroke-width="2"/></g><text x="60" y="830" font-size="28" fill="#f4a43a">Measure. Estimate. Build.</text><text x="60" y="870" font-size="25" fill="white">buildcostmeter.com</text></g></svg>'
cairosvg.svg2png(bytestring=svg.encode(), write_to="tumblr-cover.png")
# Legacy photo endpoint accepts multipart data with a caption and links.
with open("tumblr-cover.png","rb") as cover:
    response = api.post(base+"/post", data={"type":"photo","state":"published","caption":"<h2>"+html.escape(title)+"</h2>"+body,"link":url+href,"tags":",".join([tag,category,"construction","home improvement","BuildCostMeter"])}, files={"data":("tumblr-cover.png",cover,"image/png")}, timeout=90)
response.raise_for_status()
print("Published Tumblr post:",response.json()["response"]["id"])
