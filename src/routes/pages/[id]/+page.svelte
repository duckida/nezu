<script lang="ts">
    import { getPathFromStroke } from '#lib/parseDrawing.ts';
    import { getBoundingBox } from '#lib/boundingBox.ts';

    // type definitions:
    type Settings = {
      color: string,
      thickness: number
    }

    type Draft = { // a stroke in progress
      points: number[][]
      color: string
      thickness: number
    }

    type Stroke = Draft & { // everything in draft + more stuff
      id: string,
      svgData: string,
      boundingBox: [number, number, number, number] // startX, startY, width, height
    }

    // settings
    let settings = $state({
      color: "#000000",
      thickness: 1
    })

    // stroke variables
    let allStrokes = $state<Stroke[]>([]) // array of the strokes + colors + thicknesses
    let currentStroke = $state<Draft | null>(null)

    let pathData = $derived(getPathFromStroke(currentStroke.points)); // convert the stroke from perfect freehand into svg/canvas

    function startStroke(event: PointerEvent) { // this happens when the pen is pressed down for the first time
      if (event.buttons !== 1) return // if it's more than 1 button then skip because it's a move action from mouse
      const svg = event.currentTarget as SVGSVGElement
      svg.setPointerCapture(event.pointerId)

      currentStroke = { // initialize the currentstroke as a draft instead of null
        thickness: settings.thickness,
        color: settings.color,
        points: [[event.pageX, event.pageY, event.pressure || 0.5]]
      };
    }

    function extendStroke(event: PointerEvent) { // this happens when the pen is moved
      if (event.buttons !== 1) return
      const svg = event.currentTarget as SVGSVGElement
      svg.setPointerCapture(event.pointerId)
      currentStroke.points.push([event.pageX, event.pageY, event.pressure || 0.5]) // add to the list
    }

    function endStroke(event: PointerEvent) {
      if (currentStroke == null) return // make sure we don't push an empty stroke

      const c = currentStroke; // make a copy then reset
      currentStroke = null;

      const finishedStroke: Stroke = {
        id: crypto.randomUUID(),
        points: c.points,
        color: c.color,
        thickness: c.thickness,
        svgData: getPathFromStroke(c.points),
        boundingBox: getBoundingBox(c.points, c.thickness)
      }

      allStrokes.push(finishedStroke)
    }
</script>

<svg
  style="width: 100%; height: 100%; background: #fff; touch-action: none;"
  onpointerdown={startStroke}
  onpointermove={extendStroke}
  onpointercancel={endStroke}
  onpointerup={endStroke}
>
  <path d={pathData} fill="black" />
</svg>
