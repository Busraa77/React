import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    users: [],
    loading: true
}

export const getAllUsers = createAsyncThunk('user/getAllUsers', async () => {
    const res = await axios.get(
        'https://jsonplaceholder.typicode.com/users'
    );
    console.log(res.data);
    return res.data;
}
);
export const userSlice = createSlice({
    name: 'user',
    initialState,//ikisi aynı isim vermeye gerek yok.
    reducers: {
        //http isteği olmazsa kullanılır.
    },
    extraReducers: (builder) => {
        //http isteği olursa kullanılır.

        /*API isteğimiz başarılı olduğunda gelen kullanıcılar action.payload içerisinde bulunur. */
        builder.addCase(getAllUsers.fulfilled, (state, action) => {
            state.users = action.payload;
            state.loading = false;
        });
    }

})

export const { } = userSlice.actions
/*userSlice.actions içinde tanımladığın reducer fonksiyonlarına karşılık gelen action creator'lar bulunur. */

export default userSlice.reducer //slice'ın reducer fonksiyonunu dışarı aktarır. store.js içerisinde kullanırız: