
"use client";

import { useEffect, useState } from "react";
import styles from "./Toast.module.css";

interface ToastProps {
    message: string;
    type?: "success" | "error" | "info";
    duration?: number;
    onClose: () => void;
}

export default function Toast({ message, type = "info", duration = 3000, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className={`${styles.toast} ${styles[type]}`}>
            <span>{type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}</span>
            {message}
        </div>
    );
}
