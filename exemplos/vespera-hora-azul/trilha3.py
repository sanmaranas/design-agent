# "Hora Azul" — faixa original, house francesa / nu-disco, 120 bpm, 15 s. Sintetizada do zero (sem samples).
import numpy as np, wave
SR=48000; D=20.0; n=int(SR*D); t=np.arange(n)/SR; B=0.5  # 1 tempo = 0,5 s
rng=np.random.default_rng(11)
L=np.zeros(n); R=np.zeros(n)
hz=lambda m:440*2**((m-69)/12)
def add(x,s,gl=1,gr=1):
    s=int(s*SR)
    if s>=n: return
    e=min(n,s+len(x)); L[s:e]+=x[:e-s]*gl; R[s:e]+=x[:e-s]*gr
def onepole(x,fc,hp=False):
    a=np.exp(-2*np.pi*fc/SR); y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return x-y if hp else y
# ---- bateria ----
def kick():
    d=np.arange(int(.35*SR))/SR; f=48+90*np.exp(-d*28); ph=2*np.pi*np.cumsum(f)/SR
    return np.tanh(1.6*np.sin(ph)*np.exp(-d*7))*.9
def clap():
    d=np.arange(int(.25*SR))/SR; x=rng.standard_normal(len(d))
    env=sum(np.exp(-np.maximum(0,d-o)*60)*(d>=o) for o in (0,.011,.022))*.5+np.exp(-d*14)*.5
    return onepole(onepole(x*env,2500),700,hp=True)*.35
def hat(open_=False):
    d=np.arange(int((.22 if open_ else .05)*SR))/SR; x=rng.standard_normal(len(d))
    return onepole(x,7000,hp=True)*np.exp(-d*(14 if open_ else 70))*.16
K,C,Hc,Ho=kick(),clap(),hat(),hat(True)
start_drums=2.0  # intro só com acordes; a batida entra no 1º corte
for b in np.arange(0,40):
    tb=b*B
    if tb>=start_drums and not (15.5<=tb<16.0): add(K,tb)          # respiro antes da data
    if tb>=start_drums and b%2==1: add(C,tb,.9,1)
    if tb>=1.5: add(Hc,tb+B/2,.7,1); add(Ho if b%4==3 else Hc*.0,tb+B/2,1,.7)
    for s16 in (.125,.375):
        if tb>=start_drums: add(Hc*.45,tb+s16,1,.6)
# ---- harmonia: Am9 | Fmaj9 | Dm9 | E7(#9) ... (2 compassos cada? 1 compasso = 2 s)
CH=[[57,60,64,67,71],[53,57,60,64,67],[50,53,57,60,64],[52,56,59,62,67]]
prog=[(2*i,CH[i%4]) for i in range(10)]
roots=[[45,41,38,40][i%4] for i in range(10)]
def rhodes(m,dur,vel=.06):
    d=np.arange(int(dur*SR))/SR; f=hz(m)
    mod=np.sin(2*np.pi*f*14*d)*np.exp(-d*9)*1.2           # brilho de ataque (FM)
    x=np.sin(2*np.pi*f*d+mod)+.25*np.sin(2*np.pi*2*f*d)*np.exp(-d*3)
    env=np.minimum(1,d/.004)*np.exp(-d*1.1)*np.minimum(1,(dur-d)/.08)
    trem=1+.18*np.sin(2*np.pi*4.5*d)
    return x*env*vel, trem
for (s,ch),r in zip(prog,roots):
    # comping sincopado: 1, &2, 4 (estilo house)
    for off,dur,v in ((0,.9,1),(.75,.45,.7),(1.25,.6,.85)):
        for m in ch:
            x,tr=rhodes(m,dur,.055*v); add(x*tr,s+off,1,.8); add(x*(2-tr),s+off+.012,.8,1)
    # baixo: oitavas sincopadas
    for off,oc in ((0,0),(.375,12),(.75,0),(1.0,0),(1.375,12),(1.75,0)):
        d=np.arange(int(.22*SR))/SR; f=hz(r-12+oc)
        x=np.tanh(2.2*(np.sin(2*np.pi*f*d)+.3*np.sin(4*np.pi*f*d)))*np.exp(-d*6)*np.minimum(1,d/.003)*.22
        add(x,s+off)
# ---- pad de cordas filtrado (abre na revelação) ----
pad=np.zeros(n)
for (s,ch) in prog:
    seg=np.arange(int(2*SR))/SR
    for m in ch[1:]:
        for det in (-.08,.08):
            f=hz(m+12+det); saw=2*((f*seg)%1)-1
            a0=int(s*SR); e0=min(n,a0+len(seg)); pad[a0:e0]+=saw[:e0-a0]*.012
pad=onepole(pad,900)
openv=np.clip((t-13.0)/3,0,1)*.7+.3
L+=pad*openv; R+=pad*openv
# ---- efeitos de transição ----
for c in (5.5,10.0,13.0):
    Lw=int(1.0*SR); x=rng.standard_normal(Lw); sw=np.linspace(0,1,Lw)
    y=onepole(x,6000,hp=False)-onepole(x,400)
    add(y*sw**3*.08,c-1.0,1,.6); add(y*sw**3*.08,c-1.0,.6,1)
# riser + impacto na data (11,5 s)
Lw=int(1.5*SR); sw=np.linspace(0,1,Lw); x=rng.standard_normal(Lw)
add((onepole(x,8000)-onepole(x,1500))*sw**2*.12,14.5)
d=np.arange(int(2.5*SR))/SR; add(np.sin(2*np.pi*(40+60*np.exp(-d*8))*d)*np.exp(-d*1.8)*.5,16.0)
add(np.sin(2*np.pi*(40+60*np.exp(-d*8))*d)*np.exp(-d*1.8)*.45,2.0)
for m,o in ((88,0),(95,.25),(100,.5)):   # sino na data
    d=np.arange(int(2*SR))/SR; add((np.sin(2*np.pi*hz(m)*d)+.3*np.sin(2*np.pi*hz(m)*3.01*d))*np.exp(-d*2.2)*.035,16.6+o,.7+o*.5,1.1-o*.5)
# chiado de vinil
crack=np.zeros(n); idx=rng.integers(0,n,140); crack[idx]=rng.uniform(-.25,.25,140)
L+=onepole(crack,3000)+onepole(rng.standard_normal(n),4000)*.004; R+=onepole(crack[::-1],3000)+onepole(rng.standard_normal(n),4000)*.004
# ---- master: filtro de abertura na intro, fades, cola ----
intro=np.clip(t/2,0,1); fc=400+intro*9000
# filtro varrido simples por blocos
def sweep(x):
    y=np.empty_like(x); acc=0.0
    for i in range(n):
        a=np.exp(-2*np.pi*fc[i]/SR); acc=(1-a)*x[i]+a*acc; y[i]=acc
    return y
L=sweep(L); R=sweep(R)
fade=np.minimum(1,t/.2)*np.minimum(1,(D-t)/1.2)
L*=fade; R*=fade
mx=max(abs(L).max(),abs(R).max()); L=np.tanh(1.3*L/mx)/np.tanh(1.3); R=np.tanh(1.3*R/mx)/np.tanh(1.3)
st=np.stack([L,R],1)*.89
w=wave.open('trilha3.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st*32767).astype('<i2').tobytes()); w.close(); print('ok')
