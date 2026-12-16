<script lang="ts">
    import { pointsToPath } from '#lib/utility/parseDrawing.ts';
    import { getBoundingBox, type BBox } from '#lib/utility/boundingBox.ts';

    function toLocal(e: PointerEvent, svg: SVGSVGElement): number[] { // this function is ai-generated
      const r = svg.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top, e.pressure || 0.5]
    }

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
      boundingBox: BBox // minX, minY, maxX, maxY
    }

    // settings
    let settings = $state({
      color: "#000000",
      thickness: 12
    })

    // stroke variables
    let allStrokes = $state<Stroke[]>([]) // array of the strokes + colors + thicknesses
    let currentStroke = $state<Draft | null>(null)

    let pathData = $derived.by(() => {
      if (!currentStroke || currentStroke.points.length < 2) return '' // there's no current stroke so return nothing
      else return pointsToPath(currentStroke.points, currentStroke.thickness) // otherwise return the path
    }) // convert the stroke from perfect freehand into svg/canvas

    function startStroke(event: PointerEvent) { // this happens when the pen is pressed down for the first time
      if (!(event.buttons & 1)) return // if it's more than 1 button then skip because it's not a draw action
      const svg = event.currentTarget as SVGSVGElement
      svg.setPointerCapture(event.pointerId)

      currentStroke = { // initialize the currentstroke as a draft instead of null
        thickness: settings.thickness,
        color: settings.color,
        points: [toLocal(event, svg)] // the event converted to local position on the page
      };
    }

    function extendStroke(event: PointerEvent) { // this happens when the pen is moved
      if (!(event.buttons & 1) || !currentStroke) return // & means at least left click is there (bitwise smth), the other one checks currentstroke exists
      currentStroke.points.push(toLocal(event, event.currentTarget as SVGSVGElement)) // add to the list
    }

    function endStroke(event: PointerEvent) {
      const c = $state.snapshot(currentStroke) // make a snapshot (prevent it proxying) then reset
      currentStroke = null;
      if (c == null || c.points.length < 2) return // make sure we don't push an empty stroke or 1-point stroke

      const finishedStroke: Stroke = {
        id: crypto.randomUUID(),
        points: c.points,
        color: c.color,
        thickness: c.thickness,
        svgData: pointsToPath(c.points, c.thickness),
        boundingBox: getBoundingBox(c.points, c.thickness)
      }

      allStrokes.push(finishedStroke)
    }
</script>

<svg
  style="display: block; width: 100%; height: 100vh; background: none; touch-action: none;"
  onpointerdown={startStroke}
  onpointermove={extendStroke}
  onpointercancel={endStroke}
  onpointerup={endStroke}
>
  {#each allStrokes as s (s.id)} <!-- for each stroke (identified by ID)-->
    <path d={s.svgData} fill={s.color} /> <!-- plot its path-->
  {/each}

  {#if pathData && currentStroke} <!-- if the current draft stroke exists and has a pathdata-->
    <path d={pathData} fill={currentStroke.color} /> <!-- also draw that-->
  {/if}
</svg>
