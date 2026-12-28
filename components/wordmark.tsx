// Simplified vector outlines of the three letters in the supplied 362 × 104 mark.
// The optional projection is applied to the outline so the sign follows the panel.
type Project = (x: number, y: number) => [number, number]
export function Wordmark({
  project = (x, y) => [x, y],
}: {
  project?: Project
}) {
  function outline(path: string) {
    return path.replace(/(\d+),(\d+)/g, (_, x, y) =>
      project(+x, +y)
        .map((v) => +v.toFixed(2))
        .join(","),
    )
  }
  return (
    <g fill="currentColor">
      <path
        d={outline(
          "M36,9 L103,9 C137,9 129,61 96,67 L116,95 L84,95 L66,68 L43,68 L34,95 L8,95 L23,48 L88,48 C100,48 104,31 92,31 L29,31 Z",
        )}
      />
      <path
        fill="#ed142c"
        d={outline(
          "M146,9 L245,9 L233,31 L201,31 L181,95 L153,95 L174,31 L139,31 Z",
        )}
      />
      <path
        d={outline(
          "M357,9 L345,31 L285,31 C276,31 273,44 282,44 L318,44 C356,44 345,95 308,95 L230,95 L242,75 L308,75 C318,75 319,62 310,62 L273,62 C235,62 247,9 289,9 Z",
        )}
      />
    </g>
  )
}
