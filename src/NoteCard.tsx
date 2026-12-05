import { useDispatch, useSelector} from "react-redux"
import type { AppDispatch, RootState } from './Store';
import { DelNote } from "../noteSlice";

function NoteTypeColor(categori:string){
    switch(categori){

        case "Home":
            return "bg-blue-400"

        case "Job":
            return "bg-amber-400"

        case "Personal":
            return "bg-green-400"

        default:
            return "bg-black"
    }
}

export const NoteCardComponent = ()=>{
    const notes = useSelector(
        (state : RootState)=> state.notes.notes
    )

    const SelectedCategorie = useSelector(
        (state :RootState)=>state.notes.SelectedCategorie
    )

    const SearchText = useSelector(
        (state:RootState)=>state.notes.SearchText
    )

    const FilterNotes = notes.filter(note =>{

        const SearchNote = note.NoteTittle.toLowerCase().includes(SearchText.toLowerCase())
        if(SelectedCategorie === "All Notes"){
            return true
        }
        return note.NoteCategori === SelectedCategorie
    })
    const dispatch = useDispatch<AppDispatch>()
    return( 
            <div className="grid grid-cols-6 gap-4 p-4 wrap-break-word">
    {FilterNotes.map((note) => (
        <div key={note.NoteId} className="flex flex-col bg-white p-4 rounded-xl shadow w-60 h-90">
        <div className={`h-4 ${NoteTypeColor(note.NoteCategori)}`}></div>
            <h2 className="text-lg font-bold">
                {note.NoteTittle}
            </h2>

            <p className="mt-8 text-gray-600 whitespace-pre-wrap">
                {note.NoteExplanation}
            </p>

            {/* <span className="mt-3 inline-block text-sm text-blue-500">
                {note.NoteCategori}
            </span> */}
            <button onClick={()=>dispatch(DelNote(note.NoteId))} className="mt-auto bg-black text-white rounded-2xl">DELET</button>
        </div>
    ))}
</div>
    )
}