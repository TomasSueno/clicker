'use client'

import Image from "next/image";
import { useState } from "react"
import { useEffect } from "react";

import appleImage from "./images/apple.avif";
import proteinImage from "./images/protein.png";
import vegetableImage from "./images/vegetable.jpg";
import gymImage from "./images/gym.webp";
import mealImage from "./images/meal.png";
import steroidsImage from "./images/steroids.jpg";

export default function Home() {
  const [money, setMoney] = useState(0);
  const [clickValue, setClickValue] = useState(1);
  const [passiveIncome, setPassiveIncome] = useState(0);
  const [challengeTime, setChallengeTime] = useState(0);

  const [appleCost, setAppleCost] = useState(80);
  const [proteinCost, setProteinCost] = useState(310);
  const [vegetableCost, setVegetableCost] = useState(1420);
  const [gymCost, setGymCost] = useState(5999);
  const [mealCost, setMealCost] = useState(23650);
  const [steroidCost, setSteroidCost] = useState(1000000);
  
  const [appleCount, setAppleCount] = useState(0);
  const [proteinCount, setProteinCount] = useState(0);
  const [vegetableCount, setVegetableCount] = useState(0);
  const [gymCount, setGymCount] = useState(0);
  const [mealCount, setMealCount] = useState(0);
  const [steroidCount, setSteroidCount] = useState(0);

  function moneyButtonClick() {
    setMoney(money + clickValue);
  }

    useEffect(() => {
    const interval = setInterval(() => {
      setMoney((prevMoney) => prevMoney+passiveIncome/10);
    }, 100)
    return () => clearInterval(interval);
  }, [passiveIncome])

  function buyApples() {
    if(money >= appleCost) {
      setAppleCount(appleCount+1);
      setMoney(money - appleCost);
      setAppleCost(appleCost + Math.round(appleCost/2.36));
      setPassiveIncome(passiveIncome+1);
    }
    else {
      alert("You dont have enough money for apples");
    }
  }

  function buyProtein() {
    if(money >= proteinCost) {
      setProteinCount(proteinCount+1)
      setMoney(money - proteinCost)
      setProteinCost(proteinCost + Math.round(proteinCost/2.20));
      setClickValue(clickValue+1)
    }
    else {
      alert("You dont have enough money for protein");
    }
  }

    function buyVegetables() {
    if(money >= vegetableCost) {
      setVegetableCount(vegetableCount+1);
      setMoney(money - vegetableCost);
      setVegetableCost(vegetableCost + Math.round(vegetableCost/2.28));
      setPassiveIncome(passiveIncome+10);
    }
    else {
      alert("You dont have enough money for vegetables");
    }
  }

    function buyGymSeasonTicket() {
    if(money >= gymCost) {
      setGymCount(gymCount+1);
      setMoney(money - gymCost);
      setGymCost(gymCost + Math.round(gymCost/2.26));
      setClickValue(clickValue+6)
    }
    else {
      alert("You dont have enough money for season tickets");
    }
  }

  function buyMeal() {
    if(money >= mealCost) {
      setMealCount(mealCount+1);
      setMoney(money - mealCost);
      setMealCost(mealCost + Math.round(mealCost/2.19));
      setPassiveIncome(passiveIncome+200);
    }
    else {
      alert("You dont have enough money for meal");
    }
  }

  function buySteroid() {
    if(money >= steroidCost) {
      setSteroidCount(steroidCount+1)
      setMoney(money - steroidCost)
      setSteroidCost(steroidCost + Math.round(steroidCost/2));
      setClickValue(clickValue+80)
    }
    else {
      alert("You dont have enough money for steroids");
    }
  }

    useEffect(() => {
    const interval = setInterval(() => {
      setChallengeTime((prevTime) => prevTime+1)
    if(money >= 100000) {
      setChallengeTime(challengeTime + 1);
    }
    }, 1000)
    return () => clearInterval(interval);
  });

  return (
    <>
    {money < 100000 ?
    <>
    {/* <p>{challengeTime}</p> */}
      <p className="actualMoney">Actual money: {Math.round(money)} $</p>
      <button className="clickerButton" onClick={moneyButtonClick}>Click and get more money</button> 

      <div className="productsContainer">
      <div className="upgradeSection">
        <Image className="productImage" src={appleImage} alt="apple"/>
        <h1>Apple seller</h1>
        <p>Selling apples create easy and helpful passive income. For every apple you get 1 $ per second.</p>
        {appleCount == 1 ? <p>You already buy it {appleCount} time </p> : <p>You already buy it {appleCount} times.</p>}
        <button className="buyButton" onClick={buyApples}>Buy for {appleCost} $</button>
      </div>

    {appleCount > 0 ?
      <div className="upgradeSection">
        <Image className="productImage" src={proteinImage} alt="protein"/>
        <h1>Protein helper</h1>
        <p>Thank of protein you gain a bigger and stronger fingers. For every protein you get 1 $ more for tap.</p>
        {proteinCount == 1 ? <p>You already buy it {proteinCount} time </p> : <p>You already buy it {proteinCount} times.</p>}
        <button className="buyButton" onClick={buyProtein}>Buy for {proteinCost} $</button>
      </div> : <></>
      }

      {proteinCount > 0 ?
      <div className="upgradeSection">
        <Image className="productImage" src={vegetableImage} alt="vegetable"/>
        <h1>Vegetable boss</h1>
        <p>Selling vegetable create big passive income. For every vegetable you get 13 $ per second.</p>
        {vegetableCount == 1 ? <p>You already buy it {vegetableCount} time </p> : <p>You already buy it {vegetableCount} times.</p>}
        <button className="buyButton" onClick={buyVegetables}>Buy for {vegetableCost} $</button>
      </div> : <></>
      }

      {vegetableCount > 0 ?
      <div className="upgradeSection">
        <Image className="productImage" src={gymImage} alt="gym man"/>
        <h1>Gym master</h1>
        <p>For every season ticket to gym you have stronger tap. For every season ticket you get 10 $ more per tap.</p>
        {gymCount == 1 ? <p>You already buy it {gymCount} time </p> : <p>You already buy it {gymCount} times.</p>}
        <button className="buyButton" onClick={buyGymSeasonTicket}>Buy for {gymCost} $</button>
      </div> : <></>
      }

    {gymCount > 0 ?
      <div className="upgradeSection">
        <Image className="productImage" src={mealImage} alt="meal"/>
        <h1>Meal deal</h1>
        <p>You find a hole in market - selling the best meals in market. For every meal you get 200 $ per second.</p>
        {mealCount == 1 ? <p>You already buy it {mealCount} time </p> : <p>You already buy it {mealCount} times.</p>}
        <button className="buyButton" onClick={buyMeal}>Buy for {mealCost} $</button>
      </div> : <></>
      }

      {mealCount > 0 ?
      <div className="upgradeSection">
        <Image className="productImage" src={steroidsImage} alt="steroid"/>
        <h1>Steroid human</h1>
        <p>For gaining steroids you are much stronger human then before. For every steroid you get 80 $ per tap.</p>
        {steroidCount == 1 ? <p>You already buy it {steroidCount} time </p> : <p>You already buy it {steroidCount} times.</p>}
        <button className="buyButton" onClick={buySteroid}>Buy for {steroidCost} $</button>
      </div> : <></>
      }
      </div>
    </> :
    <h1>You are winner of this game. It take {challengeTime} seconds, {Number.parseFloat(challengeTime / 60).toFixed(2)} minutes, {Number.parseFloat(challengeTime / 3600).toFixed(3)} hours and {Number.parseFloat(challengeTime / 86400).toFixed(4)} days to win that. Congrats. You are better then 99% of players.</h1>
    }
    </>
  );
}