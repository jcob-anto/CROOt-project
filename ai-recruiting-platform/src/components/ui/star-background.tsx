"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const StarBackground = () => {
    const [stars, setStars] = useState<{ id: number; top: string; left: string; size: number; duration: number; delay: number }[]>([]);

    useEffect(() => {
        const newStars = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: Math.random() * 2 + 1,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
        }));
        setStars(newStars);
    }, []);

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-0" />

            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full bg-yellow-200/20"
                    style={{
                        top: star.top,
                        left: star.left,
                        width: star.size,
                        height: star.size,
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Shooting Stars */}
            <ShootingStar delay={2} top="10%" left="0%" />
            <ShootingStar delay={7} top="30%" left="80%" />
            <ShootingStar delay={12} top="60%" left="10%" />
        </div>
    );
};

const ShootingStar = ({ delay, top, left }: { delay: number; top: string; left: string }) => (
    <motion.div
        className="absolute w-32 h-[1px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent"
        style={{ top, left, rotate: "45deg" }}
        initial={{ opacity: 0, x: -100, y: -100 }}
        animate={{ opacity: [0, 1, 0], x: 200, y: 200 }}
        transition={{
            duration: 1,
            repeat: Infinity,
            delay: delay,
            repeatDelay: 5,
            ease: "linear"
        }}
    />
);
