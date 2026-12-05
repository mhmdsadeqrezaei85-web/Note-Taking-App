import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


export type Note = {
    NoteId : number
    NoteTittle : string
    NoteExplanation : string
    NoteCategori : string
}

type NoteState = {
    notes : Note[]
    SelectedCategorie:string
    SearchText:string
}

const initialState: NoteState = {
    notes: [],
    SelectedCategorie:"All Notes",
    SearchText:""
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
        },
        SetSearchText:(state,action:PayloadAction<string>)=>{
            state.SearchText = action.payload
        }
    }
})

export const {AddNote,DelNote,ChangeCategorie,SetSearchText} = NotesSlice.actions 
export default NotesSlice.reducer