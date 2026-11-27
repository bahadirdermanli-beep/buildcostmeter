import os, json, subprocess, datetime, textwrap
from PIL import Image, ImageDraw, ImageFont
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

raw=subprocess.check_output(["node","--input-type=module","-e","import {articles} from './src/lib/blogArticles.mjs'; console.log(JSON.stringify(articles))"])
articles=json.loads(raw)
day=datetime.date.today().toordinal()
slug,title,category,href,method,example,check=articles[(day+1)%len(articles)]
fontpath="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
boldpath="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def slide(i,heading,body):
    im=Image.new("RGB",(1080,1920),"#142D43")
    d=ImageDraw.Draw(im)
    d.text((90,150),"BuildCostMeter",font=ImageFont.truetype(boldpath,60),fill="#F4A43A")
    d.rectangle((90,260,990,270),fill="#F4A43A")
    y=390
    for line in textwrap.wrap(heading,19):
        d.text((90,y),line,font=ImageFont.truetype(boldpath,76),fill="white"); y+=96
    y+=65
    for line in textwrap.wrap(body,29):
        d.text((90,y),line,font=ImageFont.truetype(fontpath,49),fill="white"); y+=68
    d.text((90,1570),"Free calculator",font=ImageFont.truetype(boldpath,48),fill="#F4A43A")
    d.text((90,1650),"buildcostmeter.com",font=ImageFont.truetype(fontpath,48),fill="white")
    im.save(f"slide{i}.png")
slide(0,title,category+" project planning")
slide(1,"How to estimate",method)
slide(2,"Worked example",example)
slide(3,"Before you buy",check)
for i in range(4):
    subprocess.run(["ffmpeg","-y","-loop","1","-i",f"slide{i}.png","-t","9","-r","30","-c:v","libx264","-pix_fmt","yuv420p",f"part{i}.mp4"],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
with open("concat.txt","w") as f:
    for i in range(4): f.write(f"file 'part{i}.mp4'\n")
subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i","concat.txt","-c","copy","short.mp4"],check=True)
if os.getenv("UPLOAD")=="true":
    creds=Credentials(None,refresh_token=os.environ["YOUTUBE_REFRESH_TOKEN"],token_uri="https://oauth2.googleapis.com/token",client_id=os.environ["YOUTUBE_CLIENT_ID"],client_secret=os.environ["YOUTUBE_CLIENT_SECRET"],scopes=["https://www.googleapis.com/auth/youtube.upload"])
    api=build("youtube","v3",credentials=creds)
    result=api.videos().insert(part="snippet,status",body={"snippet":{"title":title[:85]+" #Shorts","description":method+"\n\n"+example+"\n\nhttps://buildcostmeter.com"+href+"\n\n#Shorts #HomeImprovement","categoryId":"26"},"status":{"privacyStatus":"public","selfDeclaredMadeForKids":False}},media_body=MediaFileUpload("short.mp4",resumable=True)).execute()
    print("Uploaded video:",result["id"],"Visibility:",result.get("status",{}).get("privacyStatus","unknown"))
