#!/usr/bin/env python3
"""Build a bounded CHRONOS snapshot from a local Wikidata JSON dump.
No remote access. Input: wikidata all-entities JSON(.bz2/.gz) or JSONL.
Dates are selected year-precision or finer; ambiguous preferred dates rejected.
"""
import argparse, bz2, gzip, json, re, hashlib, os
from pathlib import Path

TYPES={"Q5":"Person","Q6256":"State","Q3024240":"State","Q515":"City","Q43229":"Institution","Q1656682":"Event","Q205007":"Technology","Q968159":"Culture"}
PROPS=("P31","P279","P361","P17","P106","P101","P108","P463","P61","P155","P156","P737")
def values(c,p):
    rows=[s for s in c.get(p,[]) if s.get("rank")!="deprecated" and s.get("mainsnak",{}).get("snaktype")=="value"]
    preferred=[s for s in rows if s.get("rank")=="preferred"]
    return [s["mainsnak"].get("datavalue",{}).get("value") for s in (preferred or rows)]
def dates(c,p):
    ys=set()
    for v in values(c,p):
        if not isinstance(v,dict) or v.get("precision",0)<9: continue
        m=re.match(r"^([+-])(\d+)-",v.get("time",""))
        if m: ys.add(int(m[2])*(-1 if m[1]=="-" else 1))
    return ys
def ids(c,p):
    return list(dict.fromkeys(v["id"] for v in values(c,p) if isinstance(v,dict) and re.fullmatch(r"Q\d+",v.get("id",""))))
def normalize(e):
    if not re.fullmatch(r"Q\d+",e.get("id","")): return
    c=e.get("claims",{}); kind=next((TYPES[t] for t in ids(c,"P31") if t in TYPES),None)
    if not kind: return
    sp,ep=("P569","P570") if kind=="Person" else ("P580","P582") if kind=="Event" else ("P571","P576")
    a,b=dates(c,sp),dates(c,ep)
    if not a: a=b=dates(c,"P585");sp=ep="P585"
    if len(a)!=1 or len(b)>1: return
    start=next(iter(a));end=next(iter(b)) if b else start
    if abs(start)>100000 or abs(end)>100000 or end<start:return
    label=e.get("labels",{}).get("en",{}).get("value")
    if not label:return
    coord=next((v for v in values(c,"P625") if isinstance(v,dict) and v.get("globe")=="http://www.wikidata.org/entity/Q2"),{})
    lat,lon=coord.get("latitude"),coord.get("longitude")
    if not (isinstance(lat,(float,int)) and isinstance(lon,(float,int)) and -90<=lat<=90 and -180<=lon<=180):lat=lon=None
    image=next((v for v in values(c,"P18") if isinstance(v,str)),None)
    return dict(id=e["id"],label=label[:500],kind=kind,start=start,end=end,region="Unclassified",lat=lat,lon=lon,description=e.get("descriptions",{}).get("en",{}).get("value","Wikidata record"),source="https://www.wikidata.org/wiki/"+e["id"],origin="Wikidata CC0",dateBasis=sp+" / "+(ep if b else "end unknown; start milestone only"),revision=e.get("lastrevid"),claims={p:ids(c,p) for p in PROPS},imageFile=image)
def stream(path):
    op=bz2.open if path.suffix==".bz2" else gzip.open if path.suffix==".gz" else open
    with op(path,"rt",encoding="utf-8") as f:
        for line in f:
            line=line.strip().rstrip(",")
            if line and line not in ("[","]"):yield json.loads(line)
def build(args):
    out=[]
    for e in stream(args.input):
        r=normalize(e)
        if r and r["start"]<=args.until and r["end"]>=args.since:out.append(r)
        if len(out)>=args.limit:break
    out.sort(key=lambda r:(r["start"],r["id"]))
    canonical=json.dumps(out,ensure_ascii=False,sort_keys=True,separators=(",",":"))
    snapshot={"schema":1,"version":"dump-"+hashlib.sha256(canonical.encode()).hexdigest()[:16],"records":out,"edges":[]}
    temp=args.output.with_suffix(args.output.suffix+".tmp")
    temp.write_text(json.dumps(snapshot,ensure_ascii=False,indent=2),encoding="utf-8");os.replace(temp,args.output)
    print(f"{len(out)} records; {snapshot['version']}; bounded selection, not complete coverage")
if __name__=="__main__":
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument("input",type=Path);ap.add_argument("output",type=Path);ap.add_argument("--since",type=int,default=1800);ap.add_argument("--until",type=int,default=1950);ap.add_argument("--limit",type=int,default=5000);a=ap.parse_args()
    if not 1<=a.limit<=20000 or a.since>a.until:ap.error("limit must be 1–20000; since <= until")
    build(a)
