import React,{useState, useEffect} from 'react';

function Clock(){

    const [time, setTime] = useState(new Date());

    useEffect((()=>{
        const intervalId = setInterval(()=>{
            setTime(new Date())
        },1000);

        return (()=>{
            clearInterval(intervalId);
        })
    }),[])

    function formatTime(){
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();

        const meridiam = hours>=12?'PM':'AM';

        hours = hours % 12 || 12;

        return (`${appendZero(hours)} : ${appendZero(minutes)} : ${appendZero(seconds)} ${meridiam}`)
    }

    function appendZero(time){
        return (time<10?'0':'') + time;
    }



    return(<>
        <div className='clock-container'>
            <div>
                <h1>{formatTime()}</h1>
            </div>
        </div>
    </>);
}

export default Clock;