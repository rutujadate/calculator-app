import { useState } from "react";
import "./Calculator.css";
export default function Calculator() {
    const [weight, setWeight] = useState();
    const [height, setHeight] = useState();
    const [select, setSelect] = useState();
    const[bmiOutput,setBmiOutput]=useState();
    function handleHeightChange(event) {
        setHeight(event.target.value);
    }
    function handleWeightChange(event) {
        setWeight(event.target.value);

    }
    function handleSelectChange(event) {
        setSelect(event.target.value)

    }
    function handleToConvert() {
        console.log(height, weight, select);
        let userHeight=(height/100)*(height/100);
        console.log(userHeight);
        let bmiOutput=weight/userHeight;
        if(bmiOutput<=18.4)
        {
            setBmiOutput("underWeight");
        }
        else if(bmiOutput>18.5 && bmiOutput<=24.9)
        {
            setBmiOutput("NormalWeight");
        }
        else if(bmiOutput>25.0 && bmiOutput<=39.90)
        {
            setBmiOutput("overWeight");
        }
        else{
            setBmiOutput("Your weight is out of range")
        }


    }
    function handleToReset() {

    }
    return (
        <div className="outerBody">
            <div className="calculatorBox">
                <div className="calculatorHeading">BMI Calculator</div>
                <div className="innerCalculatorBox">
                    <div>
                        <div  className="label"><label>Height :</label></div>
                        <input type="text" value={height} placeholder="Enter Height" onChange={handleHeightChange} className="heightInput" />
                        <select value={select} onChange={handleSelectChange} className="select">
                            <option>Feet</option>
                            <option>inches</option>
                            <option>Meter(m)</option>
                            <option>centimetres(Cm)</option>
                        </select>
                    </div>
                    <div>
                        <div className="label"><label>Weight :</label></div>
                        <input type="text" value={weight} placeholder="Enter Weight(kg)" onChange={handleWeightChange}  className="weightInput"/>
                    </div>

                    <div className="buttons">
                        <button onClick={handleToConvert}>Convert</button>
                        <button onClick={handleToReset}>Reset</button>
                    </div>
                    <div className="output">{bmiOutput}</div>
                </div>
            </div>

        </div>


    );
}