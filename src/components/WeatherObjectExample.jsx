import React, { useState } from "react";
import styles from '../Style/UseState.module.css'

export default function WeatherObjectExample(){
    const [weather , setWeather]=useState({
        city:'tunis',
        temperature:25,
        condition:'Ensoleillé',
    })
}