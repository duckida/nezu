<script lang="ts">
    import { getStroke } from 'perfect-freehand';
    import { getPathFromStroke } from '#lib/parseDrawing.ts';

    let points = $state<number[][]>([]) // this means a reactive variable, with type a `2d array of numbers`, initialized as []

    const pathData = getPathFromStroke(points); // convert the stroke from perfect freehand into svg/canvas
</script>

<svg
  style="display: block; width: 100vw; height: 100vh; background: #fff;"
  viewBox="0 0 200 200"
>
  <path d={pathData} fill="black" />
</svg>
