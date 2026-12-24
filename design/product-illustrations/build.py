# Generates the product illustration SVGs (flat style matching the Accounting artwork).
import math, os
BG="#f8fafc"; CIR="#f8fafc"; PAPER="#ffffff"; PSH="#dfe5ee"; TEAL="#3dab91"; TEALL="#3fd0bf"; TEALD="#2e8a75"
CORAL="#ee5b49"; CORALD="#d44636"; INK="#382e2c"; INK2="#756b6a"; GOLD="#f4c33a"; GOLDL="#f4d352"; GOLDD="#dba21f"
SCR="#cdfefa"; GRAY="#cfcac0"; GRAYL="#e6e3da"; WOOD="#e0b25f"; WOODD="#c99641"; BOX="#e3a85a"; BOXD="#c98c3f"
FONT="font-family=\"Segoe UI, Arial, sans-serif\" font-weight=\"700\""

def wrap(body, cx=330, cy=300, r=215):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 540" width="600" height="540"><rect width="600" height="540" fill="{BG}"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{CIR}"/>{body}</svg>'

def coin(cx,cy,rx=46,ry=16,h=13):
    return (f'<ellipse cx="{cx}" cy="{cy+h}" rx="{rx}" ry="{ry}" fill="{GOLDD}"/><rect x="{cx-rx}" y="{cy}" width="{2*rx}" height="{h}" fill="{GOLDD}"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{GOLDL}"/><ellipse cx="{cx}" cy="{cy}" rx="{rx*0.68}" ry="{ry*0.62}" fill="none" stroke="{GOLD}" stroke-width="3"/>')
def stack(cx,cy,n,**k):
    return "".join(coin(cx,cy-i*13,**k) for i in range(n-1,-1,-1))
def face_coin(cx,cy,r=36,sym="₹"):
    return (f'<circle cx="{cx}" cy="{cy+6}" r="{r}" fill="{GOLDD}"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{GOLDL}"/><circle cx="{cx}" cy="{cy}" r="{r*0.74}" fill="none" stroke="{GOLD}" stroke-width="4"/>'
            f'<text x="{cx}" y="{cy+r*0.33}" text-anchor="middle" font-size="{r*0.95}" fill="{GOLDD}" {FONT}>{sym}</text>')
def lines(x,y,w,n,gap=18,th=8,col=GRAY,last=0.6):
    out=""
    for i in range(n):
        ww=w*(last if i==n-1 else 1)
        out+=f'<rect x="{x}" y="{y+i*gap}" width="{ww}" height="{th}" rx="{th/2}" fill="{col}"/>'
    return out
def paper(x,y,w,h,rot=0,extra="",shadow=True):
    sh=f'<rect x="{x+9}" y="{y+9}" width="{w}" height="{h}" rx="8" fill="{PSH}"/>' if shadow else ""
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})">{sh}<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{PAPER}"/><g transform="translate({x} {y})">{extra}</g></g>'
def pen(x,y,rot):
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="0" y="-9" width="150" height="18" rx="9" fill="{CORAL}"/><rect x="0" y="-9" width="26" height="18" rx="6" fill="{INK}"/>'
            f'<polygon points="150,-9 190,0 150,9" fill="{PSH}"/><polygon points="176,-3 190,0 176,3" fill="{INK}"/></g>')
def person(cx,cy,r,col,skin="#f2c9a6"):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{skin}"/><path d="M{cx-r*1.5} {cy+r*2.6} a{r*1.5} {r*1.5} 0 0 1 {r*3} 0z" fill="{col}"/>'

S={}
# ---------------- GST
inv = (f'<rect x="22" y="22" width="92" height="30" rx="8" fill="{CORAL}"/><text x="68" y="45" text-anchor="middle" font-size="21" fill="#fff" {FONT}>GST</text>'
       f'{lines(22,74,150,2,14,7)}<rect x="22" y="118" width="226" height="24" rx="5" fill="{GRAYL}"/>'
       + "".join(f'<rect x="32" y="{154+i*34}" width="{60+((i*37)%50)}" height="8" rx="4" fill="{GRAY}"/><rect x="190" y="{154+i*34}" width="48" height="8" rx="4" fill="{GRAY}"/>' for i in range(4))
       + f'<rect x="150" y="296" width="98" height="40" rx="8" fill="{TEAL}"/><rect x="164" y="311" width="70" height="10" rx="5" fill="{SCR}"/>')
pct = (f'<g transform="translate(445 150)"><circle cx="5" cy="7" r="64" fill="{CORALD}"/><circle r="64" fill="{CORAL}"/>'
       f'<circle cx="-22" cy="-22" r="12" fill="none" stroke="#fff" stroke-width="9"/><circle cx="22" cy="22" r="12" fill="none" stroke="#fff" stroke-width="9"/>'
       f'<line x1="30" y1="-32" x2="-30" y2="32" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>')
seal = (f'<g transform="translate(160 410)"><circle cx="4" cy="6" r="44" fill="{TEALD}"/><circle r="44" fill="{TEAL}"/><circle r="32" fill="none" stroke="{TEALL}" stroke-width="4"/>'
        f'<path d="M-16 2 L-5 13 L17 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>')
S["gst"]=wrap(paper(120,60,260,370,-4,inv)+pct+seal+stack(470,440,3)+face_coin(455,345,38))

# ---------------- TDS
cal = (f'<g transform="rotate(-5 140 160)"><rect x="76" y="86" width="170" height="170" rx="10" fill="{PSH}" transform="translate(8 8)"/><rect x="76" y="86" width="170" height="170" rx="10" fill="{PAPER}"/>'
       f'<path d="M76 96 a10 10 0 0 1 10 -10 h150 a10 10 0 0 1 10 10 v32 h-170z" fill="{CORAL}"/><circle cx="116" cy="86" r="7" fill="{INK}"/><circle cx="206" cy="86" r="7" fill="{INK}"/>'
       + "".join(f'<circle cx="{100+c*30}" cy="{152+r*30}" r="7" fill="{GRAY if (r,c) != (1,3) else TEAL}"/>' for r in range(3) for c in range(5))
       + f'<circle cx="190" cy="182" r="16" fill="none" stroke="{TEAL}" stroke-width="5"/></g>')
note = (f'<g transform="rotate(-8 330 300)"><rect x="196" y="258" width="300" height="150" rx="10" fill="{TEALD}" transform="translate(8 9)"/><rect x="196" y="258" width="300" height="150" rx="10" fill="{TEAL}"/>'
        f'<rect x="210" y="272" width="272" height="122" rx="6" fill="none" stroke="{TEALL}" stroke-width="3"/><circle cx="346" cy="333" r="38" fill="{TEALL}"/>'
        f'<text x="346" y="348" text-anchor="middle" font-size="42" fill="{TEALD}" {FONT}>₹</text><circle cx="232" cy="296" r="8" fill="{TEALL}"/><circle cx="460" cy="370" r="8" fill="{TEALL}"/></g>')
scis = (f'<g transform="translate(430 175) rotate(-14)">'
        f'<path d="M-140 18 L10 -6 L10 8 Z" fill="{GRAY}"/><path d="M-140 -18 L10 -8 L10 6 Z" fill="{INK2}"/>'
        f'<line x1="0" y1="0" x2="72" y2="-24" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><line x1="0" y1="0" x2="72" y2="24" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
        f'<circle cx="96" cy="-32" r="26" fill="none" stroke="{CORAL}" stroke-width="13"/><circle cx="96" cy="32" r="26" fill="none" stroke="{CORAL}" stroke-width="13"/>'
        f'<circle cx="0" cy="0" r="9" fill="{CORALD}"/></g>')
cut = (f'<g transform="translate(428 392) rotate(18)"><rect x="-44" y="-30" width="88" height="60" rx="8" fill="{TEALD}" transform="translate(5 6)"/><rect x="-44" y="-30" width="88" height="60" rx="8" fill="{TEAL}"/>'
       f'<circle cx="-12" cy="-8" r="6" fill="none" stroke="#fff" stroke-width="5"/><circle cx="12" cy="10" r="6" fill="none" stroke="#fff" stroke-width="5"/><line x1="16" y1="-14" x2="-16" y2="16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>')
S["tds"]=wrap(cal+note+scis+cut+stack(150,440,3,rx=42,ry=15)+face_coin(255,455,28))

# ---------------- DSC Signature
doc = (f'<rect x="30" y="28" width="120" height="14" rx="7" fill="{TEAL}"/>{lines(30,62,200,3,18,8)}<rect x="30" y="130" width="236" height="70" rx="6" fill="{GRAYL}"/>{lines(44,146,150,3,16,7,GRAY)}'
       f'<path d="M34 300 c18 -40 28 -30 30 -4 s16 30 32 -18 s12 22 34 14 s20 -34 30 -8 s22 12 38 -6" fill="none" stroke="{CORAL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
       f'<line x1="30" y1="318" x2="262" y2="318" stroke="{INK2}" stroke-width="4" stroke-linecap="round"/>')
usb = (f'<g transform="translate(395 135) rotate(24)"><rect x="-70" y="-30" width="170" height="76" rx="14" fill="{INK}" transform="translate(6 8)" opacity=".25"/>'
       f'<rect x="-70" y="-14" width="36" height="44" rx="4" fill="{GRAY}"/><rect x="-64" y="-6" width="9" height="12" rx="2" fill="{INK2}"/><rect x="-64" y="14" width="9" height="10" rx="2" fill="{INK2}"/>'
       f'<rect x="-40" y="-34" width="140" height="76" rx="16" fill="{INK}"/><rect x="-24" y="-22" width="34" height="10" rx="5" fill="{TEALL}"/><circle cx="62" cy="4" r="16" fill="{INK2}"/><circle cx="62" cy="4" r="6" fill="{INK}"/></g>')
rib = (f'<g transform="translate(405 395)"><polygon points="-30,30 -6,86 10,60 32,84 22,26" fill="{CORAL}"/><circle cx="3" cy="6" r="54" fill="{GOLDD}"/><circle r="54" fill="{GOLDL}"/><circle r="40" fill="none" stroke="{GOLD}" stroke-width="5"/>'
       f'<polygon points="0,-24 7,-8 24,-6 11,5 15,22 0,13 -15,22 -11,5 -24,-6 -7,-8" fill="{GOLDD}"/></g>')
S["dsc-signature"]=wrap(paper(90,70,296,356,-5,doc)+pen(120,420,-22)+usb+rib)

# ---------------- Office Management
mon = (f'<rect x="156" y="92" width="300" height="210" rx="14" fill="{INK}" transform="translate(8 9)" opacity=".2"/><rect x="156" y="92" width="300" height="210" rx="14" fill="{INK}"/><rect x="170" y="106" width="272" height="170" rx="6" fill="{SCR}"/>'
       f'<rect x="184" y="120" width="96" height="70" rx="5" fill="{PAPER}"/><rect x="194" y="166" width="14" height="14" fill="{TEAL}"/><rect x="214" y="150" width="14" height="30" fill="{INK}"/><rect x="234" y="158" width="14" height="22" fill="{TEAL}"/><rect x="254" y="138" width="14" height="42" fill="{CORAL}"/>'
       f'<circle cx="352" cy="156" r="34" fill="{TEAL}"/><path d="M352 156 L352 122 A34 34 0 0 1 384 168z" fill="{CORAL}"/>{lines(184,206,100,3,16,7,"#9fded6")}{lines(300,214,130,3,16,7,"#9fded6")}'
       f'<circle cx="306" cy="289" r="4" fill="{INK2}"/><rect x="288" y="302" width="36" height="46" fill="{INK2}"/><rect x="236" y="342" width="140" height="14" rx="7" fill="{INK2}"/>')
desk = f'<rect x="36" y="356" width="528" height="26" rx="8" fill="{WOOD}"/><rect x="36" y="372" width="528" height="10" rx="5" fill="{WOODD}"/>'
notes = (f'<g transform="rotate(-8 90 150)"><rect x="64" y="122" width="64" height="64" fill="{GOLDL}" transform="translate(5 5)" opacity=".4"/><rect x="64" y="122" width="64" height="64" fill="{GOLDL}"/>{lines(74,140,44,3,13,5,GOLDD)}</g>'
         f'<g transform="rotate(7 150 215)"><rect x="112" y="190" width="58" height="58" fill="{TEALL}"/>{lines(121,206,40,3,12,5,TEALD)}</g>')
mug = (f'<rect x="76" y="318" width="52" height="40" rx="6" fill="{CORAL}"/><path d="M128 328 h12 a10 10 0 0 1 0 20 h-12" fill="none" stroke="{CORAL}" stroke-width="8"/>'
       f'<path d="M92 306 c-8 -10 8 -14 0 -24 M110 306 c-8 -10 8 -14 0 -24" fill="none" stroke="{GRAY}" stroke-width="5" stroke-linecap="round"/>')
plant = (f'<path d="M480 356 l-8 -62 h82 l-8 62z" fill="{CORAL}"/><rect x="468" y="286" width="98" height="14" rx="5" fill="{CORALD}"/>'
         f'<ellipse cx="500" cy="238" rx="16" ry="46" fill="{TEAL}" transform="rotate(-24 500 280)"/><ellipse cx="524" cy="224" rx="16" ry="54" fill="{TEALL}"/><ellipse cx="548" cy="244" rx="16" ry="46" fill="{TEALD}" transform="rotate(24 548 284)"/>')
S["office-management"]=wrap(notes+mon+desk+mug+plant)

# ---------------- Payroll & HR
idc = (f'<g transform="rotate(-7 175 250)"><rect x="70" y="100" width="210" height="290" rx="16" fill="{PSH}" transform="translate(9 9)"/><rect x="70" y="100" width="210" height="290" rx="16" fill="{PAPER}"/>'
       f'<path d="M70 116 a16 16 0 0 1 16 -16 h178 a16 16 0 0 1 16 16 v70 h-210z" fill="{TEAL}"/><rect x="150" y="112" width="50" height="10" rx="5" fill="{TEALD}"/>'
       f'<circle cx="175" cy="196" r="52" fill="{PAPER}"/><circle cx="175" cy="196" r="44" fill="{TEALL}"/><circle cx="175" cy="182" r="17" fill="#f2c9a6"/><path d="M143 226 a32 30 0 0 1 64 0z" fill="{INK}"/>'
       f'<rect x="108" y="270" width="134" height="12" rx="6" fill="{INK}"/>{lines(112,298,126,2,16,7)}<rect x="112" y="340" width="60" height="22" rx="11" fill="{CORAL}"/></g>')
slip = (f'<rect x="235" y="60" width="262" height="340" rx="10" fill="{PSH}" transform="rotate(6 366 230) translate(9 9)"/><g transform="rotate(6 366 230)"><rect x="235" y="60" width="262" height="340" rx="10" fill="{PAPER}"/>'
        f'<rect x="253" y="80" width="100" height="14" rx="7" fill="{CORAL}"/>{lines(253,108,150,2,14,7)}<rect x="253" y="150" width="226" height="26" rx="5" fill="{GRAYL}"/>'
        + "".join(f'<rect x="262" y="{190+i*30}" width="{70+(i*29)%40}" height="8" rx="4" fill="{GRAY}"/><rect x="410" y="{190+i*30}" width="54" height="8" rx="4" fill="{GRAY}"/>' for i in range(4))
        + f'<rect x="253" y="326" width="226" height="50" rx="8" fill="{TEAL}"/><text x="272" y="361" font-size="30" fill="#fff" {FONT}>₹</text><rect x="316" y="344" width="146" height="14" rx="7" fill="{SCR}"/></g>')
S["payroll"]=wrap(slip+idc+stack(470,448,3,rx=42,ry=15)+face_coin(395,462,26))

# ---------------- Inventory & Billing
def box(x,y,w,h,tape=True,label=True):
    o=(f'<rect x="{x+8}" y="{y+8}" width="{w}" height="{h}" fill="{BOXD}" opacity=".35"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{BOX}"/><rect x="{x}" y="{y}" width="{w}" height="26" fill="{BOXD}"/>')
    if tape: o+=f'<rect x="{x+w/2-14}" y="{y}" width="28" height="{h*0.62}" fill="{PAPER}" opacity=".85"/>'
    if label:
        o+=(f'<rect x="{x+w*0.12}" y="{y+h*0.58}" width="{w*0.42}" height="{h*0.3}" fill="{PAPER}"/>'
            + "".join(f'<rect x="{x+w*0.12+6+i*5.5}" y="{y+h*0.58+7}" width="{2 if i%3 else 3.5}" height="{h*0.3-14}" fill="{INK}"/>' for i in range(int((w*0.42-12)/5.5))))
    return o
rec = (f'<g transform="rotate(8 470 220)"><path d="M400 70 h140 v300 l-14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10z" fill="{PSH}" transform="translate(8 8)"/>'
       f'<path d="M400 70 h140 v300 l-14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10z" fill="{PAPER}"/><rect x="418" y="90" width="64" height="12" rx="6" fill="{CORAL}"/>{lines(418,118,104,6,20,7)}'
       f'<rect x="418" y="262" width="104" height="2" fill="{GRAY}"/><rect x="418" y="280" width="104" height="34" rx="6" fill="{TEAL}"/><rect x="430" y="293" width="60" height="9" rx="4.5" fill="{SCR}"/></g>')
tag = (f'<g transform="translate(120 140) rotate(-14)"><path d="M0 0 h86 l24 28 -24 28 h-86z" fill="{CORAL}"/><circle cx="14" cy="28" r="6" fill="{PAPER}"/><text x="58" y="38" text-anchor="middle" font-size="26" fill="#fff" {FONT}>%</text></g>')
S["inventory"]=wrap(rec+box(80,300,190,150)+box(280,340,170,110,label=False)+box(120,190,140,110,tape=True,label=False)+tag+face_coin(470,430,0))
S["inventory"]=S["inventory"].replace(face_coin(470,430,0),"")

# ---------------- CRM
funnel = (f'<polygon points="140,170 460,170 350,330 350,420 270,420 270,330" fill="{TEALD}" transform="translate(8 9)" opacity=".5"/><polygon points="140,170 460,170 350,330 350,420 270,420 270,330" fill="{TEAL}"/>'
          f'<polygon points="140,170 460,170 440,200 160,200" fill="{TEALL}"/><polygon points="196,250 404,250 372,300 228,300" fill="{TEALL}" opacity=".7"/><ellipse cx="300" cy="170" rx="160" ry="14" fill="{TEALL}"/><ellipse cx="300" cy="170" rx="146" ry="9" fill="{TEALD}"/>')
people = person(190,84,16,CORAL)+person(300,70,18,INK)+person(410,84,16,GOLD)
arrows = "".join(f'<path d="M{x} 138 v18 m-8 -8 l8 8 l8 -8" fill="none" stroke="{INK2}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' for x in (190,300,410))
bub1=(f'<g transform="translate(402 214)"><path d="M0 0 h120 a14 14 0 0 1 14 14 v50 a14 14 0 0 1 -14 14 h-76 l-24 22 v-22 h-20 a14 14 0 0 1 -14 -14 v-50 a14 14 0 0 1 14 -14z" fill="{PAPER}" transform="translate(6 7)" opacity=".5"/>'
      f'<path d="M0 0 h120 a14 14 0 0 1 14 14 v50 a14 14 0 0 1 -14 14 h-76 l-24 22 v-22 h-20 a14 14 0 0 1 -14 -14 v-50 a14 14 0 0 1 14 -14z" fill="{CORAL}"/><path d="M52 26 l8 -8 a9 9 0 0 1 14 11 l-22 22 l-22 -22 a9 9 0 0 1 14 -11z" fill="#fff" transform="translate(6 -2) scale(.9)"/></g>')
card=(f'<g transform="rotate(-6 150 420)"><rect x="52" y="360" width="200" height="104" rx="10" fill="{PSH}" transform="translate(7 7)"/><rect x="52" y="360" width="200" height="104" rx="10" fill="{PAPER}"/>'
      f'<circle cx="102" cy="412" r="26" fill="{TEALL}"/><circle cx="102" cy="404" r="9" fill="#f2c9a6"/><path d="M86 428 a16 14 0 0 1 32 0z" fill="{INK}"/>{lines(142,392,92,3,16,8)}</g>')
chart=(f'<g transform="rotate(5 470 430)"><rect x="372" y="372" width="168" height="104" rx="10" fill="{PSH}" transform="translate(7 7)"/><rect x="372" y="372" width="168" height="104" rx="10" fill="{PAPER}"/>'
       f'<polyline points="390,452 424,430 452,442 484,404 520,392" fill="none" stroke="{CORAL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="526,382 528,404 508,398" fill="{CORAL}"/></g>')
S["crm"]=wrap(funnel+people+arrows+bub1+card+chart)

# ---------------- TaxComply
docs = paper(352,70,172,236,6,
    f'<rect x="16" y="16" width="64" height="24" rx="6" fill="{CORAL}"/><text x="48" y="34" text-anchor="middle" font-size="16" fill="#fff" {FONT}>TDS</text>'
    + lines(16,58,140,3,14,7) + f'<rect x="16" y="112" width="140" height="22" rx="5" fill="{GRAYL}"/>'
    + "".join(f'<rect x="22" y="{146+i*26}" width="{50+((i*29)%40)}" height="7" rx="3.5" fill="{GRAY}"/><rect x="112" y="{146+i*26}" width="40" height="7" rx="3.5" fill="{GRAY}"/>' for i in range(3)))
cols = "".join(f'<rect x="{138+i*42}" y="258" width="24" height="114" rx="4" fill="{PSH}" transform="translate(5 4)"/><rect x="{138+i*42}" y="258" width="24" height="114" rx="4" fill="{PAPER}"/><rect x="{134+i*42}" y="258" width="32" height="9" rx="3" fill="{GRAYL}"/><rect x="{134+i*42}" y="364" width="32" height="9" rx="3" fill="{GRAYL}"/>' for i in range(5))
bldg = (f'<polygon points="104,238 232,150 360,238" fill="{TEALD}" transform="translate(7 8)"/><polygon points="104,238 232,150 360,238" fill="{TEAL}"/>'
        f'<polygon points="136,230 232,166 328,230" fill="{TEALL}" opacity=".55"/><circle cx="232" cy="204" r="15" fill="{GOLDL}"/><circle cx="232" cy="204" r="9" fill="none" stroke="{GOLD}" stroke-width="3"/>'
        f'<rect x="100" y="238" width="264" height="20" rx="4" fill="{TEALD}"/>{cols}'
        f'<rect x="96" y="372" width="272" height="16" rx="4" fill="{GRAY}"/><rect x="84" y="388" width="296" height="18" rx="4" fill="{GRAYL}"/><rect x="84" y="406" width="296" height="6" rx="3" fill="{PSH}"/>')
rows = "".join(
    (f'<rect x="20" y="{22+i*44}" width="26" height="26" rx="7" fill="{TEAL}"/><path d="M26 {36+i*44} l6 7 l11 -13" transform="translate(-4 0) translate(4 0) scale(.9) translate(2 {3+i*4.9})" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' if i<2 else
     f'<rect x="20" y="{22+i*44}" width="26" height="26" rx="7" fill="none" stroke="{CORAL}" stroke-width="5"/>')
    + lines(62,{0:27,1:71,2:115}[i],104,1,0,9,GRAY,1.0) + lines(62,{0:42,1:86,2:130}[i],70,1,0,6,GRAYL,1.0) for i in range(3))
check = paper(332,318,196,164,-4,rows)
cal = (f'<g transform="rotate(-7 96 100)"><rect x="40" y="46" width="112" height="112" rx="9" fill="{PSH}" transform="translate(6 7)"/><rect x="40" y="46" width="112" height="112" rx="9" fill="{PAPER}"/>'
       f'<path d="M40 55 a9 9 0 0 1 9 -9 h94 a9 9 0 0 1 9 9 v20 h-112z" fill="{CORAL}"/><circle cx="70" cy="46" r="5" fill="{INK}"/><circle cx="122" cy="46" r="5" fill="{INK}"/>'
       + "".join(f'<circle cx="{58+c*20}" cy="{94+r*20}" r="5" fill="{GRAY}"/>' for r in range(3) for c in range(5))
       + f'<circle cx="118" cy="114" r="12" fill="none" stroke="{TEAL}" stroke-width="4"/></g>')
S["taxcomply"]=wrap(docs+bldg+check+cal+stack(130,468,2,rx=38,ry=13)+face_coin(210,478,22),cx=310,cy=290,r=225)

for k,v in S.items(): open(f"{k}.svg","w",encoding="utf-8").write(v)
print(list(S))
