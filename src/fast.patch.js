// Гацалт: зөвхөн харагдаж байгаа зүйлийг зурна. Энд үндсэн кодын хаана нь залгахыг заана; ажил нь src/occ.js, src/fast.js, src/perf.js дотор.
module.exports=[
 /* хүрээнд орсон ч цаана нь нуугдсан хэсгийг зурахгүй */
 ['(_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||H.intersectsObject(_))){','(_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||_.s7===UP.s7||H.intersectsObject(_))&&(!_.oq||_.oq(pt))){'],
 ['_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),pt.parent===null','_.matrixWorldAutoUpdate===!0&&(UP.umw?UP.umw(_):_.updateMatrixWorld()),pt.parent===null'],
 ['cr(_,pt,0,v.sortObjects),x.finish()','UP.pre5&&UP.pre5(_,pt,H),cr(_,pt,0,v.sortObjects),x.finish()'],
 ['let jt=_.children;for(let re=0,me=jt.length;re<me;re++)cr(jt[re],pt,bt,Mt)','let jt=_.fl5||_.children;for(let re=0,me=jt.length;re<me;re++)cr(jt[re],pt,bt,Mt)'],
 /* сүүдэр: ойрын зүйлс л орно */
 ['C(T,E,G.camera,D,this.type)}G.isPointLightShadow','UP.shp?UP.shp(C,T,E,G.camera,D,this.type,n):C(T,E,G.camera,D,this.type)}G.isPointLightShadow'],
 ['let L=P.children;for(let U=0,N=L.length;U<N;U++)C(L[U],T,E,I,k)}','if(UP.flat)return;let L=P.children;for(let U=0,N=L.length;U<N;U++)C(L[U],T,E,I,k)}'],
 ['if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh','if(f.f6!==l&&(UP.gup?UP.gup(t,f):t.update(f),f.f6=l),c.isInstancedMesh'],
 /* өвсгүй газар (зам, талбай) өвсний нүдийг зурахгүй */
 ['return r[a]=o[0]*255,r[a+1]=o[1]*255,r[a+2]=o[2]*255,r[a+3]=255,1}','return UP.gc(this,t,e,o[0]>.004,o[2]>.016),r[a]=o[0]*255,r[a+1]=o[1]*255,r[a+2]=o[2]*255,r[a+3]=255,1}'],
 ['if(m.m.visible=w<u.R,u.far){','if(m.m.visible=w<u.R&&UP.gp(this,d,u.name,m.m.position.x,m.m.position.z),u.far){'],
 /* хурд тохируулагч */
 ['Ll+=e,u6++,Ll>.8','UP.gd(e),Ll+=e,u6++,Ll>.8'],
 ['e<.4&&uy(o,r)','e<.4&&UP.gov(o,r)'],
 ['Object.assign(M,{texs:oc,','Object.assign(M,{OD:Yb,texs:oc,'],
];
