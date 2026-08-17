// Made with 💛 by Karim Saif
import * as React from "react"
import { useEffect, useRef, useState, useMemo } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

type PresetType = "Classic" | "Soft" | "Energetic" | "Deep" | "Minimal" | "Pulse" | "Custom"
type WaveShape = "Sine" | "Soft" | "Triangle" | "Square"
type Direction = "Forward" | "Reverse"
type ColorMode = "Solid" | "Gradient"

interface MotionPresetConfig {
    barCount: number
    amplitude: number
    frequency: number
    speed: number
    waveShape: WaveShape
}

const MOTION_PRESET_MAP: Record<Exclude<PresetType, "Custom">, MotionPresetConfig> = {
    Classic: { barCount: 23, amplitude: 20, frequency: 0.30, speed: 2.5, waveShape: "Sine" },
    Soft: { barCount: 18, amplitude: 10, frequency: 0.20, speed: 1.4, waveShape: "Soft" },
    Energetic: { barCount: 28, amplitude: 35, frequency: 0.42, speed: 5.0, waveShape: "Sine" },
    Deep: { barCount: 32, amplitude: 45, frequency: 0.18, speed: 1.8, waveShape: "Sine" },
    Minimal: { barCount: 12, amplitude: 8, frequency: 0.25, speed: 1.0, waveShape: "Sine" },
    Pulse: { barCount: 20, amplitude: 30, frequency: 0.55, speed: 3.8, waveShape: "Soft" },
}

interface Props {
    preset: PresetType
    barCount: number
    amplitude: number
    frequency: number
    waveShape: WaveShape
    speed: number
    direction: Direction
    phase: number
    colorMode: ColorMode
    barColor: string
    gradientStart: string
    gradientEnd: string
    backgroundColor: string
    waveWidth: number
    barSpacing: number
    barRadius: number
    fadeEdges: boolean
    interactive: boolean
    interactionStrength: number
    ariaLabel: string
}

function calculateWaveValue(theta: number, shape: WaveShape): number {
    const normTheta = ((theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)

    switch (shape) {
        case "Triangle": {
            const normalized = normTheta / (2 * Math.PI)
            return normalized < 0.5 ? 4 * normalized - 1 : 3 - 4 * normalized
        }
        case "Square":
            return Math.sin(theta) >= 0 ? 1 : -1
        case "Soft": {
            const rawSin = (Math.sin(theta) + 1) / 2
            const smooth = rawSin * rawSin * (3 - 2 * rawSin)
            return smooth * 2 - 1
        }
        case "Sine":
        default:
            return Math.sin(theta)
    }
}

function interpolateColor(color1: string, color2: string, factor: number): string {
    const hexToRgb = (hex: string) => {
        const clean = hex.replace("#", "")
        if (clean.length === 3) {
            return [
                parseInt(clean[0] + clean[0], 16),
                parseInt(clean[1] + clean[1], 16),
                parseInt(clean[2] + clean[2], 16),
            ]
        }
        return [
            parseInt(clean.substring(0, 2), 16) || 0,
            parseInt(clean.substring(2, 4), 16) || 0,
            parseInt(clean.substring(4, 6), 16) || 0,
        ]
    }

    const rgb1 = hexToRgb(color1)
    const rgb2 = hexToRgb(color2)

    const r = Math.round(rgb1[0] + (rgb2[0] - rgb1[0]) * factor)
    const g = Math.round(rgb1[1] + (rgb2[1] - rgb1[1]) * factor)
    const b = Math.round(rgb1[2] + (rgb2[2] - rgb1[2]) * factor)

    return `rgb(${r}, ${g}, ${b})`
}

export default function AnimatedWave(props: Props) {
    const {
        preset = "Classic",
        barCount = 23,
        amplitude = 20,
        frequency = 0.3,
        speed = 2.5,
        waveShape = "Sine",
        direction = "Forward",
        phase = 0,
        colorMode = "Solid",
        barColor = "#ffffff",
        gradientStart = "#a855f7",
        gradientEnd = "#06b6d4",
        backgroundColor = "#000000",
        waveWidth = 100,
        barSpacing = 0,
        barRadius = 0,
        fadeEdges = false,
        interactive = true,
        interactionStrength = 1.5,
        ariaLabel = "",
    } = props

    const isStatic = useIsStaticRenderer()
    const waveRefs = useRef<(HTMLDivElement | null)[]>([])
    const containerRef = useRef<HTMLDivElement | null>(null)
    const [isInView, setIsInView] = useState(false)
    const animationFrameRef = useRef<number | null>(null)
    const hoverScaleRef = useRef(1)
    const targetHoverScaleRef = useRef(1)

    const activeMotionConfig: MotionPresetConfig = useMemo(() => {
        if (preset !== "Custom" && MOTION_PRESET_MAP[preset]) {
            return MOTION_PRESET_MAP[preset]
        }
        return { barCount, amplitude, frequency, speed, waveShape }
    }, [preset, barCount, amplitude, frequency, speed, waveShape])

    useEffect(() => {
        if (!interactive) {
            targetHoverScaleRef.current = 1
            hoverScaleRef.current = 1
        }
    }, [interactive])

    useEffect(() => {
        if (isStatic || typeof window === "undefined" || !("IntersectionObserver" in window)) return

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries
                if (entry) setIsInView(entry.isIntersecting)
            },
            { threshold: 0.1 }
        )

        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [isStatic])

    useEffect(() => {
        if (isStatic || !isInView) {
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current)
                animationFrameRef.current = null
            }
            return
        }

        const dirFactor = direction === "Reverse" ? -1 : 1

        const animateWave = (currentTime: number) => {
            hoverScaleRef.current += (targetHoverScaleRef.current - hoverScaleRef.current) * 0.1

            const t = (currentTime / 1000) * activeMotionConfig.speed * dirFactor
            const effectiveAmplitude = activeMotionConfig.amplitude * hoverScaleRef.current

            waveRefs.current.forEach((element, index) => {
                if (!element) return
                const theta = t + index * activeMotionConfig.frequency + phase
                const offset = effectiveAmplitude * calculateWaveValue(theta, activeMotionConfig.waveShape)
                element.style.transform = `translate3d(0, ${offset}px, 0)`
            })

            animationFrameRef.current = requestAnimationFrame(animateWave)
        }

        animationFrameRef.current = requestAnimationFrame(animateWave)

        return () => {
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current)
                animationFrameRef.current = null
            }
        }
    }, [isStatic, isInView, activeMotionConfig, direction, phase])

    const handleMouseEnter = () => {
        if (interactive) targetHoverScaleRef.current = interactionStrength
    }

    const handleMouseLeave = () => {
        if (interactive) targetHoverScaleRef.current = 1
    }

    const isDecorative = !ariaLabel || ariaLabel.trim() === ""

    return (
        <div
            ref={containerRef}
            aria-hidden={isDecorative ? true : undefined}
            aria-label={!isDecorative ? ariaLabel : undefined}
            role={!isDecorative ? "img" : undefined}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                backgroundColor,
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                alignItems: "center",
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    width: `${waveWidth}%`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    gap: `${barSpacing}px`,
                }}
            >
                {Array.from({ length: activeMotionConfig.barCount }).map((_, index) => {
                    const total = activeMotionConfig.barCount
                    const factor = total > 1 ? index / (total - 1) : 0
                    const fill = colorMode === "Gradient"
                        ? interpolateColor(gradientStart, gradientEnd, factor)
                        : barColor

                    let opacity = 1
                    if (fadeEdges) {
                        const mid = (total - 1) / 2
                        const dist = Math.abs(index - mid) / (mid || 1)
                        opacity = Math.max(0.15, 1 - dist * 0.7)
                    }

                    return (
                        <div
                            key={index}
                            ref={(el) => {
                                waveRefs.current[index] = el
                            }}
                            style={{
                                height: `${index + 1}px`,
                                backgroundColor: fill,
                                borderRadius: `${barRadius}px`,
                                opacity,
                                willChange: isStatic ? "auto" : "transform",
                                width: "100%",
                            }}
                        />
                    )
                })}
            </div>
        </div>
    )
}

addPropertyControls(AnimatedWave, {
    preset: {
        type: ControlType.Enum,
        title: "Preset",
        options: ["Classic", "Soft", "Energetic", "Deep", "Minimal", "Pulse", "Custom"],
        optionTitles: ["Classic", "Soft", "Energetic", "Deep", "Minimal", "Pulse", "Custom"],
        defaultValue: "Classic",
    },
    barCount: {
        type: ControlType.Number,
        title: "Bar Count",
        min: 6,
        max: 50,
        step: 1,
        defaultValue: 23,
        hidden: (props) => props.preset !== "Custom",
    },
    amplitude: {
        type: ControlType.Number,
        title: "Amplitude",
        min: 2,
        max: 80,
        step: 1,
        defaultValue: 20,
        hidden: (props) => props.preset !== "Custom",
    },
    frequency: {
        type: ControlType.Number,
        title: "Frequency",
        min: 0.05,
        max: 1,
        step: 0.02,
        defaultValue: 0.3,
        hidden: (props) => props.preset !== "Custom",
    },
    waveShape: {
        type: ControlType.Enum,
        title: "Wave Shape",
        options: ["Sine", "Soft", "Triangle", "Square"],
        optionTitles: ["Sine", "Soft", "Triangle", "Square"],
        defaultValue: "Sine",
        hidden: (props) => props.preset !== "Custom",
    },
    speed: {
        type: ControlType.Number,
        title: "Speed",
        min: 0.2,
        max: 10,
        step: 0.1,
        defaultValue: 2.5,
        hidden: (props) => props.preset !== "Custom",
    },
    direction: {
        type: ControlType.Enum,
        title: "Direction",
        options: ["Forward", "Reverse"],
        optionTitles: ["Forward", "Reverse"],
        defaultValue: "Forward",
    },
    phase: {
        type: ControlType.Number,
        title: "Phase Offset",
        min: -6.28,
        max: 6.28,
        step: 0.1,
        defaultValue: 0,
    },
    colorMode: {
        type: ControlType.Enum,
        title: "Color Mode",
        options: ["Solid", "Gradient"],
        optionTitles: ["Solid", "Gradient"],
        defaultValue: "Solid",
    },
    barColor: {
        type: ControlType.Color,
        title: "Bar Color",
        defaultValue: "#ffffff",
        hidden: (props) => props.colorMode === "Gradient",
    },
    gradientStart: {
        type: ControlType.Color,
        title: "Start Color",
        defaultValue: "#a855f7",
        hidden: (props) => props.colorMode === "Solid",
    },
    gradientEnd: {
        type: ControlType.Color,
        title: "End Color",
        defaultValue: "#06b6d4",
        hidden: (props) => props.colorMode === "Solid",
    },
    backgroundColor: {
        type: ControlType.Color,
        title: "Background",
        defaultValue: "#000000",
    },
    waveWidth: {
        type: ControlType.Number,
        title: "Wave Width (%)",
        min: 10,
        max: 100,
        step: 1,
        unit: "%",
        defaultValue: 100,
    },
    barSpacing: {
        type: ControlType.Number,
        title: "Bar Spacing",
        min: 0,
        max: 20,
        step: 1,
        unit: "px",
        defaultValue: 0,
    },
    barRadius: {
        type: ControlType.Number,
        title: "Corner Radius",
        min: 0,
        max: 50,
        step: 1,
        unit: "px",
        defaultValue: 0,
    },
    fadeEdges: {
        type: ControlType.Boolean,
        title: "Fade Edges",
        defaultValue: false,
    },
    interactive: {
        type: ControlType.Boolean,
        title: "Interactive",
        defaultValue: true,
    },
    interactionStrength: {
        type: ControlType.Number,
        title: "Hover Intensity",
        min: 1,
        max: 3,
        step: 0.1,
        defaultValue: 1.5,
        hidden: (props) => !props.interactive,
    },
    ariaLabel: {
        type: ControlType.String,
        title: "Aria Label",
        defaultValue: "",
    },
})

// Made with 💛 by Karim Saif
