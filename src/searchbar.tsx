import { useState } from "react";
import AddNote from "./addNote"
import AddNoteButton from "./AddNoteButton";
import { SearchIcon } from "./icons"
import { useDispatch } from "react-redux";
import { SetSearchText } from "../noteSlice";


function SearchBar(){
    const dispatch = useDispatch()
    const [isOpen, setIsOpen] = useState(false);
    return(
        <div className="flex items-center justify-between mt-4">
            <div className="flex items-center  h-12 w-6xl rounded-2xl border-gray-300 border-2 pl-4">
                <SearchIcon/>
                
                <input className="w-full h-full outline-none px-3" type="text" placeholder="Search . . ." onChange={(e)=>{dispatch(SetSearchText(e.target.value))}}></input>
                </div>
            <div>
                <AddNoteButton onClick={() => setIsOpen(true)}/>
                    {isOpen && <AddNote onClose={()=>setIsOpen(false)}/>} 
            </div>
        </div>
    )
}

export default SearchBar