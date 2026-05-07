export const detectReasons = (prevProps: any, nextProps: any): string[] => {
  const reasons: string[] = [];
  if (!prevProps || !nextProps) return reasons;

  for (const key in nextProps) {
    const prev = prevProps[key];
    const next = nextProps[key];
    
    if (!Object.is(prev, next)) {
      if (typeof prev === 'function' && typeof next === 'function') {
        if (prev.toString() === next.toString()) {
           reasons.push(`Unstable Function Prop: \`${key}\` (Recreated but structurally identical)`);
        } else {
           reasons.push(`Function Prop Changed: \`${key}\``);
        }
      } else if (typeof prev === 'object' && prev !== null && typeof next === 'object' && next !== null) {
         try {
           if (JSON.stringify(prev) === JSON.stringify(next)) {
             reasons.push(`Unstable Object Prop: \`${key}\` (Recreated but structurally identical)`);
           } else {
             reasons.push(`Object Prop Changed: \`${key}\``);
           }
         } catch(e) {
           reasons.push(`Object Prop Changed: \`${key}\``);
         }
      } else {
         reasons.push(`Prop \`${key}\` Changed`);
      }
    }
  }
  return reasons;
};
