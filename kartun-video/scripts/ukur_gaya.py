"""Ukur gerak kamera & tone sebuah video, untuk dibandingkan dengan target gaya.

Pakai (sekali per sesi:  pip install opencv-python-headless):
    python3 -I scripts/ukur_gaya.py out/video.mp4            # seluruh video
    python3 -I scripts/ukur_gaya.py out/video.mp4 4 9.5      # detik 4 sampai 9,5

Bandingkan angkanya dengan tabel 4 & 4b di GAYA-ANIMASI.md.
"""
import sys, json, cv2, numpy as np  # noqa: E401
path=sys.argv[1]; out=None
cap=cv2.VideoCapture(path); fps=cap.get(cv2.CAP_PROP_FPS)
orb=cv2.ORB_create(1500)
prev=None; pk=None; pd=None; frames=[]; i=0
while True:
    ok,f=cap.read()
    if not ok: break
    small=cv2.resize(f,(360,640)); g=cv2.cvtColor(small,cv2.COLOR_BGR2GRAY)
    # crop out caption band (bottom 65-90%) to avoid text
    mask=np.ones_like(g)*255; mask[int(640*0.70):int(640*0.88),:]=0
    k,d=orb.detectAndCompute(g,mask)
    rec={"i":i,"t":i/fps}
    if prev is not None:
        diff=float(np.mean(cv2.absdiff(g,prev)))
        rec["diff"]=diff
        if pd is not None and d is not None and len(k)>20 and len(pk)>20:
            bf=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True); m=bf.match(pd,d)
            if len(m)>15:
                a=np.float32([pk[x.queryIdx].pt for x in m]); b=np.float32([k[x.trainIdx].pt for x in m])
                M,inl=cv2.estimateAffinePartial2D(a,b,method=cv2.RANSAC,ransacReprojThreshold=2.0)
                if M is not None:
                    s=float(np.hypot(M[0,0],M[1,0])); r=float(np.degrees(np.arctan2(M[1,0],M[0,0])))
                    # translation of frame center
                    c=np.array([180,320,1.0]); nc=M@c
                    rec.update(s=s,r=r,dx=float(nc[0]-180),dy=float(nc[1]-320),inl=float(inl.mean()),n=len(m))
                    # residual (parallax): median error of all matches
                    pred=(M@np.c_[a,np.ones(len(a))].T).T; err=np.linalg.norm(pred-b,axis=1)
                    rec["par"]=float(np.median(err))
    # tone
    lab=cv2.cvtColor(small,cv2.COLOR_BGR2LAB); L=lab[:,:,0].astype(float)/255*100
    hsv=cv2.cvtColor(small,cv2.COLOR_BGR2HSV)
    rgb=small[:,:,::-1].astype(float)
    body=np.ones(L.shape,bool); body[int(640*0.70):int(640*0.88),:]=False
    Lb=L[body]
    rec["p1"],rec["p50"],rec["p99"]=[float(x) for x in np.percentile(Lb,[1,50,99])]
    rec["sat"]=float(hsv[:,:,1][body].mean()/255)
    sh=(L<25)&body; hi=(L>75)&body
    rec["shadow_rgb"]=rgb[sh].mean(0).tolist() if sh.sum()>50 else None
    rec["hi_rgb"]=rgb[hi].mean(0).tolist() if hi.sum()>50 else None
    cn=L[200:440,90:270].mean(); co=np.mean([L[:80,:60].mean(),L[:80,-60:].mean(),L[-80:,:60].mean(),L[-80:,-60:].mean()])
    rec["vig"]=float(co/(cn+1e-6))
    frames.append(rec); prev=g; pk,pd=k,d; i+=1
d = {"fps": fps, "frames": frames}
# ---- ringkasan ----
if len(sys.argv) >= 4:
    a, b = float(sys.argv[2]), float(sys.argv[3])
    F = [f for f in frames if a <= f["t"] <= b]
else:
    F = frames
cuts=[0]
for j, f in enumerate(F[1:], start=1):
    if f.get("diff",0)>18 or "s" not in f and f.get("diff",0)>8:
        if j-cuts[-1]>8: cuts.append(j)
cuts.append(len(F))
rows=[]
for a,b in zip(cuts[:-1],cuts[1:]):
    seg=[f for f in F[a+1:b] if "s" in f and f["inl"]>0.3]
    if len(seg)<6: continue
    dur=(b-a)/fps
    s=np.array([f["s"] for f in seg]); dx=np.array([f["dx"] for f in seg]); dy=np.array([f["dy"] for f in seg]); r=np.array([f["r"] for f in seg]); par=np.array([f["par"] for f in seg])
    zoom=(np.prod(s)-1)*100; panx=dx.sum()/360*100; pany=dy.sum()/640*100; rot=r.sum()
    # smoothness: jitter = std of second difference of dx normalized
    jit=float(np.std(np.diff(dx))) if len(dx)>3 else 0
    # easing: compare speed first third vs middle vs last third (zoom speed)
    sp=np.abs(np.log(s))+np.hypot(dx/360,dy/640)
    t=len(sp)//3; prof=[sp[:t].mean(),sp[t:2*t].mean(),sp[2*t:].mean()] if t>0 else [0,0,0]
    rows.append(dict(t0=F[a]["t"],dur=dur,zoom=zoom,panx=panx,pany=pany,rot=rot,jit=jit,par=float(np.median(par)),prof=[round(x/ max(prof) ,2) if max(prof)>0 else 0 for x in prof]))
for x in rows:
    print(f"{x['t0']:6.1f}s {x['dur']:4.1f}s zoom{x['zoom']:+6.1f}% panX{x['panx']:+6.1f}% panY{x['pany']:+6.1f}% rot{x['rot']:+5.1f} jit{x['jit']:.2f} parallax{x['par']:.2f} speed{x['prof']}")
R=rows
print("shots",len(R),"avg dur",np.mean([x['dur'] for x in R]).round(2))
z=np.array([x['zoom'] for x in R]); px=np.array([x['panx'] for x in R]); py=np.array([x['pany'] for x in R])
rate=lambda v:np.array([abs(x)/r['dur'] for x,r in zip(v,R)])
print("zoom %/s median",np.median(rate(z)).round(2),"pan %/s median",np.median(rate(np.hypot(px,py))).round(2))
print("push-in",sum(z>2),"pull-out",sum(z<-2),"pan dominant",sum((np.hypot(px,py)>abs(z))&(np.hypot(px,py)>3)),"near static",sum((abs(z)<2)&(np.hypot(px,py)<3)))
print("median parallax px",np.median([x['par'] for x in R]).round(2),"median jitter",np.median([x['jit'] for x in R]).round(2))
# tone
def agg(k): return np.median([f[k] for f in F])
print("TONE p1 %.1f p50 %.1f p99 %.1f sat %.2f vig %.2f"%(agg("p1"),agg("p50"),agg("p99"),agg("sat"),agg("vig")))
sh=np.array([f["shadow_rgb"] for f in F if f["shadow_rgb"]]); hi=np.array([f["hi_rgb"] for f in F if f["hi_rgb"]])
print("shadow rgb",np.median(sh,0).round(0),"highlight rgb",np.median(hi,0).round(0))
