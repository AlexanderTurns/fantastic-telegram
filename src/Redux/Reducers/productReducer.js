import { SET_CATEGORIES,SET_FETCH_STATE,SET_FILTER,SET_LIMIT,SET_OFFSET,SET_PRODUCT_LIST,SET_TOTAL } from "../Actions/producerAction"
const InitialState={
    categories:[{}],
    productList:[{}],
    total:0,
    limit:25,
    offset:0,
    filter:"",
    fetchState:"NOT_FETCHED"
}


export function productReducer(state=InitialState,action){
    switch(action.type){
        case SET_CATEGORIES: return{...state,categories:[...state.categories,action.categories]}
        case SET_PRODUCT_LIST: return{...state,productList:[...state.productList,action.productList]}
        case SET_TOTAL:return{...state,total:action.total}
        case SET_FETCH_STATE:return{...state,fetchState:action.fetchState}
        case SET_LIMIT:return{...state,limit:action.limit}
        case SET_OFFSET:return{...state,offset:action.offset}
        case SET_FILTER:return{...state,filter:action.filter}
        default: return state;
    }
}