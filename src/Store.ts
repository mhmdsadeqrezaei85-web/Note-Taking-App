import { configureStore } from "@reduxjs/toolkit";
import NoteTypeBoxReducer from '../NoteTypeBox';
import NotesSliceReducer from '../noteSlice';

export const store = configureStore({
    reducer:{
        typeBox:NoteTypeBoxReducer,
        notes:NotesSliceReducer
    },
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;