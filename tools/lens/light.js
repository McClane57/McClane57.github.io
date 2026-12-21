// One evening for the whole site: the same low sun and the same plum shade on the portrait and in the three rooms, so a flight never changes the hour.
// Linear colours. KEY: the sun on a thing; HAZE: the sun in air and dust; SHADE: what it does not reach, as a tint; the screens and lamps are the only light of another colour.
const v=(...a)=>`vec3(${a.map(x=>x.toFixed(3)).join()})`;
export const KEY=[1,.84,.62], HAZE=[1,.82,.58], SHADE=[.98,.66,.94], NIGHT=[.86,.66,1.12];
export const KEY_=v(...KEY), HAZE_=v(...HAZE);
