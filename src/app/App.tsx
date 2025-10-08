import './App.css'
import {Button} from "../common/components/Button/Button.tsx";
import {TimerDisplay} from "../features/pomodoro/ui/Timer/TimerDisplay/TimerDisplay.tsx";
import {useEffect, useState} from "react";

function App() {

    const [timer, setTimer] = useState(25*60);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (isRunning) {
            const idInterval = setInterval(() => {
                setTimer(prev => {
                    if (prev <= 0) {
                        clearInterval(idInterval);
                        setIsRunning(false);
                        return 2
                    }
                    return (prev - 1)
                });
            }, 1000)

            return () => {
                clearInterval(idInterval)
            }
        }

    }, [isRunning])

    const fnFormat = (value: number) => {
        const minutes = Math.floor(value / 60).toString().padStart(2, "0");
        const seconds = (value%60).toString().padStart(2, "0");
        return minutes + ':' + seconds
    }


    //button
    const onClickStartHandler = () => {
        setIsRunning(!isRunning);
    }

    const onClickReserHandler = () => {
        setTimer(25*60);
    }

    return (
        <div className="App">
            <TimerDisplay value={fnFormat(timer)} />
            <Button title={'reset'} callback={onClickReserHandler} />
            <Button title={!isRunning ? 'start' : 'pause'} callback={onClickStartHandler} />
        </div>

    )
}

export default App
