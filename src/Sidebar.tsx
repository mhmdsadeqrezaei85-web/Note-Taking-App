import { Fragment } from 'react/jsx-runtime';
import './App.css'
import { AllNetesIcon, PinedIcon, SettingIcon, TrashIcon } from './icons';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from './Store';
import { ChangeCategorie } from '../noteSlice';
function Sidebar() {
    const dispatch = useDispatch<AppDispatch>()
    return (
        <Fragment>
            <div className='w-full min-h-fit md:min-h-screen md:h-screen flex flex-col bg-gray-200 p-4 md:p-6'>
                <div className='text-3xl text-center my-4 md:my-8'>notes</div>
                <div className='flex flex-row md:flex-col gap-2 md:gap-4'>

                    <div className='flex flex-col cursor-default select-none gap-6 w-full'>
                        <div className='flex w-full h-12 items-center'>
                            <div onClick={()=>dispatch(ChangeCategorie("All Notes"))} className='flex items-center pl-4'>
                                <AllNetesIcon />
                            </div>
                        </div>
                        <div className='flex w-full h-12 items-center'>
                            <div className='flex items-center pl-4'>
                                <PinedIcon />
                            </div>    
                        </div>
                        <div className='flex w-full h-12 items-center'>
                            <div className='flex items-center pl-4'>
                                <TrashIcon />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='border-t border-gray-300 mx-8'></div>
            <div className='h-1/2 flex flex-col'>
                <div className='flex justify-center text-gray-500'>categories</div>

                <div className='flex flex-col cursor-default select-none gap-6 w-full mt-12'>
                
                        <div onClick={()=>dispatch(ChangeCategorie("Job"))} className='flex w-full h-12 items-center'>                   
                            <div className='w-4 h-4 rounded-full bg-amber-400 mx-4'></div>
                            <div>job</div>                                                
                        </div>

                    <div onClick={()=>dispatch(ChangeCategorie("Home"))} className='flex w-full h-12 items-center'>
                        <div className='w-4 h-4 rounded-full bg-blue-400 mx-4'></div>
                        <div>home</div>
                    </div>

                    <div onClick={()=>dispatch(ChangeCategorie("Personal"))} className='flex w-full h-12 items-center'>
                        <div className='w-4 h-4 rounded-full bg-green-400 mx-4'></div>
                        <div>personal</div>
                    </div>

                </div>


                <div className='mt-auto'>
                    <div className='flex w-72 h-12 justify-center items-center'><SettingIcon /></div>
                </div>
            </div>
        </Fragment>
    )
}
export default Sidebar