export function filterItems(items,query=''){const q=String(query??'').trim().toLowerCase();return items.filter(item=>String(item?.title??'').toLowerCase().includes(q))}
export function itemDescription(item){return String(item?.description??'Описание не указано')}
