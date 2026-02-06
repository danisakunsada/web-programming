"use client"
import { useState } from "react"

function LightPage() {
    const [isLightOn, setIsLightOn] = useState(false);
    return (
        <div>

            <div className="flex justify-center"> 
                <button type="button"
                    className="bg-green-500 p-5 rounded-2xl text-xl cursor-pointer hover:bg-red-400"
                    onClick={() => setIsLightOn(!isLightOn)}>

                    </button>
            <div>
                
                    {isLightOn ? (
                        "แก็งน้ำไม่อาบ"
                    ) : (
                        "แก็งน้ำอาบ"
                    )}
                </div>            


            </div>
        </div>
    )
}
export default LightPage;