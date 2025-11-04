const { createStore } = require('redux')
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const RESET = 'RESET';
const ADD_USER = 'ADD_USER';
const INCREMENT_BY_VALUE = 'INCREMENT_BY_VALUE';
const initialState = {
    amunt: 0,
    user: ["Sopan"],
    count: 0,
}
{
    type: INCREMENT
}

const incrementAction = () => {
    return {
        type: INCREMENT,
    };
}

const decrementAction = () => {
    return {
        type: DECREMENT,
    };
}

const resetAction = () => {
    return {
        type: RESET,
    };
}
const incrementByValue = (value) => {
    return {
        type: INCREMENT_BY_VALUE,
        payload: value
    };
}
const addUser = (user) => {
    return {
        type: ADD_USER,
        payload: user,
    };
}

//creating reducer

const counterReducer = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            return {
                ...state,
                count: state.count + 1,
            };

        case DECREMENT:
            return {
                ...state,
                count: state.count - 1,
            };

        case RESET:
            return {
                ...state,
                count: 0,
            };
        case INCREMENT_BY_VALUE:
            return {
                ...state,
                count: state.count + action.payload,
            };
        case ADD_USER:
            return {
                ...state,
                user: [...state.user, action.payload],  // Add new user to the array
            };

        default:
            state;
    }
};
//store

const store = createStore(counterReducer);

store.subscribe(() => {
    console.log(store.getState());
});

// store.dispatch(incrementAction());
// store.dispatch(incrementAction());
// store.dispatch(incrementAction());
// store.dispatch(incrementCounterByValue(4));
// store.dispatch(decrementAction());
// store.dispatch(decrementAction());
// store.dispatch(resetAction());
store.dispatch(addUser('Edna'));

