import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./Store";
import { OpenTheBox, SelectedOption } from "../NoteTypeBox";
import { useState } from "react";
import { AddNote } from "../noteSlice";


type Props = {
    onClose: () => void;
}

function AddNoteform({ onClose }: Props) {
    const dispatch = useDispatch<AppDispatch>()
    const { isOpen, SelectOption } = useSelector(
        (state: RootState) => state.typeBox
    )
    const Options = ["Job", "Home", "Personal"]
    const [Tittle, setTittle] = useState("")
    const [explanation, setExplanation] = useState("")
    
    
    const CreateButton = ()=>{

        const NewNote = {
            NoteId : Date.now(),
            NoteTittle : Tittle,
            NoteExplanation : explanation,
            NoteCategori : SelectOption
        }
        dispatch(AddNote(NewNote))
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="relative flex flex-col w-1/6 h-3/6 bg-gray-500 rounded-2xl">
                <input
                    value={Tittle}
                    maxLength={20}
                    onChange={(e) => setTittle(e.target.value)}
                    className="bg-white mx-4 p-2 rounded-xl mt-4"
                    placeholder="Note Tittle"
                />
                <textarea
                    value={explanation}
                    maxLength={150}
                    onChange={(e)=>setExplanation(e.target.value)}
                    className="bg-white mx-4 rounded-xl h-36 mt-4 p-2 resize-none wrap-break-word whitespace-pre-wrap"
                    placeholder="Explanations..."
                />

                <div className="relative mx-4 mt-4">
                    <button className="w-full p-3 bg-white border rounded-lg flex justify-between" onClick={() => dispatch(OpenTheBox())}>{SelectOption}</button>
                    {isOpen && (
                        <div className="absolute top-full left-0 mt-2 w-full bg-white border rounded-lg shadow-lg z-100">

                            {Options.map((option) => (
                                <div key={option} className={`p-3 hover:bg-gray-100 cursor-pointer ${option === "Job" ? "bg-amber-400" : option === "Home" ? "bg-blue-400" : "bg-green-400"}`} onClick={() => dispatch(SelectedOption(option))}>{option}</div>
                            ))

                            }

                        </div>
                    )}
                </div>
                <div className="flex mt-auto mb-3">
                    <button onClick={onClose} className="flex-1 rounded-2xl bg-amber-400 mx-4">Cancel</button>
                    <button onClick={CreateButton} className="flex-1 bg-fuchsia-600 rounded-2xl mx-4">Create</button>
                </div>
            </div>
        </div>
    )
}
export default AddNoteform