function Input({type , eyeicon, placeholder}:{type:string, eyeicon:boolean, placeholder:string}){

    return(
        <>
        <div className="p-2 m-2 flex space-x-2">
            <input type={type} placeholder={placeholder}  
            className="border border-gray-600 rounded-lg px-4 py-2 
                   focus:outline-none focus:ring-2 focus:ring-blue-500
                   shadow-sm"></input>

        {eyeicon == true && <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>}

        </div>
        </>
    )

}
export default Input