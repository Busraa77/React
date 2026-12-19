import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'
import userReducer from '../redux/userSlice'

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        user: userReducer //Burada userSlice dosyasından reducer fonksiyonunu içeri aktarıyoruz.
    },
})