const { createStore, combineReducers } = require('redux');

// Action Types
const GET_PRODUCTS = 'GET_PRODUCTS';
const ADD_PRODUCT = 'ADD_PRODUCT';

const GET_CARD_ITEMS = 'GET_CARD_ITEMS';
const ADD_CARD_ITEM = 'ADD_CARD_ITEM';

// Initial States
const initialCardState = {
    card: ['sugar'],
    numberOfProducts: 1,
};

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

const getCardItems = () => {
    return {
        type: GET_CARD_ITEMS,
    };
};

const addCardItem = (item) => {
    return {
        type: ADD_CARD_ITEM,
        payload: item,  // Just send the item, not wrapped in a card object
    };
};

const addProduct = (product) => {
    return {
        type: ADD_PRODUCT,
        payload: product,
    };
};

// Reducers
const cardReducer = (state = initialCardState, action) => {
    switch (action.type) {
        case GET_CARD_ITEMS:
            return {
                ...state,
            };

        case ADD_CARD_ITEM:
            return {
                ...state,
                card: [...state.card, action.payload],  // Correctly add the new item
                numberOfProducts: state.numberOfProducts + 1,  // Increment the number of products
            };

        default:
            return state;  // Ensure to return the state if no action is matched
    }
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
const rootReducer = combineReducers({
    productR: productReducer,
    cardR: cardReducer,
});

// Create the store
const store = createStore(rootReducer);

// Subscribe to store updates
store.subscribe(() => {
    console.log(store.getState());
});

// Dispatch actions
store.dispatch(getProducts());  // Will log the initial product state
store.dispatch(addProduct('wheat'));  // Adds 'wheat' to the product list
store.dispatch(getCardItems());  // Will log the initial card state
store.dispatch(addCardItem('salt'));  // Adds 'salt' to the card
