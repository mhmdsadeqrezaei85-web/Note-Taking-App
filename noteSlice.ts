import { createSlice } from "@reduxjs/toolkit";


export type Note = {
    NoteId : number
    NoteTittle : string
    NoteExplanation : string
    NoteCategori : string
}

type NoteState = {
    notes : Note[]
    SelectedCategorie:string
}

const initialState: NoteState = {
    notes: [],
    SelectedCategorie:"All Notes"
};
const NotesSlice = createSlice({
    name:"notes",
    initialState,

    reducers:{
        AddNote:(state,action)=>{
            state.notes.push(action.payload)
        },

        DelNote:(state,action)=>{
            state.notes = state.notes.filter(
                note => note.NoteId !== action.payload
            )
        },
        ChangeCategorie:(state,action)=>{
            state.SelectedCategorie = action.payload
        }
    }
})

export const {AddNote,DelNote,ChangeCategorie} = NotesSlice.actions 
export default NotesSlice.reducer