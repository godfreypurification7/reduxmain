const { createStore } = require('redux');
//define conststant
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
///state

const initialCounterState = {
    count: 0,
}
//action-object -type, payload
//increment
const incrementCounter = () => {
    return {
        type: INCREMENT,
    };
};
//decrement
const decrementCounter = () => {
    return {
        type: DECREMENT,
    };
};

///create reducer for counter
const counterReducer = (state = initialCounterState, action) => {
    switch (action.type) {
        case INCREMENT:
            return {
                ...state,
                count: state.count + 1
            }


        case DECREMENT:
            return {
                ...state,
                count: state.count - 1
            }

        default:
            state;
    }
}

//reduct
//store-- getState(), dispatch(), subcribed()

const store = createStore(counterReducer);

store.subscribe(() => {
    console.log(store.getState());
})

//dispatch action 
store.dispatch(incrementCounter())
store.dispatch(incrementCounter())
store.dispatch(incrementCounter())
store.dispatch(decrementCounter())