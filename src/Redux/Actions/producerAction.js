export const SET_CATEGORIES = "set_categories"
export const SET_PRODUCT_LIST = "set_productlist"
export const SET_TOTAL = "set_total"
export const SET_FETCH_STATE = "set_fetch"
export const SET_LIMIT = "set_limit"
export const SET_OFFSET = "set_offset"
export const SET_FILTER = "set_filter"


export function setCategories(category){
    return{
        type:"set_categories",
        categories:category,
    }
}
export function setProductlist(pList){
    return{
        type:"set_productlist",
        productList:pList,
    }
}
export function setTotal(total){
    return{
        type:"set_total",
        total:total,
    }
}
export function setFetch(fetch){
    return{
        type:"set_fetch",
        fetchState:fetch,
    }
}
export function setLimit(limit){
    return{
        type:"set_limit",
        limit:limit,
    }
}
export function setOffset(offset){
    return{
        type:"set_offset",
        offset:offset,
    }
}
export function setFilter(filter){
    return{
        type:"set_filter",
        filter:filter,
    }
}