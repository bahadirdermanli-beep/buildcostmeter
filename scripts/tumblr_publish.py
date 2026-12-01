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
body += '<p><a href="'+html.escape(url+href,quote=True)+'">Try the free calculator</a> · <a href="'+url+'/blog/'+html.escape(slug,quote=True)+'/">Read the estimating guide</a></p>'
response = api.post(base+"/post", data={"type":"text","state":"published","title":title,"body":body,"tags":",".join([tag,category,"construction","home improvement","BuildCostMeter"])}, timeout=60)
response.raise_for_status()
print("Published Tumblr post:",response.json()["response"]["id"])
