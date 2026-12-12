import './App.css'
import { NoteCardComponent } from './NoteCard';
import SearchBar from './searchbar';
import Sidebar from './Sidebar';

function App() {
    return (
        <div className='min-h-screen flex flex-col md:flex-row'>
            <div className='w-full md:w-64 shrink-0 bg-gray-200'>
                <Sidebar />
            </div>

            <div className='flex-1 min-w-0'>

                <div className='px-4 md:px-8'>
                    <SearchBar />
                </div>

                <div className='border-t border-gray-300 mx-4 md:mx-8 mt-8'></div>
                <div className='p-3 md:p-6'>
                    <NoteCardComponent />
                </div>

            </div>
        </div>

    )
}

export default App