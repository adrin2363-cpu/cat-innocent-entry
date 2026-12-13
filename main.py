# One Image: The Cat Is Innocent bounty entry; writes output/entry.png, entry.png and $MAKEFUN_OUTPUT_DIR/entry.png.
#!/usr/bin/env python3
"""Render the single frame for One Image: The Cat Is Innocent."""
from pathlib import Path
import os, struct
from PIL import Image, ImageDraw
W = H = 1024
INK=(55,43,37); CREAM=(249,231,194); FLOOR=(224,184,133); ORANGE=(239,139,49); STRIPE=(190,91,35); BLUE=(61,176,228); PALE=(190,231,239); GOLD=(255,186,38)

def render():
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im)
    def e(box,fill,outline=INK,width=10): d.ellipse(box,fill=fill,outline=outline,width=width)
    def ln(points,color=INK,width=9): d.line(points,fill=color,width=width,joint='curve')
    d.rectangle((0,0,1024,681),fill=CREAM); d.rectangle((0,682,1024,1024),fill=FLOOR); ln([(0,682),(1024,682)],width=8)
    # Curled tail, upright body and round head.
    e((178,531,451,839),ORANGE,width=14); e((212,617,397,806),FLOOR,width=0)
    e((191,403,580,853),ORANGE,width=15); e((221,110,557,456),ORANGE,width=15)
    d.polygon([(234,230),(222,103),(340,175)],fill=ORANGE,outline=INK); d.polygon([(447,175),(550,102),(539,236)],fill=ORANGE,outline=INK)
    ln([(235,225),(226,119),(325,179)]); ln([(459,179),(543,118),(536,224)])
    ln([(275,292),(300,310),(326,292)],width=11); ln([(421,292),(447,310),(474,292)],width=11)
    d.polygon([(365,325),(384,325),(375,340)],fill=(242,133,148),outline=INK); ln([(375,340),(375,354),(357,365)],width=7); ln([(375,354),(393,365)],width=7)
    for pts in [[(258,341),(330,350)],[(252,366),(326,365)],[(419,350),(493,341)],[(423,365),(500,366)]]: ln(pts,width=6)
    for pts in [[(296,177),(322,207),(344,214)],[(373,159),(377,197),(377,218)],[(454,177),(430,207),(408,214)],[(235,480),(287,506),(319,510)],[(527,486),(475,510),(447,513)]]: ln(pts,STRIPE,16)
    d.rounded_rectangle((263,643,369,817),radius=48,fill=ORANGE,outline=INK,width=12); d.rounded_rectangle((381,643,490,817),radius=48,fill=ORANGE,outline=INK,width=12)
    e((249,763,381,839),BLUE,width=9); e((370,763,503,839),ORANGE,width=9); e((286,48,502,111),None,GOLD,15)
    # Glass bowl tipped on its side, rim, shine, and spreading blue puddle.
    e((700,548,931,777),PALE,width=13); e((675,584,749,740),(222,246,243),width=12); e((670,579,744,744),None,(70,128,143),12); ln([(757,587),(785,609),(813,639)],(255,255,255),12)
    d.polygon([(683,723),(728,707),(779,727),(813,748),(773,774),(720,786),(662,779),(609,793),(551,780),(518,753),(540,733),(590,742),(634,720)],fill=BLUE); ln([(540,753),(594,760),(650,744)],(143,225,246),8)
    # Unhurt upright goldfish gives the cat an accusing look.
    e((716,701,824,764),(248,153,47),width=9); d.polygon([(724,730),(680,696),(682,755)],fill=(248,153,47),outline=INK); e((778,711,798,731),(255,255,255),width=4); e((786,716,795,727),INK,INK,1); ln([(806,739),(823,735)],width=5)
    # Four toes and oval pad, alternating print orientation and decreasing size.
    def paw(cx,cy,s,flip):
        e((cx-20*s,cy-15*s,cx+20*s,cy+15*s),BLUE,BLUE,1)
        for dx,dy in [(-23,-23),(-8,-32),(10,-32),(25,-22)]:
            dx=-dx if flip else dx; r=8*s; e((cx+(dx-r)*s,cy+(dy-r)*s,cx+(dx+r)*s,cy+(dy+r)*s),BLUE,BLUE,1)
    for p in [(750,800,1.08,0),(700,835,1.0,1),(640,860,.92,0),(575,884,.88,1),(510,900,.84,0),(452,892,.80,1),(402,874,.76,0)]: paw(*p)
    return im

def valid(path):
    try:
        with open(path,'rb') as f: b=f.read(24)
        return len(b)==24 and b[:8]==b'\x89PNG\r\n\x1a\n' and b[12:16]==b'IHDR' and struct.unpack('>II',b[16:24])==(W,H)
    except OSError: return False

def write_or_verify(image,path):
    try:
        Path(path).parent.mkdir(parents=True,exist_ok=True); image.save(path,format='PNG')
    except Exception as exc:
        if valid(path): return
        raise RuntimeError(f'failed to write or verify {path}') from exc

def main():
    image=render(); grader=os.environ.get('MAKEFUN_OUTPUT_DIR') or '/output'
    for target in ('output/entry.png','entry.png',os.path.join(grader,'entry.png')): write_or_verify(image,target)
    print('1024x1024')
if __name__=='__main__': main()
