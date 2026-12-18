<script lang="ts">
    import { pointsToPath } from '#lib/utility/parseDrawing.ts';
    import { getBoundingBox, type BBox } from '#lib/utility/boundingBox.ts';

    let { penActive = false, color = "#ffffff", thickness = 6, mode = "pen" } = $props(); // get input props

    let svg: SVGSVGElement;

    function toLocal(e: PointerEvent): number[] { // this function is ai-generated
      const r = svg.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top, e.pressure || 0.5]
    }

    // type definitions:
    type Draft = { // a stroke in progress
      points: number[][]
      color: string
      thickness: number
      mode: string
    }

    type Stroke = Draft & { // everything in draft + more stuff
      id: string,
      svgData: string,
      boundingBox: BBox // minX, minY, maxX, maxY
    }

    // stroke variables
    let allStrokes = $state<Stroke[]>([]) // array of the strokes + colors + thicknesses
    let currentStroke = $state<Draft | null>(null)

    let pathData = $derived.by(() => {
      if (!currentStroke || currentStroke.points.length < 2) return '' // there's no current stroke so return nothing
      else return pointsToPath(currentStroke.points, currentStroke.thickness, currentStroke.mode) // otherwise return the path
    }) // convert the stroke from perfect freehand into svg/canvas

    function startStroke(event: PointerEvent) { // this happens when the pen is pressed down for the first time
      if (!(event.buttons & 1)) return // if it's more than 1 button then skip because it's not a draw action
      if (event.pointerType != "pen") return;
      if (!svg) return

      currentStroke = { // initialize the currentstroke as a draft instead of null
        thickness: thickness,
        color: color,
        points: [toLocal(event)], // the event converted to local position on the page
        mode: mode
      };
    }

    function extendStroke(event: PointerEvent) { // this happens when the pen is moved
      if (!(event.buttons & 1) || !currentStroke) return // & means at least left click is there (bitwise smth), the other one checks currentstroke exists
      if (event.pointerType != "pen") return; // make sure it's a pen
      currentStroke.points.push(toLocal(event)) // add to the list
    }

    function endStroke(event: PointerEvent) {
      if (event.pointerType != "pen") return; // make sure it's a pen
      const c = $state.snapshot(currentStroke) // make a snapshot (prevent it proxying) then reset
      currentStroke = null;
      if (c == null || c.points.length < 2) return // make sure we don't push an empty stroke or 1-point stroke

      const finishedStroke: Stroke = {
        id: crypto.randomUUID(),
        points: c.points,
        color: c.color,
        thickness: c.thickness,
        svgData: pointsToPath(c.points, c.thickness, c.mode),
        boundingBox: getBoundingBox(c.points, c.thickness),
        mode: c.mode
      }

      allStrokes.push(finishedStroke)
    }

    export function undo() {
      allStrokes.pop();
    }
</script>

<svelte:window
  onpointerdown={startStroke}
  onpointermove={extendStroke}
  onpointerup={endStroke}
  onpointercancel={endStroke}
/>

<svg bind:this={svg}
  style="position:absolute; inset:0; width:100%; height:100%; background:none; touch-action:none; pointer-events:{penActive ? 'auto' : 'none'};"
>
  {#each allStrokes as s (s.id)} <!-- for each stroke (identified by ID)-->
    <path d={s.svgData} fill={s.color} fill-opacity={s.mode === 'highlighter' ? 0.4 : 1} /> <!-- plot its path-->
  {/each}

  {#if pathData && currentStroke} <!-- if the current draft stroke exists and has a pathdata-->
    <path d={pathData} fill={currentStroke.color} fill-opacity={currentStroke.mode === 'highlighter' ? 0.4 : 1} /> <!-- also draw that-->
  {/if}
</svg>
