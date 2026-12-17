# Makes web/data/shell.glb from Meshy's GLB: turn it to the robot's axes, scale to the body, cut the hidden underside, shrink the pictures.
import json,struct,io,numpy as np
from PIL import Image
d=open("meshy/shell-10k.glb","rb").read(); n=struct.unpack("<I",d[12:16])[0]; j=json.loads(d[20:20+n]); B=d[20+n+8:]
def acc(i):
    a=j["accessors"][i]; v=j["bufferViews"][a["bufferView"]]; k={"VEC3":3,"VEC4":4,"VEC2":2,"SCALAR":1}[a["type"]]; t={5126:"<f4",5125:"<u4"}[a["componentType"]]
    return np.frombuffer(B,t,a["count"]*k,v.get("byteOffset",0)+a.get("byteOffset",0)).reshape(-1,k).copy()
A=j["meshes"][0]["primitives"][0]["attributes"]; P,N,UV=acc(A["POSITION"]),acc(A["NORMAL"]),acc(A["TEXCOORD_0"]); I=acc(j["meshes"][0]["primitives"][0]["indices"]).reshape(-1,3)
# widest ring = the brass rim
h=P[:,1]; bins=np.linspace(h.min(),h.max(),40); wid=[(np.ptp(P[(h>=a)&(h<b),2]) if ((h>=a)&(h<b)).sum()>20 else 0) for a,b in zip(bins,bins[1:])]; r=int(np.argmax(wid)); rim=(bins[r]+bins[r+1])/2
print("rim height",rim,"dome above",h.max()-rim,"below",rim-h.min())
sx,sy,sz=.352/.9535,.181/.6227,.128/(h.max()-rim)
keep=(P[I][:,:,1].max(1)>rim-.10); I=I[keep]; u,inv=np.unique(I,return_inverse=True); I=inv.reshape(-1,3); P,N,UV=P[u],N[u],UV[u]
Q=np.stack([P[:,2]*sx,P[:,0]*sy,(P[:,1]-rim)*sz],1); M=np.stack([N[:,2]/sx,N[:,0]/sy,N[:,1]/sz],1); M/=np.linalg.norm(M,axis=1,keepdims=True)
print("faces",len(I),"verts",len(Q),"min",Q.min(0),"max",Q.max(0))
ims=[]
for k,i in enumerate(j["images"]):
    v=j["bufferViews"][i["bufferView"]]; im=Image.open(io.BytesIO(B[v["byteOffset"]:v["byteOffset"]+v["byteLength"]])).convert("RGB"); print(k,im.size); im=im.resize((1024,1024),Image.LANCZOS); o=io.BytesIO(); im.save(o,"JPEG",quality=[88,90,84][k],subsampling=0 if k==1 else 2); ims.append(o.getvalue())
blobs=[Q.astype("<f4").tobytes(),M.astype("<f4").tobytes(),UV.astype("<f4").tobytes(),I.astype("<u2").tobytes()]+ims; buf=b"";V=[]
for k,b in enumerate(blobs):
    buf+=b"\0"*(-len(buf)%4); V.append({"buffer":0,"byteOffset":len(buf),"byteLength":len(b)}); buf+=b
buf+=b"\0"*(-len(buf)%4)
G={"asset":{"version":"2.0","generator":"Meshy 7.5, fitted to MITTI"},"scene":0,"scenes":[{"nodes":[0]}],"nodes":[{"mesh":0,"name":"shell"}],"buffers":[{"byteLength":len(buf)}],"bufferViews":V,
 "accessors":[{"bufferView":0,"componentType":5126,"count":len(Q),"type":"VEC3","min":Q.min(0).tolist(),"max":Q.max(0).tolist()},{"bufferView":1,"componentType":5126,"count":len(Q),"type":"VEC3"},{"bufferView":2,"componentType":5126,"count":len(Q),"type":"VEC2"},{"bufferView":3,"componentType":5123,"count":I.size,"type":"SCALAR"}],
 "images":[{"bufferView":4+k,"mimeType":"image/jpeg"} for k in range(3)],"samplers":[{"magFilter":9729,"minFilter":9987}],"textures":[{"source":k,"sampler":0} for k in range(3)],"materials":[j["materials"][0]],
 "meshes":[{"primitives":[{"attributes":{"POSITION":0,"NORMAL":1,"TEXCOORD_0":2},"indices":3,"material":0}]}]}
J=json.dumps(G,separators=(",",":")).encode(); J+=b" "*(-len(J)%4)
open("web/data/shell.glb","wb").write(struct.pack("<III",0x46546C67,2,28+len(J)+len(buf))+struct.pack("<II",len(J),0x4E4F534A)+J+struct.pack("<II",len(buf),0x004E4942)+buf); print("bytes",28+len(J)+len(buf))
