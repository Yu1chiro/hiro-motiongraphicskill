import React from "react";
import {Stage, Label, SceneBg} from "./kit";
import * as K from "./kit";

type Item = [string, React.ComponentType<any>, Record<string, unknown>?];
export const CATS: Record<string, Item[]> = {
  Transport: [["Plane", K.Plane], ["Car", K.Car], ["Bus", K.Bus], ["Train", K.Train], ["Ship", K.Ship], ["Truck", K.Truck], ["Motorbike", K.Motorbike], ["Bicycle", K.Bicycle], ["Rocket", K.Rocket]],
  Buildings: [["House", K.House], ["Skyscraper", K.Skyscraper], ["Cityscape", K.Cityscape], ["School", K.School], ["Hospital", K.Hospital], ["Mosque", K.Mosque], ["Torii", K.Torii], ["Pagoda", K.Pagoda], ["Factory", K.Factory], ["Bank", K.Bank], ["Shop", K.Shop]],
  Education: [["Book", K.Book], ["BookStack", K.BookStack], ["Pencil", K.Pencil], ["GradCap", K.GradCap], ["Blackboard", K.Blackboard], ["Globe", K.Globe], ["Lightbulb", K.Lightbulb], ["Atom", K.Atom], ["Calculator", K.Calculator], ["Backpack", K.Backpack], ["Clock", K.Clock], ["Trophy", K.Trophy], ["Flask", K.Flask]],
  Nature: [["Sun", K.Sun], ["Moon", K.Moon], ["Cloud", K.Cloud], ["RainCloud", K.RainCloud], ["Mountain", K.Mountain], ["Tree", K.Tree], ["Wave", K.Wave, {w: 240}], ["Star", K.Star], ["Flower", K.Flower], ["Sakura", K.Sakura]],
  People: [["Person", K.Person], ["student", K.Person, {role: "student", pose: "wave"}], ["teacher", K.Person, {role: "teacher", pose: "point"}], ["worker", K.Person, {role: "worker", pose: "think", skin: "#C98E66"}], ["doctor", K.Person, {role: "doctor", pose: "cheer", skin: "#8D5A3C"}], ["Crowd", K.Crowd, {n: 3, gap: 100}], ["Cat", K.Cat], ["Fish", K.Fish], ["Apple", K.Apple]],
  Objects: [["Phone", K.Phone], ["Laptop", K.Laptop], ["Coin", K.Coin], ["Gear", K.Gear], ["Lock", K.Lock], ["Heart", K.Heart], ["Check", K.Check], ["Cross", K.Cross], ["Question", K.Question], ["Exclaim", K.Exclaim], ["Magnifier", K.Magnifier], ["Bell", K.Bell], ["Mail", K.Mail], ["Wifi", K.Wifi], ["Chat", K.Chat], ["Target", K.Target], ["Flag", K.Flag], ["Calendar", K.Calendar], ["Shield", K.Shield], ["Document", K.Document]],
};

export const Gallery: React.FC<{cat: string; page?: number}> = ({cat, page = 0}) => {
  const items = CATS[cat].slice(page * 12, page * 12 + 12);
  return (
    <Stage breathe={false}>
      <SceneBg scene={3} preset="cream" grid="none" />
      <Label text={`${cat} ${page + 1}`} x={540} y={90} size={56} weight={900} />
      {items.map(([name, C, props], i) => {
        const x = 190 + (i % 3) * 350, y = 330 + Math.floor(i / 3) * 400;
        return (
          <g key={name}>
            <rect x={x - 165} y={y - 165} width={330} height={360} rx={28} fill="#fff" opacity=".7" />
            <C x={x} y={y} scale={0.9} {...(props ?? {})} />
            <Label text={name} x={x} y={y + 165} size={30} />
          </g>
        );
      })}
    </Stage>
  );
};
