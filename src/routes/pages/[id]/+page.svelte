<script lang="ts">
    import { getStroke } from 'perfect-freehand'

    let points = $state<number[][]>([]) // this means a reactive variable, with type a `2d array of numbers`, initialized as []
    const pathData = 'M10,10 Q20,50 60,60 T110,10 Z'
</script>


<svg
  style="display: block; width: 100vw; height: 100vh; background: #fff;"
  viewBox="0 0 200 200"
>
  <path d={pathData} fill="black" />
</svg>
