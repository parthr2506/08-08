import { createSlice } from '@reduxjs/toolkit'
import { nanoid } from '@reduxjs/toolkit';
const initialState = [];


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        add(state, action) {
            state.push({ ...action.payload, itemid: nanoid() })
        },
        remove(state, action) {
            const productId = action.payload;
            const index = state.findIndex((item) => item.itemid === productId)
            if (index !== -1) {
                state.splice(index, 1)
            }
        }
    }

})
export const { add, remove } = cartSlice.actions
export default cartSlice.reducer;