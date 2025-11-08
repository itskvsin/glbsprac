"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Watchman_of_doom_redesign_version_2 } from "./Watchman_of_doom_redesign_version_2";
// import { Model } from "./";
import { Hostel_tree_stylized_landscape } from "./Hostel_tree_stylized_landscape";
import { Cc0__pomelo_citrus_maxima } from "./Cc0__pomelo_citrus_maxima";
import { Asian_buildings_set } from "./Asian_buildings_set";
import { Idk } from "./Idk";
import { TwinkleSparlke } from "./TwinkleSparlke";

export default function Test() {
  return (
    <div className="h-screen">
      <Canvas className="h-screen flex items-center justify-center">
        <ambientLight intensity={-20} />
        <directionalLight position={[10, 10, 5]} intensity={60} />
        <OrbitControls enableDamping enableZoom />
        <Watchman_of_doom_redesign_version_2 />
        {/* <Model /> */}
      </Canvas>
      <Canvas>
        <OrbitControls enableDamping enableZoom />
        <ambientLight intensity={6} />
        <directionalLight position={[20, 20, 5]} intensity={-10} />
        <Hostel_tree_stylized_landscape />
      </Canvas>
      <Canvas className="bg-black">
        <OrbitControls enableDamping enableZoom />
        <ambientLight intensity={6} />
        <directionalLight position={[10, 10, 5]} intensity={20} />
        <Cc0__pomelo_citrus_maxima />
      </Canvas>
      <Canvas className="bg-black">
        <OrbitControls enableDamping enableZoom />
        <ambientLight intensity={6} />
        {/* <directionalLight position={[20, 20, 5]} intensity={10} /> */}
        <directionalLight position={[10, 10, 5]} intensity={20} />
        <Idk />
        <TwinkleSparlke />
      </Canvas>
      <Canvas className="bg-black">
        <OrbitControls enableDamping enableZoom />
        <ambientLight intensity={6} />
        <directionalLight position={[20, 20, 5]} intensity={20} />
        <Asian_buildings_set />
      </Canvas>
    </div>
  );
}
