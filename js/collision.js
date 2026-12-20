export function circleHit(a,b,p=0){return Math.hypot(a.x-b.x,a.y-b.y)<=a.r+b.r+p}
