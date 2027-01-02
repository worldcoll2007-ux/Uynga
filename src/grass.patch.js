// Өвс, газар: зуны өнгө ногоон, салхины давалгаа алсын талд ч харагдана (src/grass.js)
module.exports=[
 ['summer:{dry:[.196,.190,.100],lush:[.106,.142,.060],fr:[.060,.086,.038],soil:[.285,.222,.14],leaf:[.088,.140,.044],need:[.054,.094,.038]','summer:{dry:[.188,.200,.088],lush:[.088,.156,.046],fr:[.052,.092,.036],soil:[.285,.222,.14],leaf:[.090,.150,.040],need:[.052,.096,.036]'],
 ['base=mix(base,base*vec3(1.16,1.02,.78),smoothstep(.40,.66,n4)*k*.55);','base=mix(base,base*vec3(1.16,1.02,.78),smoothstep(.40,.66,n4)*k*.55);{float gu=texture2D(uG,(vWp.xz-vec2(uT*5.2,uT*2.1))/71.).g;base*=1.+.20*(smoothstep(.44,.72,gu)-.3)*k*smoothstep(8.,40.,dist)*(1.-smoothstep(500.,1400.,dist));}'],
];
