export function normalizeWarranty(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Choose a valid warranty.');
  const text = (key, max) => { const v=value[key]; if(typeof v!=='string'||!v.trim()||v.length>max)throw new Error('Warranty '+key+' is required (maximum '+max+' characters).');return v.trim(); };
  if(!['Part','Labor','Both'].includes(value.scope))throw new Error('Choose Parts, Labor, or Parts & Labor for the warranty.');
  return {id:text('id',80),title:text('title',100),text:text('text',3000),scope:value.scope};
}
export function normalizeWarranties(value) {
  if(!Array.isArray(value)||value.length>50)throw new Error('Add up to 50 warranty options.');
  const options=value.map(normalizeWarranty);
  if(new Set(options.map(w=>w.id)).size!==options.length)throw new Error('Warranty options must have different identifiers.');
  return options;
}
export function readWarranties(value) {try{return normalizeWarranties(typeof value==='string'?JSON.parse(value):value||[])}catch{return []}}
export function warrantyReferences(items) {
  const entries=[],numbers=[];
  for(const item of items){if(!item.warranty){numbers.push(null);continue}const w=item.warranty;let index=entries.findIndex(e=>e.title===w.title&&e.text===w.text&&e.scope===w.scope);if(index<0){index=entries.length;entries.push(w)}numbers.push(index+1)}
  return {entries,numbers};
}
