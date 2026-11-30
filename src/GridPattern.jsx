import { useId } from 'react';

/**
 * Designali-style SVG grid pattern (JSX port).
 * Used as a decorative floor / card backdrop; aria-hidden.
 */
export function GridPattern({
    width = 40,
    height = 40,
    x = 0,
    y = 0,
    squares,
    className = '',
    ...props
}) {
    const patternId = useId();

    return (
        <svg aria-hidden="true" className={className} {...props}>
            <defs>
                <pattern
                    id={patternId}
                    width={width}
                    height={height}
                    patternUnits="userSpaceOnUse"
                    x={x}
                    y={y}
                >
                    <path d={`M.5 ${height}V.5H${width}`} fill="none" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
            {squares ? (
                <svg x={x} y={y} className="overflow-visible">
                    {squares.map(([sx, sy], index) => (
                        <rect
                            key={`${sx}-${sy}-${index}`}
                            strokeWidth={0}
                            width={width + 1}
                            height={height + 1}
                            x={sx * width}
                            y={sy * height}
                        />
                    ))}
                </svg>
            ) : null}
        </svg>
    );
}
