const { createStore, applyMiddleware } = require('redux');
const { default: logger } = require('redux-logger');

// Action Types
const GET_PRODUCTS = 'GET_PRODUCTS';
const ADD_PRODUCT = 'ADD_PRODUCT';

const initialProductState = {
    products: ['sugar', 'salt', 'rice'],
    numberOfProducts: 3,
};

// Action Creators
const getProducts = () => {
    return {
        type: GET_PRODUCTS,
    };
};

const addProduct = (product) => {
    return {
        type: ADD_PRODUCT,
        payload: product,
    };
};


const productReducer = (state = initialProductState, action) => {
    switch (action.type) {
        case GET_PRODUCTS:
            return {
                ...state,
            };

        case ADD_PRODUCT:
            return {
                ...state,
                products: [...state.products, action.payload],  // Add the new product
                numberOfProducts: state.numberOfProducts + 1,  // Increment the number of products
            };

        default:
            return state;  // Ensure to return the state if no action is matched
    }
};

// Combine Reducers

// Create the store
const store = createStore(productReducer, applyMiddleware(logger));

// Subscribe to store updates
store.subscribe(() => {
    console.log(store.getState());
});

// Dispatch actions
store.dispatch(getProducts());  // Will log the initial product state
store.dispatch(addProduct('wheat'));  // Adds 'wheat' to the product list



// https://www.youtube.com/watch?v=dk42KOFcRkk&list=PLgH5QX0i9K3rGtitufynBKMy5gAFpa1y8&index=82